import React, { useState } from 'react';
import { Image as ImageIcon, Upload, Sliders, Calendar, Type } from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadCustomerImage, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_RETRO_PHOTOS = [
  { name: 'Beach Sunset Laughs', url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80' },
  { name: 'Cafe Date Candid', url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80' },
  { name: 'Mountain Roadtrip', url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80' }
];

export const RetroPrintsCustomizer: React.FC = () => {
  const [packSize, setPackSize] = useState('Pack of 20 Prints (Most Popular)');
  const [filterStyle, setFilterStyle] = useState<'warm' | 'bw' | 'sepia' | 'none'>('warm');
  const [borderType, setBorderType] = useState('Classic Polaroid White');
  const [caption, setCaption] = useState('the best days with you');
  const [dateStamp, setDateStamp] = useState('14.07.2024');
  const [finish, setFinish] = useState('Velvet Matte Art Paper');
  const [selectedImage, setSelectedImage] = useState(SAMPLE_RETRO_PHOTOS[0].url);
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
      showToast('Photo uploaded & Polaroid profile rendered!', 'success');
    } catch {
      showToast('Failed to process photo', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const packPricing: Record<string, number> = {
    'Pack of 10 Prints': 249,
    'Pack of 20 Prints (Most Popular)': 399,
    'Pack of 35 Prints + Stand': 599,
    'Curated Keepsake Box of 50': 799
  };

  const totalPrice = packPricing[packSize] || 399;

  const handleAddToBag = () => {
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.85 } });
    addItem({
      productId: 'retro-photo-set',
      productName: 'Custom Retro Prints Set',
      category: 'Retro Prints',
      thumbnail: uploadedRecord?.localDataUrl || selectedImage,
      uploadedImageUrl: uploadedRecord?.imageUrl,
      uploadedImageId: uploadedRecord?.imageId,
      previewUrl: uploadedRecord?.previewUrl,
      size: `3.5 × 4.2 in (${packSize})`,
      frame: borderType,
      paperFinish: `${finish} • Filter: ${filterStyle.toUpperCase()}`,
      caption,
      dateStamp,
      unitPrice: totalPrice,
      quantity: 1,
      customizerRoute: '/custom/retro-prints'
    });
    showToast('Added Retro Prints Set to Order Bag', 'success');
    openBag();
  };

  const handleOrder = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: 'Custom Retro Prints Set',
      category: 'Retro Prints',
      size: '3.5 × 4.2 in (Polaroid Format)',
      frame: borderType,
      paperFinish: `${finish} • Filter: ${filterStyle.toUpperCase()}`,
      caption: caption,
      dateStamp: dateStamp,
      quantity: packSize,
      estimatedPrice: totalPrice,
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
          <ImageIcon className="w-4 h-4" /> Analog Darkroom Studio
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Retro Prints & Polaroid Keepsakes
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          Nostalgic white-border prints inspired by vintage instant film. Add custom handwritten-style captions, dates, and warm analog film tones.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: Realistic Polaroid Mockup (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl p-8 sm:p-14 bg-[#EBE5D8] min-h-[440px] flex items-center justify-center overflow-hidden shadow-frame">
            <div className="absolute inset-0 paper-texture opacity-40 pointer-events-none" />

            {/* Vintage Polaroid Card with Tape */}
            <div className="relative group max-w-xs sm:max-w-sm w-full mx-auto transform transition-transform duration-300 hover:rotate-1 hover:scale-105">
              
              {/* Top Washi Tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-28 h-7 washi-tape rotate-1 shadow-xs" />

              {/* Main Polaroid Body */}
              <div 
                className={`relative rounded-xs p-4 sm:p-5 shadow-polaroid transition-colors ${
                  borderType.includes('Cream') ? 'bg-[#FAF4E8]' : borderType.includes('Noir') ? 'bg-[#1C1A19]' : 'bg-white'
                }`}
              >
                {/* Square Photo Area */}
                <div className="relative aspect-square w-full rounded-xs overflow-hidden bg-black/10">
                  <img
                    src={selectedImage}
                    alt="Retro Polaroid Preview"
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      filterStyle === 'warm'
                        ? 'sepia-25 saturate-125 contrast-105 hue-rotate-[-5deg]'
                        : filterStyle === 'bw'
                        ? 'grayscale contrast-125'
                        : filterStyle === 'sepia'
                        ? 'sepia-75 contrast-110'
                        : ''
                    }`}
                  />
                  {/* Subtle film grain simulation */}
                  <div className="absolute inset-0 bg-radial from-transparent to-black/15 pointer-events-none" />
                </div>

                {/* Bottom Polaroid Margin with Handwritten Caption & Date */}
                <div className="pt-4 pb-1 px-1 flex flex-col items-center justify-center text-center">
                  <p 
                    className={`font-hand text-xl sm:text-2xl leading-none transition-colors ${
                      borderType.includes('Noir') ? 'text-[#FAF7F2]' : 'text-[#2D2A26]'
                    }`}
                  >
                    {caption || 'write your memory...'}
                  </p>
                  {dateStamp && (
                    <span 
                      className={`text-[11px] font-mono tracking-widest mt-2 uppercase ${
                        borderType.includes('Noir') ? 'text-[#9C9488]' : 'text-[#8C827A]'
                      }`}
                    >
                      {dateStamp}
                    </span>
                  )}
                </div>
              </div>

              {/* Floating stack effect under the main polaroid */}
              <div className="absolute -inset-1 rounded-sm bg-white/60 -rotate-3 -z-10 shadow-sm pointer-events-none" />
              <div className="absolute -inset-2 rounded-sm bg-[#F5EFE6] rotate-2 -z-20 shadow-xs pointer-events-none" />
            </div>

            {/* Bottom Info badge */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#7A7268] z-10 pointer-events-none">
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                3.5 × 4.2 in • 350 GSM Cardstock
              </span>
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                Free String & 10 Clips Included
              </span>
            </div>
          </div>

          {/* Preset Photo Selector / Upload */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E1C1A]">Try Sample Moments</p>
              <div className="flex gap-2 mt-2">
                {SAMPLE_RETRO_PHOTOS.map((preset) => (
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

        {/* RIGHT: Retro Customizer Options (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          {/* Caption & Date Inputs */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5 flex items-center gap-1">
                <Type className="w-3.5 h-3.5" /> 1. Handwritten Bottom Caption
              </label>
              <input
                type="text"
                maxLength={40}
                placeholder="e.g. golden hour with my favorite human"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full text-sm p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> 2. Date Stamp / Location
              </label>
              <input
                type="text"
                maxLength={20}
                placeholder="e.g. 14.07.2024 or Goa '23"
                value={dateStamp}
                onChange={(e) => setDateStamp(e.target.value)}
                className="w-full text-sm p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
              />
            </div>
          </div>

          {/* Filter Style */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5 flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" /> 3. Analog Color Profile
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'warm', name: 'Warm 35mm Film', desc: 'Golden skin & soft grain' },
                { id: 'bw', name: 'Cinema Noir B&W', desc: 'Timeless deep contrast' },
                { id: 'sepia', name: 'Vintage Sepia', desc: '90s nostalgic tint' },
                { id: 'none', name: 'True Color', desc: 'Original camera tones' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setFilterStyle(item.id as any)}
                  className={`p-2.5 rounded-2xl text-left border-2 transition-all ${
                    filterStyle === item.id
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  <p className="text-xs font-bold">{item.name}</p>
                  <p className="text-[10px] text-[#7A7268]">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Border Frame */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              4. Polaroid Border Paper
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Classic Polaroid White', 'Aged Parchment Cream', 'Cinema Noir Black'].map((b) => (
                <button
                  key={b}
                  onClick={() => setBorderType(b)}
                  className={`py-2 px-2 rounded-xl text-center text-xs font-semibold border-2 transition-all ${
                    borderType === b
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {b.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Finish selection */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              5. Paper Finish
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['Velvet Matte Art Paper', 'Fine Pearl Luster'].map((fn) => (
                <button
                  key={fn}
                  onClick={() => setFinish(fn)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border-2 transition-all text-left ${
                    finish === fn
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {fn}
                </button>
              ))}
            </div>
          </div>

          {/* Pack Size */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              6. Pack Quantity
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(packPricing).map((pack) => (
                <button
                  key={pack}
                  onClick={() => setPackSize(pack)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    packSize === pack
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {pack}
                </button>
              ))}
            </div>
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="Free Wooden Clips & String"
            uploadedResult={uploadedRecord}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrder}
          />

        </div>

      </div>
    </div>
  );
};
