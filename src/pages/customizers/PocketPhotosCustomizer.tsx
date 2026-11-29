import React, { useState } from 'react';
import { Grid, Upload, CreditCard, Smartphone } from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadMultipleCustomerImages, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_POCKET_PHOTOS = [
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80',
];

export const PocketPhotosCustomizer: React.FC = () => {
  const [packSize, setPackSize] = useState('Pack of 12 Pocket Prints');
  const [layoutStyle, setLayoutStyle] = useState('Classic Clean White Border');
  const [finishType, setFinishType] = useState('Glossy Fingerprint-Resistant');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<string[]>(SAMPLE_POCKET_PHOTOS);
  const [uploadedRecords, setUploadedRecords] = useState<UploadedImageResult[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      setIsUploading(true);
      const results = await uploadMultipleCustomerImages(files);
      setUploadedRecords(results);
      setPhotos(results.map((r) => r.localDataUrl));
      showToast(`${results.length} pocket photos uploaded & preview links generated!`, 'success');
    } catch {
      showToast('Could not upload photos', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const packPricing: Record<string, number> = {
    'Pack of 6 Pocket Prints': 179,
    'Pack of 12 Pocket Prints': 279,
    'Pack of 24 Pocket Prints': 449,
    'Pack of 36 Collector Box': 649,
  };

  const addonMagnetic = layoutStyle.includes('Magnetic') ? 90 : 0;
  const totalPrice = (packPricing[packSize] || 279) + addonMagnetic;

  const handleAddToBag = () => {
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.85 } });
    addItem({
      productId: 'mini-pocket-photos',
      productName: `Mini Pocket Photos (${packSize})`,
      category: 'Mini Pocket Photos',
      thumbnail: uploadedRecords[0]?.localDataUrl || photos[0],
      uploadedImageUrls: uploadedRecords.map((r) => r.previewUrl),
      uploadedImageId: uploadedRecords[0]?.imageId,
      previewUrl: uploadedRecords[0]?.previewUrl,
      size: `2.1 × 3.4 in (${packSize})`,
      layout: layoutStyle,
      paperFinish: finishType,
      additionalNotes: notes,
      unitPrice: totalPrice,
      quantity: 1,
      customizerRoute: '/custom/pocket-photos'
    });
    showToast('Added Mini Pocket Photos to Order Bag', 'success');
    openBag();
  };

  const handleOrder = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: 'Mini Pocket Photos',
      category: 'Pocket Photos',
      size: '2.1 × 3.4 in (Wallet / Phone Case Size)',
      layout: layoutStyle,
      paperFinish: finishType,
      quantity: packSize,
      estimatedPrice: totalPrice,
      additionalNotes: notes,
      hasUploadedPhoto: uploadedRecords.length > 0,
      uploadedImageUrls: uploadedRecords.map((r) => r.previewUrl)
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
          <Grid className="w-4 h-4" /> Everyday Carry Prints
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Mini Pocket Photos
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          Credit-card sized (2.1 × 3.4 in) keepsakes designed for your clear phone case, wallet ID slot, or journaling scrapbook. Carry your favorite people everywhere.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: Realistic Multi-Photo Keepsake Preview (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl p-6 sm:p-10 bg-[#EFE9DD] min-h-[440px] flex flex-col items-center justify-center overflow-hidden shadow-frame">
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

            {/* Layout Simulation: Handheld Fan / Grid of Tiny Pocket Photos */}
            <div className="relative z-10 w-full max-w-md mx-auto py-6">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {photos.slice(0, 6).map((img, idx) => (
                  <div
                    key={idx}
                    className={`relative rounded-xl overflow-hidden shadow-md transform transition-all duration-300 hover:scale-105 hover:z-20 hover:shadow-xl ${
                      idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
                    } ${
                      layoutStyle.includes('White Border')
                        ? 'p-1.5 bg-white'
                        : 'bg-black/10'
                    }`}
                    style={{ aspectRatio: '2.1/3.4' }}
                  >
                    <img
                      src={img}
                      alt={`Pocket Photo ${idx + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />

                    {/* Gloss shine reflection */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />

                    {/* Micro size stamp badge */}
                    <span className="absolute bottom-1 right-1 text-[8px] font-mono font-bold bg-black/60 text-white px-1 rounded-sm">
                      #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom badges */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#7A7268] z-10 pointer-events-none">
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1">
                <CreditCard className="w-3 h-3 text-[#C85A32]" /> Exact Wallet ID Dimensions
              </span>
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1">
                <Smartphone className="w-3 h-3 text-[#536B5C]" /> Fits Inside Phone Cases
              </span>
            </div>
          </div>

          {/* Upload Button */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E1C1A]">Upload Your Photo Roll</p>
              <p className="text-xs text-[#7A7268] mt-0.5">Select up to {packSize.split(' ')[2] || '12'} photos from your device</p>
            </div>
            <label className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1E1C1A] text-white text-xs font-semibold hover:bg-[#383431] transition-colors shrink-0">
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Choose Photos'}</span>
              <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* RIGHT: Pocket Customizer Options (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          {/* Pack Quantity */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              1. Pack Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(packPricing).map((item) => (
                <button
                  key={item}
                  onClick={() => setPackSize(item)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    packSize === item
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Border / Layout */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              2. Border Style
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { name: 'Classic Clean White Border', desc: 'Crisp 3mm white photo frame with rounded corners' },
                { name: 'Full Bleed Borderless', desc: 'Edge-to-edge photo with no white frame' },
                { name: 'Magnetic Backing (+₹90)', desc: 'Flexible magnetic sheet back for refrigerators and lockers' },
              ].map((b) => (
                <button
                  key={b.name}
                  onClick={() => setLayoutStyle(b.name)}
                  className={`p-3 rounded-2xl text-left border-2 transition-all ${
                    layoutStyle === b.name
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  <p className="text-xs font-bold">{b.name}</p>
                  <p className="text-[10px] text-[#7A7268]">{b.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Coating Finish */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              3. Protection Coating
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['Glossy Fingerprint-Resistant', 'Soft Velvet Matte'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFinishType(f)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    finishType === f
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
              Order Notes / Custom Requests
            </label>
            <input
              type="text"
              placeholder="e.g. Include 2 duplicates of the cat photo..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
            />
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="Free Kraft Mini Envelope"
            uploadedResults={uploadedRecords}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrder}
          />

        </div>

      </div>
    </div>
  );
};
