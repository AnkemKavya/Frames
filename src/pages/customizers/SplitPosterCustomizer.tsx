import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Upload, 
  Check 
} from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadCustomerImage, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_PRESETS = [
  {
    name: 'Roadtrip Horizon',
    url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Alpine Sunset',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Golden Couple',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Architectural City',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80'
  }
];

export const SplitPosterCustomizer: React.FC = () => {
  const [panels, setPanels] = useState<2 | 3 | 4>(3);
  const [posterSize, setPosterSize] = useState('A3 (Per Panel)');
  const [frameStyle, setFrameStyle] = useState('Matte Black Wood');
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [customNotes, setCustomNotes] = useState('');
  const [selectedImage, setSelectedImage] = useState(SAMPLE_PRESETS[0].url);
  const [uploadedRecord, setUploadedRecord] = useState<UploadedImageResult | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [wallColor, setWallColor] = useState('#F0ECE1');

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
      showToast('Photo uploaded & sliced across panels!', 'success');
    } catch {
      showToast('Could not upload image. Try JPG or PNG.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const basePriceByPanels = {
    2: 799,
    3: 1199,
    4: 1599
  };

  const frameAddon = frameStyle === 'Prints Only (No Frame)' ? 0 : panels * 250;
  const sizeAddon = posterSize.includes('A3') ? panels * 150 : 0;
  const totalPrice = basePriceByPanels[panels] + frameAddon + sizeAddon;

  const handleAddToBag = () => {
    confetti({ particleCount: 35, spread: 55, origin: { y: 0.85 } });
    addItem({
      productId: 'split-poster-triptych',
      productName: `Custom Split Poster (${panels} Panels)`,
      category: 'Split Posters',
      thumbnail: uploadedRecord?.localDataUrl || selectedImage,
      uploadedImageUrl: uploadedRecord?.imageUrl,
      uploadedImageId: uploadedRecord?.imageId,
      previewUrl: uploadedRecord?.previewUrl,
      splitPanels: panels,
      size: posterSize,
      frame: frameStyle,
      layout: orientation,
      additionalNotes: customNotes,
      unitPrice: totalPrice,
      quantity: 1,
      customizerRoute: '/custom/split-poster'
    });
    showToast(`Added ${panels}-Panel Split Poster to Order Bag`, 'success');
    openBag();
  };

  const handleOrderWhatsApp = () => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: 'Custom Split Poster',
      category: 'Split Posters',
      splitPanels: panels,
      size: posterSize,
      frame: frameStyle,
      layout: orientation,
      quantity: 1,
      estimatedPrice: totalPrice,
      additionalNotes: customNotes,
      hasUploadedPhoto: !!uploadedRecord,
      previewUrl: uploadedRecord?.previewUrl
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumb & Header */}
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
          <Layers className="w-4 h-4" /> Studio 3D Customizer
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Multi-Panel Split Poster
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          One continuous photograph sliced seamlessly into 2, 3, or 4 museum panels. See your wall come alive before placing your WhatsApp order.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Interactive 3D Wall Preview (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div 
            className="relative rounded-3xl p-6 sm:p-10 border border-[#E5DEC9] transition-colors duration-500 min-h-[380px] sm:min-h-[460px] flex flex-col items-center justify-center overflow-hidden shadow-frame"
            style={{ backgroundColor: wallColor }}
          >
            {/* Wall Texture Overlay */}
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

            {/* Ceiling shadow effect */}
            <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />

            {/* Simulated 3D Multi-Panel Arrangement */}
            <div className="relative z-10 w-full max-w-xl mx-auto flex items-center justify-center">
              <div 
                className={`grid gap-3 sm:gap-4 w-full transition-all duration-500 ${
                  panels === 2 ? 'grid-cols-2' : panels === 3 ? 'grid-cols-3' : 'grid-cols-4'
                }`}
              >
                {Array.from({ length: panels }).map((_, idx) => {
                  const bgPositionX = `${(idx / (panels - 1)) * 100}%`;

                  return (
                    <motion.div
                      key={`${panels}-${idx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      className={`relative group shadow-2xl rounded-sm overflow-hidden cursor-pointer ${
                        frameStyle.includes('Matte Black')
                          ? 'border-[6px] sm:border-8 border-[#1A1918] ring-1 ring-black/40'
                          : frameStyle.includes('Oak')
                          ? 'border-[6px] sm:border-8 border-[#C9A87C] ring-1 ring-[#9E7B54]'
                          : frameStyle.includes('Walnut')
                          ? 'border-[6px] sm:border-8 border-[#4A3222] ring-1 ring-[#2E1F15]'
                          : 'border-2 border-white/80'
                      }`}
                      style={{
                        aspectRatio: orientation === 'landscape' ? '3/4' : '2/3',
                      }}
                    >
                      <div
                        className="w-full h-full bg-cover transition-transform duration-700"
                        style={{
                          backgroundImage: `url(${selectedImage})`,
                          backgroundPosition: `${bgPositionX} center`,
                          backgroundSize: `${panels * 100}% 100%`,
                          backgroundRepeat: 'no-repeat'
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/20 pointer-events-none" />
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-black/60 text-white backdrop-blur-xs">
                        {idx + 1}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Wall Floor line indicator */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#7A7268] z-10 pointer-events-none">
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                Live 3D Wall Perspective
              </span>
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                {panels} Panels • {posterSize}
              </span>
            </div>
          </div>

          {/* Wall background color switcher & helper */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#E7DFC6]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#7A7268]">Test Wall Vibe:</span>
              <div className="flex gap-1.5">
                {[
                  { color: '#F0ECE1', name: 'Cream' },
                  { color: '#E5DFD5', name: 'Alabaster' },
                  { color: '#32373B', name: 'Dark Slate' },
                  { color: '#C8B29E', name: 'Warm Terracotta' },
                ].map((item) => (
                  <button
                    key={item.color}
                    onClick={() => setWallColor(item.color)}
                    style={{ backgroundColor: item.color }}
                    className={`w-6 h-6 rounded-full border border-black/20 transition-transform ${
                      wallColor === item.color ? 'scale-110 ring-2 ring-[#C85A32]' : ''
                    }`}
                    title={item.name}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#536B5C] font-semibold">
              <Check className="w-3.5 h-3.5" /> Zero distortion guaranteed
            </div>
          </div>

          {/* Photo Selection / Upload Bar */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E1C1A]">
                Try With Presets Or Upload Your Photo
              </span>
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E1C1A] text-white text-xs font-semibold hover:bg-[#383431] transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploading ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => {
                    setSelectedImage(preset.url);
                    setUploadedRecord(null);
                  }}
                  className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all ${
                    selectedImage === preset.url && !uploadedRecord
                      ? 'border-[#C85A32] scale-102 ring-2 ring-[#C85A32]/20'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[9px] py-0.5 truncate text-center">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Customization Controls & WhatsApp Order (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          {/* Option 1: Panel Count */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              1. Choose Number of Panels
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => setPanels(num as 2 | 3 | 4)}
                  className={`py-3 px-3 rounded-2xl text-center font-bold text-sm border-2 transition-all ${
                    panels === num
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32] shadow-xs'
                      : 'border-[#E7DFC6] text-[#1E1C1A] hover:bg-[#F9F6F0]'
                  }`}
                >
                  {num} Panels
                  <span className="block text-[10px] font-normal text-[#7A7268] mt-0.5">
                    {num === 2 ? 'Diptych' : num === 3 ? 'Triptych (Fav)' : 'Quad'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Option 2: Panel Size */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              2. Individual Panel Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['A4 (8.3 × 11.7 in)', 'A3 (11.7 × 16.5 in)'].map((size) => (
                <button
                  key={size}
                  onClick={() => setPosterSize(size)}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold border-2 transition-all text-left ${
                    posterSize === size
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A] hover:bg-[#F9F6F0]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Option 3: Frame Finish */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              3. Frame Finish
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Matte Black Wood',
                'Natural Oak Pinewood',
                'Warm Walnut',
                'Prints Only (No Frame)'
              ].map((style) => (
                <button
                  key={style}
                  onClick={() => setFrameStyle(style)}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    frameStyle === style
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Option 4: Orientation */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              4. Orientation
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setOrientation('landscape')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                  orientation === 'landscape'
                    ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                    : 'border-[#E7DFC6] text-[#1E1C1A]'
                }`}
              >
                Panoramic Landscape
              </button>
              <button
                onClick={() => setOrientation('portrait')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                  orientation === 'portrait'
                    ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                    : 'border-[#E7DFC6] text-[#1E1C1A]'
                }`}
              >
                Vertical Portrait
              </button>
            </div>
          </div>

          {/* Optional Notes */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
              Additional Studio Notes (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Please enhance shadows, center my girlfriend's smile on panel 2..."
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
            />
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="Includes layout design & crop"
            uploadedResult={uploadedRecord}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrderWhatsApp}
          />

        </div>

      </div>
    </div>
  );
};
