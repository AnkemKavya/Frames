import React, { useState } from 'react';
import { Scissors, Upload, Sparkles, Droplets, Shield } from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadCustomerImage, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_STICKER_ART = [
  { name: 'Retro Smileys & Vibes', url: 'https://images.unsplash.com/photo-1589384267710-7a25be1595fb?auto=format&fit=crop&w=800&q=80' },
  { name: 'Candid Pet Portrait', url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Friend Group Snap', url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80' }
];

export const StickersCustomizer: React.FC = () => {
  const [stickerType, setStickerType] = useState<'sheet' | 'singles'>('sheet');
  const [sheetSize, setSheetSize] = useState('A5 Sheet (8-12 Stickers)');
  const [finish, setFinish] = useState<'holographic' | 'glossy' | 'matte' | 'glitter'>('holographic');
  const [shape, setShape] = useState('Die-Cut Contour (Custom Outline)');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [selectedImage, setSelectedImage] = useState(SAMPLE_STICKER_ART[0].url);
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
      showToast('Artwork uploaded & vinyl foil rendered!', 'success');
    } catch {
      showToast('Failed to process image', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const basePrice = stickerType === 'sheet'
    ? (sheetSize.includes('A4') ? 349 : 199)
    : 249;

  const finishModifier = finish === 'holographic' ? 80 : finish === 'glitter' ? 90 : 0;
  const unitPrice = basePrice + finishModifier;
  const totalPrice = unitPrice * quantity;

  const handleAddToBag = () => {
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.85 } });
    addItem({
      productId: 'custom-sticker-sheet',
      productName: 'Custom Vinyl Stickers',
      category: 'Stickers',
      thumbnail: uploadedRecord?.localDataUrl || selectedImage,
      uploadedImageUrl: uploadedRecord?.imageUrl,
      uploadedImageId: uploadedRecord?.imageId,
      previewUrl: uploadedRecord?.previewUrl,
      stickerStyle: `${stickerType.toUpperCase()} - ${shape}`,
      paperFinish: finish.toUpperCase(),
      size: sheetSize,
      additionalNotes: notes,
      unitPrice,
      quantity,
      customizerRoute: '/custom/stickers'
    });
    showToast('Added Custom Vinyl Stickers to Order Bag', 'success');
    openBag();
  };

  const handleOrder = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: 'Custom Vinyl Stickers',
      category: 'Stickers',
      stickerStyle: `${stickerType.toUpperCase()} - ${shape}`,
      paperFinish: finish.toUpperCase(),
      size: sheetSize,
      quantity,
      estimatedPrice: totalPrice,
      additionalNotes: notes,
      hasUploadedPhoto: !!uploadedRecord,
      previewUrl: uploadedRecord?.previewUrl
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
          <Scissors className="w-4 h-4" /> Studio Vinyl Lab
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Custom Vinyl Stickers & Sheets
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          Turn your photos, memes, pets, or drawings into waterproof vinyl stickers. Choose holographic rainbow sheen, scratch-proof gloss, or velvety matte.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: Live Interactive Sticker Mockup (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl p-8 sm:p-12 bg-linear-to-b from-[#EBE5D8] to-[#DDD4C2] min-h-[400px] flex items-center justify-center overflow-hidden shadow-frame">
            {/* Background laptop surface mockup */}
            <div className="absolute inset-0 opacity-20 paper-texture pointer-events-none" />

            {/* Sticker Component with Holographic / Sheen Effect */}
            <div className="relative group max-w-sm w-full mx-auto transform transition-transform duration-300 hover:scale-105 hover:rotate-1">
              
              {/* Sticker Peel Drop Shadow */}
              <div className="absolute -inset-1 rounded-3xl bg-black/25 blur-md transform translate-y-3 pointer-events-none" />

              {/* Main Sticker Card Container */}
              <div 
                className={`relative rounded-2xl overflow-hidden bg-white p-3 border-4 border-white shadow-xl transition-all ${
                  finish === 'holographic'
                    ? 'ring-2 ring-purple-300'
                    : finish === 'glitter'
                    ? 'ring-2 ring-amber-300'
                    : ''
                }`}
              >
                {/* Artwork */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={selectedImage}
                    alt="Custom Sticker Artwork"
                    className="w-full h-full object-cover rounded-xl"
                  />

                  {/* Holographic Prismatic Rainbow Sheen Layer */}
                  {finish === 'holographic' && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/25 via-emerald-400/25 via-cyan-400/25 to-amber-300/25 mix-blend-color-dodge opacity-80 pointer-events-none group-hover:opacity-100 transition-opacity" />
                  )}

                  {/* Glitter Shimmer Layer */}
                  {finish === 'glitter' && (
                    <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] opacity-60 mix-blend-overlay pointer-events-none" />
                  )}

                  {/* Gloss Highlight Reflection */}
                  {finish === 'glossy' && (
                    <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/30 to-transparent pointer-events-none" />
                  )}

                  {/* Die-cut Outline Guideline */}
                  <div className="absolute inset-2 border-2 border-dashed border-white/80 rounded-xl pointer-events-none flex items-start justify-end p-2">
                    <span className="text-[10px] font-bold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-xs">
                      Peel Line
                    </span>
                  </div>
                </div>

                {/* Peel Corner simulation */}
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-linear-to-tl from-gray-200 to-white shadow-md transform rotate-45 border-t border-l border-gray-300 pointer-events-none" />
              </div>

              {/* Holographic Live Badge */}
              <div className="text-center mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 backdrop-blur-md text-[#1E1C1A] shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                  Active Finish: {finish.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Floating Features Bar */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#7A7268] z-10 pointer-events-none">
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1">
                <Droplets className="w-3 h-3 text-blue-500" /> 100% Waterproof
              </span>
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-600" /> UV & Scratch Proof
              </span>
            </div>
          </div>

          {/* Photo presets / upload bar */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E1C1A]">Sample Art</p>
              <div className="flex gap-2 mt-2">
                {SAMPLE_STICKER_ART.map((preset) => (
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
              <span>{isUploading ? 'Uploading...' : 'Upload Your Design'}</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* RIGHT: Customization Controls (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          {/* Format */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              1. Sticker Format
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setStickerType('sheet')}
                className={`py-3 px-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                  stickerType === 'sheet'
                    ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                    : 'border-[#E7DFC6] text-[#1E1C1A]'
                }`}
              >
                Sticker Sheet (Curated)
                <span className="block text-[10px] font-normal text-[#7A7268] mt-0.5">
                  Multiple stickers on 1 sheet
                </span>
              </button>

              <button
                onClick={() => setStickerType('singles')}
                className={`py-3 px-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                  stickerType === 'singles'
                    ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                    : 'border-[#E7DFC6] text-[#1E1C1A]'
                }`}
              >
                Die-Cut Singles Pack
                <span className="block text-[10px] font-normal text-[#7A7268] mt-0.5">
                  10 individual peel stickers
                </span>
              </button>
            </div>
          </div>

          {/* Shape Option */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              2. Cut Contour Shape
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                'Die-Cut Contour (Custom Outline)',
                'Circle Cut',
                'Square / Rectangular'
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => setShape(s)}
                  className={`p-2 rounded-xl text-center text-xs font-semibold border-2 transition-all ${
                    shape === s
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {s.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Finish */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              3. Special Vinyl Finish
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'holographic', name: 'Prismatic Holographic', desc: 'Rainbow foil shimmer' },
                { id: 'glossy', name: 'Vibrant Gloss', desc: 'Ultra-bright high shine' },
                { id: 'matte', name: 'Velvet Soft Matte', desc: 'Non-glare smooth touch' },
                { id: 'glitter', name: 'Glitter Shimmer', desc: 'Sparkly constellation finish' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFinish(f.id as any)}
                  className={`p-2.5 rounded-2xl text-left border-2 transition-all ${
                    finish === f.id
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  <p className="text-xs font-bold">{f.name}</p>
                  <p className="text-[10px] text-[#7A7268]">{f.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              4. Size / Dimension
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'A5 Sheet (8-12 Stickers)',
                'A4 Sheet (16-24 Stickers)',
                'Pack of 10 Singles (3x3 in)',
                'Pack of 20 Singles (2x2 in)'
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => setSheetSize(s)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    sheetSize === s
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {s}
                </button>
              ))}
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
              Special Cut / Theme Instructions
            </label>
            <input
              type="text"
              placeholder="e.g. Cut tightly around the faces, leave a 2mm white border..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
            />
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="Weatherproof Lamination"
            uploadedResult={uploadedRecord}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrder}
          />

        </div>

      </div>
    </div>
  );
};
