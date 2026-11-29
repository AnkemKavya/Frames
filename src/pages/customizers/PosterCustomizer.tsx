import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Upload, Type, MapPin } from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadCustomerImage, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_POSTER_PRESETS = [
  {
    name: 'Ocean Sunset',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    name: 'Couple Golden Hour',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80'
  },
  {
    name: 'Alpine Escape',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80'
  }
];

type PosterTemplate = 'minimal-gallery' | 'quote-editorial' | 'travel-coordinates' | 'film-border';

export const PosterCustomizer: React.FC = () => {
  const [template, setTemplate] = useState<PosterTemplate>('quote-editorial');
  const [size, setSize] = useState('A3 (11.7 × 16.5 in)');
  const [frame, setFrame] = useState('Prints Only (No Frame)');
  const [paperFinish, setPaperFinish] = useState('300 GSM Museum Matte');
  const [headlineText, setHeadlineText] = useState('Golden Hour By The Coast');
  const [subCaption, setSubCaption] = useState('GOA • 15.2993° N, 74.1240° E • 2025');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  const [selectedImage, setSelectedImage] = useState(SAMPLE_POSTER_PRESETS[0].url);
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
      showToast('Photo uploaded & poster preview generated!', 'success');
    } catch {
      showToast('Could not upload image. Try JPG or PNG.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const sizeBasePrice: Record<string, number> = {
    'A4 (8.3 × 11.7 in)': 449,
    'A3 (11.7 × 16.5 in)': 699,
    'A2 (16.5 × 23.4 in)': 999,
    'Square 12 × 12 in': 649
  };

  const framePrice = frame.includes('Print Only') || frame.includes('Prints Only') ? 0 : 350;
  const finishPrice = paperFinish.includes('Cotton') ? 100 : 0;
  const unitPrice = (sizeBasePrice[size] || 699) + framePrice + finishPrice;
  const totalPrice = unitPrice * quantity;

  const templateLabels: Record<PosterTemplate, string> = {
    'minimal-gallery': 'Full Photo Poster',
    'quote-editorial': 'Editorial Quote Poster',
    'travel-coordinates': 'Travel Coordinate Poster',
    'film-border': '35mm Film Poster'
  };

  const handleAddToBag = () => {
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.85 } });
    addItem({
      productId: 'custom-couple-poster',
      productName: `Custom Poster (${templateLabels[template]})`,
      category: 'Posters',
      thumbnail: uploadedRecord?.localDataUrl || selectedImage,
      uploadedImageUrl: uploadedRecord?.imageUrl,
      uploadedImageId: uploadedRecord?.imageId,
      previewUrl: uploadedRecord?.previewUrl,
      size,
      frame,
      paperFinish,
      layout: templateLabels[template],
      caption: template === 'minimal-gallery' ? undefined : `${headlineText} — ${subCaption}`,
      additionalNotes: notes,
      unitPrice,
      quantity,
      customizerRoute: '/custom/poster'
    });
    showToast('Added Custom Poster to Order Bag!', 'success');
    openBag();
  };

  const handleOrderWhatsApp = () => {
    confetti({ particleCount: 45, spread: 55, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: `Custom Poster (${templateLabels[template]})`,
      category: 'Posters',
      size,
      frame,
      paperFinish,
      layout: templateLabels[template],
      caption: template === 'minimal-gallery' ? undefined : `${headlineText} • ${subCaption}`,
      quantity,
      estimatedPrice: totalPrice,
      additionalNotes: notes,
      hasUploadedPhoto: !!uploadedRecord,
      previewUrl: uploadedRecord?.previewUrl
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const frameBorderClass = frame.includes('Black')
    ? 'border-10 border-[#1A1918]'
    : frame.includes('Oak')
    ? 'border-10 border-[#C5A880]'
    : frame.includes('Walnut')
    ? 'border-10 border-[#4A3525]'
    : 'border-2 border-white';

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
          <Sparkles className="w-4 h-4" /> Archival Fine-Art Poster Studio
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Custom Wall Posters
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          Create single-photo art posters, romantic couple posters, quote posters, or travel coordinate prints on 300 GSM velvet paper.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Interactive 3D Poster Preview (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl p-6 sm:p-12 bg-[#EBE4D6] border border-[#DED5C3] min-h-[460px] flex items-center justify-center overflow-hidden shadow-frame perspective-1200">
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              className={`relative z-10 w-64 sm:w-80 aspect-3/4 shadow-2xl rounded-sm overflow-hidden transition-all cursor-grab active:cursor-grabbing ${frameBorderClass} ${
                template === 'film-border' ? 'bg-[#171615] p-4 sm:p-5 text-white' : 'bg-[#FAF7F2] p-4 sm:p-6 text-[#1E1C1A]'
              }`}
            >
              <div className="w-full h-full flex flex-col justify-between">
                <div className={`relative w-full ${template === 'minimal-gallery' ? 'h-full' : 'flex-1'} overflow-hidden rounded-xs bg-black/10`}>
                  <img
                    src={selectedImage}
                    alt="Custom Poster Specimen"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                </div>

                {template !== 'minimal-gallery' && (
                  <div className={`pt-3 ${template === 'film-border' ? 'text-center font-mono' : 'text-left'}`}>
                    <h3 className={`font-serif font-bold text-base sm:text-lg leading-tight truncate ${template === 'film-border' ? 'text-white font-sans uppercase text-xs tracking-widest' : 'text-[#1E1C1A]'}`}>
                      {headlineText || 'Your Title Here'}
                    </h3>
                    <p className={`text-[9px] font-mono tracking-wider uppercase mt-1 truncate ${template === 'film-border' ? 'text-amber-400' : 'text-[#7A7268]'}`}>
                      {subCaption || 'LOCATION • DATE • NOTE'}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>

            <span className="absolute bottom-3 left-4 text-[10px] font-mono bg-white/75 backdrop-blur-md px-2.5 py-1 rounded-full text-[#5C4533]">
              Drag horizontally to inspect angle • {size}
            </span>
          </div>

          {/* Preset / Upload Bar */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {SAMPLE_POSTER_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => {
                    setSelectedImage(preset.url);
                    setUploadedRecord(null);
                  }}
                  className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === preset.url && !uploadedRecord
                      ? 'border-[#C85A32] scale-105'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1E1C1A] text-white text-xs font-semibold hover:bg-[#383431] transition-colors shrink-0">
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading Photo...' : 'Upload Your Photo'}</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* RIGHT: Poster Customizer Controls (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-5">
          {/* 1. Design Template */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2">
              1. Poster Design Style
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(templateLabels) as PosterTemplate[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setTemplate(key)}
                  className={`p-2.5 rounded-2xl text-xs font-bold border-2 text-left transition-all cursor-pointer ${
                    template === key
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {templateLabels[key]}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Custom Title / Quote & Coordinates */}
          {template !== 'minimal-gallery' && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1 flex items-center gap-1">
                  <Type className="w-3.5 h-3.5" /> 2. Poster Headline / Quote
                </label>
                <input
                  type="text"
                  maxLength={45}
                  value={headlineText}
                  onChange={(e) => setHeadlineText(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E7DFC6] bg-[#FAF7F2] focus:border-[#C85A32] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Subtitle / Date / Coordinates
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={subCaption}
                  onChange={(e) => setSubCaption(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E7DFC6] bg-[#FAF7F2] focus:border-[#C85A32] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* 3. Size */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2">
              3. Poster Dimensions
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(sizeBasePrice).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 text-left transition-all cursor-pointer ${
                    size === s
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Frame Option */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2">
              4. Framing
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Prints Only (No Frame)',
                'Sleek Matte Black Wood (+₹350)',
                'Natural Oak Wood (+₹350)',
                'Warm Walnut Wood (+₹350)'
              ].map((fr) => (
                <button
                  key={fr}
                  onClick={() => setFrame(fr)}
                  className={`p-2 rounded-xl text-[11px] font-semibold border-2 text-left transition-all cursor-pointer ${
                    frame === fr
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {fr}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Paper & Qty */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                5. Paper Finish
              </label>
              <select
                value={paperFinish}
                onChange={(e) => setPaperFinish(e.target.value)}
                className="w-full p-2.5 rounded-xl text-xs font-semibold border border-[#E7DFC6] bg-[#FAF7F2]"
              >
                <option value="300 GSM Museum Matte">300 GSM Matte</option>
                <option value="Fine Luster Pearl">Fine Luster Pearl</option>
                <option value="Textured Cotton Rag (+₹100)">Cotton Rag (+₹100)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                Quantity
              </label>
              <div className="flex items-center justify-between border border-[#E7DFC6] rounded-xl px-3 py-1.5 bg-[#FAF7F2]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="font-bold text-sm px-1 cursor-pointer">-</button>
                <span className="text-xs font-bold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="font-bold text-sm px-1 cursor-pointer">+</button>
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1">
              Studio Notes (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Match warm golden tone..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-[#E7DFC6] bg-[#FAF7F2]"
            />
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="300 GSM Museum Rag"
            uploadedResult={uploadedRecord}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrderWhatsApp}
          />
        </div>
      </div>
    </div>
  );
};
