/**
 * Reusable Customer Image Upload & Storage Service
 *
 * Architecture ready for cloud storage providers:
 * 1. Cloudinary (set VITE_CLOUDINARY_CLOUD_NAME + VITE_CLOUDINARY_UPLOAD_PRESET)
 * 2. Supabase Storage (set VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY)
 * 3. Local Studio Store (IndexedDB + shareable /preview/:imageId fallback when no cloud keys are configured)
 */

export interface UploadedImageResult {
  imageId: string;
  imageUrl: string;
  previewUrl: string;
  localDataUrl: string;
  fileName: string;
  fileSize: number;
  width?: number;
  height?: number;
  storageProvider: 'cloudinary' | 'supabase' | 'local-studio';
  createdAt: number;
}

const DB_NAME = 'frames_studio_uploads';
const STORE_NAME = 'customer_images';
const DB_VERSION = 1;

function openUploadDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'imageId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveToIndexedDb(record: UploadedImageResult): Promise<void> {
  try {
    const db = await openUploadDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('IndexedDB store fallback triggered:', err);
    try {
      sessionStorage.setItem(`frames_img_${record.imageId}`, JSON.stringify(record));
    } catch {
      // Ignore quota exceeded on fallback
    }
  }
}

export async function getUploadedImage(imageId: string): Promise<UploadedImageResult | null> {
  try {
    const db = await openUploadDb();
    const res = await new Promise<UploadedImageResult | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(imageId);
      req.onsuccess = () => resolve(req.result as UploadedImageResult | undefined);
      req.onerror = () => reject(req.error);
    });
    if (res) return res;
  } catch (err) {
    console.warn('IndexedDB read failed, checking sessionStorage', err);
  }

  try {
    const raw = sessionStorage.getItem(`frames_img_${imageId}`);
    if (raw) return JSON.parse(raw) as UploadedImageResult;
  } catch {
    // Ignore parse failures
  }
  return null;
}

/**
 * Generates an optimized preview data URL and reads image dimensions without blocking UI.
 */
function processImageFile(file: File, maxDimension = 1600): Promise<{
  dataUrl: string;
  blob: Blob;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: String(reader.result), blob: file, width, height });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
        canvas.toBlob(
          (blob) => {
            resolve({
              dataUrl,
              blob: blob || file,
              width,
              height
            });
          },
          'image/jpeg',
          0.88
        );
      };
      img.onerror = () => reject(new Error('Failed to decode image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

function generateImageId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 7);
  return `mem-${ts}-${rand}`;
}

/**
 * Uploads a single customer photo to configured Cloud Storage (Cloudinary/Supabase)
 * or falls back cleanly to Local Studio storage with an inspectable /preview/:imageId URL.
 */
export async function uploadCustomerImage(file: File): Promise<UploadedImageResult> {
  const imageId = generateImageId();
  const processed = await processImageFile(file);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const localPreviewUrl = `${origin}/preview/${imageId}`;

  // 1. Cloudinary Integration (if configured via .env)
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

  if (cloudName && uploadPreset) {
    try {
      const formData = new FormData();
      formData.append('file', processed.blob, file.name);
      formData.append('upload_preset', uploadPreset);
      formData.append('public_id', imageId);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData
      });
      if (response.ok) {
        const json = (await response.json()) as { secure_url: string };
        const result: UploadedImageResult = {
          imageId,
          imageUrl: json.secure_url,
          previewUrl: json.secure_url,
          localDataUrl: processed.dataUrl,
          fileName: file.name,
          fileSize: file.size,
          width: processed.width,
          height: processed.height,
          storageProvider: 'cloudinary',
          createdAt: Date.now()
        };
        await saveToIndexedDb(result);
        return result;
      }
    } catch (err) {
      console.warn('Cloudinary upload failed, falling back to local studio store', err);
    }
  }

  // 2. Supabase Storage Integration (if configured via .env)
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  const bucket = (import.meta.env.VITE_SUPABASE_BUCKET as string | undefined) || 'customer-uploads';

  if (supabaseUrl && supabaseKey) {
    try {
      const filePath = `${imageId}.jpg`;
      const response = await fetch(`${supabaseUrl}/storage/v1/object/${bucket}/${filePath}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${supabaseKey}`,
          apikey: supabaseKey,
          'Content-Type': 'image/jpeg',
          'x-upsert': 'true'
        },
        body: processed.blob
      });
      if (response.ok) {
        const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${filePath}`;
        const result: UploadedImageResult = {
          imageId,
          imageUrl: publicUrl,
          previewUrl: publicUrl,
          localDataUrl: processed.dataUrl,
          fileName: file.name,
          fileSize: file.size,
          width: processed.width,
          height: processed.height,
          storageProvider: 'supabase',
          createdAt: Date.now()
        };
        await saveToIndexedDb(result);
        return result;
      }
    } catch (err) {
      console.warn('Supabase upload failed, falling back to local studio store', err);
    }
  }

  // 3. Local Studio Storage (Zero-backend default with persistent IndexedDB preview route)
  const localResult: UploadedImageResult = {
    imageId,
    imageUrl: localPreviewUrl,
    previewUrl: localPreviewUrl,
    localDataUrl: processed.dataUrl,
    fileName: file.name,
    fileSize: file.size,
    width: processed.width,
    height: processed.height,
    storageProvider: 'local-studio',
    createdAt: Date.now()
  };

  await saveToIndexedDb(localResult);
  return localResult;
}

/**
 * Convenience helper for multi-photo products (Retro Prints, Pocket Photos, Photobooth Strips).
 */
export async function uploadMultipleCustomerImages(files: FileList | File[]): Promise<UploadedImageResult[]> {
  const list = Array.from(files).slice(0, 12);
  return Promise.all(list.map((file) => uploadCustomerImage(file)));
}
