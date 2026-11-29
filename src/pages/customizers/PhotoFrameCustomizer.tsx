import React, { useState } from 'react';
import { Sparkles, Upload, Check, Shield } from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadCustomerImage, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_FRAME_PHOTOS = [
  { name: 'Warm Couple Portrait', url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Minimalist Architecture', url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Candid Street Memory', url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80' }
];

export const PhotoFrameCustomizer: React.FC = () => {
  const [frameStyle, setFrameStyle] = useState('Natural Scandinavian Oak');
  const [frameSize, setFrameSize] = useState('Wall A4 (8.3 × 11.7 in)');
  const [hasMatBoard, setHasMatBoard] = useState(true);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [selectedImage, setSelectedImage] = useState(SAMPLE_FRAME_PHOTOS[0].url);
  const [uploadedRecord, setUploadedRecord] = useState<UploadedImageResult | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploading(true);
      const res = await uploadCustomerImage(file);
      setUploadedRecord(res);
      setSelectedImage(res.localDataUrl);
      showToast('Photo framed! Preview link ready.', 'success');
    } catch {
      showToast('Could not upload image', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const sizePricing: Record<string, number> = {
    'Desk 6 × 8 in (With Easel)': 499,
    'Wall A4 (8.3 × 11.7 in)': 699,
    'Statement A3 (11.7 × 16.5 in)': 1049,
    'Gallery Square 12 × 12 in': 899,
  };

  const frameAddon = frameStyle.includes('Brass') ? 150 : frameStyle.includes('Walnut') ? 50 : 0;
  const unitPrice = (sizePricing[frameSize] || 699) + frameAddon;
  const totalPrice = unitPrice * quantity;

  const handleAddToBag = () => {
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.85 } });
    addItem({
      productId: 'custom-photo-frame-solid',
      productName: 'Custom Handcrafted Photo Frame',
      category: 'Frames',
      thumbnail: uploadedRecord?.localDataUrl || selectedImage,
      uploadedImageUrl: uploadedRecord?.imageUrl,
      uploadedImageId: uploadedRecord?.imageId,
      previewUrl: uploadedRecord?.previewUrl,
      size: frameSize,
      frame: `${frameStyle} ${hasMatBoard ? '(With Archival Bevel Mat)' : '(Full Bleed / No Mat)'}`,
      layout: orientation,
      additionalNotes: notes,
      unitPrice,
      quantity,
      customizerRoute: '/custom/frames'
    });
    showToast('Added Custom Photo Frame to Order Bag', 'success');
    openBag();
  };

  const handleOrder = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: 'Custom Handcrafted Photo Frame',
      category: 'Photo Frames',
      size: frameSize,
      frame: `${frameStyle} ${hasMatBoard ? '(With Archival Bevel Mat)' : '(Full Bleed / No Mat)'}`,
      layout: orientation,
      quantity,
      estimatedPrice: totalPrice,
      additionalNotes: notes,
      hasUploadedPhoto: !!uploadedRecord,
      previewUrl: uploadedRecord?.previewUrl
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  // Frame bezel styling lookup
  const getFrameBorderClasses = () => {
    if (frameStyle.includes('Oak')) {
      return 'border-[14px] sm:border-[18px] border-[#C8A279] shadow-frame ring-2 ring-[#A27952]/40';
    }
    if (frameStyle.includes('Walnut')) {
      return 'border-[14px] sm:border-[18px] border-[#3E291C] shadow-frame ring-2 ring-[#24170E]/60';
    }
    if (frameStyle.includes('Black')) {
      return 'border-[14px] sm:border-[18px] border-[#181615] shadow-frame ring-2 ring-black/80';
    }
    if (frameStyle.includes('White')) {
      return 'border-[14px] sm:border-[18px] border-[#F2EDE4] shadow-frame ring-2 ring-[#D5CEBF]';
    }
    if (frameStyle.includes('Brass')) {
      return 'border-[12px] sm:border-[16px] border-[#C29B48] shadow-frame ring-2 ring-[#8F6F2E]';
    }
    return 'border-8 border-black';
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
          <Sparkles className="w-4 h-4" /> Solid Wood Framing Atelier
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Custom Framed Memory Art
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          Sustainably sourced natural pinewood, rich walnut, and brushed metal frames paired with shatterproof acrylic glass and conservation mat boards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: 3D Frame & Wall Mockup (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl p-8 sm:p-14 bg-[#ECE6DA] min-h-[460px] flex items-center justify-center overflow-hidden shadow-frame">
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

            {/* 3D Realistic Hanging Frame */}
            <div 
              className={`relative group max-w-md w-full mx-auto transform transition-all duration-500 hover:scale-[1.02] ${getFrameBorderClasses()}`}
              style={{
                aspectRatio: orientation === 'portrait' ? '3/4' : '4/3',
              }}
            >
              {/* Optional Archival Bevel Mat Board */}
              <div className={`w-full h-full transition-all duration-300 flex items-center justify-center ${
                hasMatBoard ? 'p-6 sm:p-8 bg-[#FAF6EE] shadow-inner' : 'p-0'
              }`}>
                {/* Print area */}
                <div className="relative w-full h-full overflow-hidden bg-black/10 shadow-sm">
                  <img
                    src={selectedImage}
                    alt="Framed preview"
                    className="w-full h-full object-cover"
                  />

                  {/* Acrylic Glass Reflection & Lighting */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none" />
                </div>
              </div>

              {/* Hanging Wire / Back shadow effect */}
              <div className="absolute -inset-2 -z-10 rounded-sm bg-black/30 blur-xl pointer-events-none transform translate-y-4" />
            </div>

            {/* Bottom info badges */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#7A7268] z-10 pointer-events-none">
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                {frameStyle}
              </span>
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1">
                <Shield className="w-3 h-3 text-[#536B5C]" /> Shatterproof Acrylic Glass
              </span>
            </div>
          </div>

          {/* Photo presets / upload bar */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E1C1A]">Sample Art</p>
              <div className="flex gap-2 mt-2">
                {SAMPLE_FRAME_PHOTOS.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => {
                      setSelectedImage(preset.url);
                      setUploadedRecord(null);
                    }}
                    className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === preset.url && !uploadedRecord
                        ? 'border-[#C85A32] scale-105'
                        : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <label className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1E1C1A] text-white text-xs font-semibold hover:bg-[#383431] transition-colors shrink-0">
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload Photo'}</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* RIGHT: Frame Customizer Options (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          {/* Frame Style */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              1. Solid Wood & Metal Materials
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { name: 'Natural Scandinavian Oak', desc: 'Warm raw pinewood timber with light organic grain', color: '#C8A279' },
                { name: 'Satin Architectural Black', desc: 'Minimalist modern matte black timber', color: '#181615' },
                { name: 'Deep Rich Walnut', desc: 'Dark espresso timber with heritage warmth', color: '#3E291C' },
                { name: 'Warm Gallery White', desc: 'Crisp clean ivory white lacquer', color: '#F2EDE4' },
                { name: 'Antique Brushed Brass (+₹150)', desc: 'Anodized brushed gold aluminum alloy', color: '#C29B48' },
              ].map((f) => (
                <button
                  key={f.name}
                  onClick={() => setFrameStyle(f.name)}
                  className={`p-3 rounded-2xl text-left border-2 transition-all flex items-center gap-3 ${
                    frameStyle === f.name
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-black/20 shrink-0"
                    style={{ backgroundColor: f.color }}
                  />
                  <div>
                    <p className="text-xs font-bold">{f.name}</p>
                    <p className="text-[10px] text-[#7A7268]">{f.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              2. Frame Dimensions
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(sizePricing).map((s) => (
                <button
                  key={s}
                  onClick={() => setFrameSize(s)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    frameSize === s
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Orientation & Mat Board */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                3. Orientation
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => setOrientation('portrait')}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    orientation === 'portrait' ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]' : 'border-[#E7DFC6]'
                  }`}
                >
                  Portrait
                </button>
                <button
                  onClick={() => setOrientation('landscape')}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    orientation === 'landscape' ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]' : 'border-[#E7DFC6]'
                  }`}
                >
                  Landscape
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                4. Bevel Mount Mat
              </label>
              <button
                onClick={() => setHasMatBoard(!hasMatBoard)}
                className={`w-full py-2 px-2 rounded-xl text-xs font-bold border-2 transition-all flex items-center justify-center gap-1.5 ${
                  hasMatBoard ? 'border-[#536B5C] bg-[#536B5C]/10 text-[#536B5C]' : 'border-[#E7DFC6] text-[#7A7268]'
                }`}
              >
                <Check className={`w-3.5 h-3.5 ${hasMatBoard ? 'opacity-100' : 'opacity-0'}`} />
                {hasMatBoard ? 'With Mat (Included)' : 'Borderless Full Bleed'}
              </button>
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A7268]">
              5. Quantity
            </span>
            <div className="flex items-center gap-3 border border-[#E7DFC6] rounded-xl px-3 py-1 bg-[#FAF7F2]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-lg font-bold text-[#7A7268] hover:text-[#1E1C1A]"
              >
                -
              </button>
              <span className="text-sm font-bold w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-lg font-bold text-[#7A7268] hover:text-[#1E1C1A]"
              >
                +
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
              Custom Engraving / Framing Notes
            </label>
            <input
              type="text"
              placeholder="e.g. Please leave extra space at the bottom for anniversary..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
            />
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="Pre-Installed Wall Mounts"
            uploadedResult={uploadedRecord}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrder}
          />

        </div>

      </div>
    </div>
  );
};
