import React, { useState } from 'react';
import { Upload, Type, Film, Palette } from 'lucide-react';
import { generateWhatsAppOrderLink } from '../../config/whatsapp';
import { useOrderBag } from '../../context/OrderBagContext';
import { useToast } from '../../context/ToastContext';
import { uploadMultipleCustomerImages, type UploadedImageResult } from '../../services/imageUpload';
import { StudioActionsBar } from '../../components/customizer/StudioActionsBar';
import confetti from 'canvas-confetti';

const SAMPLE_PHOTOBOOTHS = [
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=80',
];

export const PhotoboothCustomizer: React.FC = () => {
  const [shots, setShots] = useState<3 | 4>(4);
  const [packQuantity, setPackQuantity] = useState('Set of 4 Strips');
  const [borderColor, setBorderColor] = useState<'white' | 'black' | 'cream' | 'pink'>('white');
  const [footerText, setFooterText] = useState('candid memories on repeat ♡');
  const [dateText, setDateText] = useState('02.14.2024');
  const [filter, setFilter] = useState<'color' | 'bw' | 'warm'>('color');
  const [photos, setPhotos] = useState<string[]>(SAMPLE_PHOTOBOOTHS);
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
      showToast(`${results.length} photobooth moments uploaded!`, 'success');
    } catch {
      showToast('Could not process uploaded photos', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const pricing: Record<string, number> = {
    'Set of 2 Strips': 199,
    'Set of 4 Strips': 299,
    'Set of 8 Strips (Party Pack)': 499,
    'Set of 12 Strips (Event Box)': 699,
  };

  const totalPrice = pricing[packQuantity] || 299;

  const handleAddToBag = () => {
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.85 } });
    addItem({
      productId: 'photobooth-strip-set',
      productName: `Custom Photobooth Strips (${shots}-Cut • ${packQuantity})`,
      category: 'Photobooth Strips',
      thumbnail: uploadedRecords[0]?.localDataUrl || photos[0],
      uploadedImageUrls: uploadedRecords.map((r) => r.previewUrl),
      uploadedImageId: uploadedRecords[0]?.imageId,
      previewUrl: uploadedRecords[0]?.previewUrl,
      size: `2 × 7.5 in (${packQuantity})`,
      frame: `Border: ${borderColor.toUpperCase()} • Filter: ${filter.toUpperCase()}`,
      caption: footerText,
      dateStamp: dateText,
      splitPanels: shots,
      unitPrice: totalPrice,
      quantity: 1,
      customizerRoute: '/custom/photobooth'
    });
    showToast('Added Photobooth Strips to Order Bag', 'success');
    openBag();
  };

  const handleOrder = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: 'Custom Photobooth Strips',
      category: 'Photobooth Strips',
      size: '2 × 7.5 in (Vertical Film Strip)',
      frame: `Border: ${borderColor.toUpperCase()} • Filter: ${filter.toUpperCase()}`,
      caption: footerText,
      dateStamp: dateText,
      splitPanels: shots,
      quantity: packQuantity,
      estimatedPrice: totalPrice,
      hasUploadedPhoto: uploadedRecords.length > 0,
      uploadedImageUrls: uploadedRecords.map((r) => r.previewUrl)
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const borderStyles = {
    white: { bg: 'bg-white', text: 'text-[#1E1C1A]', sub: 'text-[#7A7268]' },
    black: { bg: 'bg-[#181615]', text: 'text-white', sub: 'text-[#A89F93]' },
    cream: { bg: 'bg-[#F5EFE4]', text: 'text-[#2D2A26]', sub: 'text-[#8C827A]' },
    pink: { bg: 'bg-[#F9ECEB]', text: 'text-[#4A2828]', sub: 'text-[#8A5B5B]' },
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
          <Film className="w-4 h-4" /> Vertical Strip Studio
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-black text-[#1E1C1A]">
          Photobooth Strips Customizer
        </h1>
        <p className="text-sm md:text-base text-[#7A7268] mt-2 max-w-2xl">
          Sequential smiles, silly faces, and pure candid laughter. Recreate classic arcade photobooth film strips with custom border palettes and date prints.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: Realistic Vertical Photobooth Strip Preview (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl p-6 sm:p-12 bg-[#EBE5D8] min-h-[520px] flex items-center justify-center overflow-hidden shadow-frame">
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

            {/* Vertical Strip Mockup */}
            <div className="relative group max-w-[210px] sm:max-w-[230px] w-full mx-auto transform transition-all duration-300 hover:scale-102 hover:-rotate-1">
              
              {/* Subtle film strip shadow */}
              <div className="absolute -inset-2 rounded-2xl bg-black/20 blur-lg transform translate-y-3 pointer-events-none" />

              {/* Strip body */}
              <div className={`relative rounded-xl p-3 sm:p-4 shadow-xl transition-colors duration-300 ${borderStyles[borderColor].bg}`}>
                
                {/* Micro film perforations top header */}
                <div className="flex items-center justify-between px-2 pb-2.5 opacity-40">
                  <span className="text-[8px] font-mono tracking-widest font-bold uppercase">
                    FRAMES FILM 400
                  </span>
                  <div className="w-2 h-2 rounded-full border border-current" />
                </div>

                {/* Vertical Photo Frames */}
                <div className="space-y-2">
                  {photos.slice(0, shots).map((imgUrl, i) => (
                    <div 
                      key={i} 
                      className="relative aspect-4/3 rounded-md overflow-hidden bg-black/10 shadow-inner group/photo"
                    >
                      <img
                        src={imgUrl}
                        alt={`Photobooth shot ${i + 1}`}
                        className={`w-full h-full object-cover transition-all ${
                          filter === 'bw'
                            ? 'grayscale contrast-125'
                            : filter === 'warm'
                            ? 'sepia-30 saturate-120'
                            : ''
                        }`}
                      />
                      {/* Film gloss reflection */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                      
                      <span className="absolute bottom-1 right-1 text-[8px] font-mono px-1 rounded bg-black/50 text-white backdrop-blur-xs">
                        0{i + 1}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Custom Typography */}
                <div className="pt-3 pb-1 text-center">
                  <p className={`font-serif italic text-xs sm:text-sm font-semibold tracking-tight ${borderStyles[borderColor].text}`}>
                    {footerText || 'your memory message'}
                  </p>
                  {dateText && (
                    <p className={`text-[9px] font-mono tracking-widest mt-1 uppercase ${borderStyles[borderColor].sub}`}>
                      {dateText}
                    </p>
                  )}
                </div>
              </div>

              {/* Decorative side tape */}
              <div className="absolute -top-3 right-4 w-16 h-5 washi-tape rotate-6 shadow-xs pointer-events-none" />
            </div>

            {/* Bottom info badge */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#7A7268] z-10 pointer-events-none">
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                2 × 7.5 in Classic Vertical Proportions
              </span>
              <span className="backdrop-blur-md bg-white/70 px-2.5 py-1 rounded-full text-[11px] font-medium">
                Gloss Laminated Photo Film
              </span>
            </div>
          </div>

          {/* Upload photos selector */}
          <div className="p-4 rounded-2xl bg-white border border-[#E7DFC6] flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E1C1A]">Select Your {shots} Moments</p>
              <p className="text-xs text-[#7A7268] mt-0.5">Upload candid shots in sequence from top to bottom</p>
            </div>
            <label className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1E1C1A] text-white text-xs font-semibold hover:bg-[#383431] transition-colors shrink-0">
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload Photos'}</span>
              <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* RIGHT: Photobooth Customizer Options (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          {/* Shots per strip */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              1. Photos Per Strip
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShots(3)}
                className={`py-3 px-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                  shots === 3
                    ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                    : 'border-[#E7DFC6] text-[#1E1C1A]'
                }`}
              >
                3-Shot Classic
                <span className="block text-[10px] font-normal text-[#7A7268] mt-0.5">
                  Spacious portrait windows
                </span>
              </button>

              <button
                onClick={() => setShots(4)}
                className={`py-3 px-3 rounded-2xl text-xs font-bold border-2 transition-all ${
                  shots === 4
                    ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                    : 'border-[#E7DFC6] text-[#1E1C1A]'
                }`}
              >
                4-Shot Iconic (Popular)
                <span className="block text-[10px] font-normal text-[#7A7268] mt-0.5">
                  Classic carnival strip vibe
                </span>
              </button>
            </div>
          </div>

          {/* Border Color */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5 flex items-center gap-1">
              <Palette className="w-3.5 h-3.5" /> 2. Strip Border Palette
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'white', name: 'White', color: '#FFFFFF' },
                { id: 'black', name: 'Noir', color: '#181615' },
                { id: 'cream', name: 'Cream', color: '#F5EFE4' },
                { id: 'pink', name: 'Rose', color: '#F9ECEB' },
              ].map((b) => (
                <button
                  key={b.id}
                  onClick={() => setBorderColor(b.id as any)}
                  className={`p-2.5 rounded-2xl text-center border-2 transition-all flex flex-col items-center gap-1.5 ${
                    borderColor === b.id
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-black/20"
                    style={{ backgroundColor: b.color }}
                  />
                  <span className="text-xs font-bold">{b.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Footer Text & Date */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5 flex items-center gap-1">
                <Type className="w-3.5 h-3.5" /> 3. Bottom Strip Message
              </label>
              <input
                type="text"
                maxLength={45}
                placeholder="e.g. forever laughing with you ♡"
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                Date / Location Stamp
              </label>
              <input
                type="text"
                maxLength={20}
                placeholder="e.g. 14.02.2024"
                value={dateText}
                onChange={(e) => setDateText(e.target.value)}
                className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
              />
            </div>
          </div>

          {/* Filter */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              4. Photo Tone
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'color', name: 'Original Color' },
                { id: 'bw', name: 'Monochrome Noir' },
                { id: 'warm', name: 'Warm Nostalgia' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id as any)}
                  className={`py-2 px-2 rounded-xl text-center text-xs font-semibold border-2 transition-all ${
                    filter === f.id
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Pack Quantity */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2.5">
              5. Pack Quantity
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(pricing).map((p) => (
                <button
                  key={p}
                  onClick={() => setPackQuantity(p)}
                  className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left ${
                    packQuantity === p
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] text-[#1E1C1A]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <StudioActionsBar
            totalPrice={totalPrice}
            badgeText="Includes bookmark sleeves"
            uploadedResults={uploadedRecords}
            onAddToBag={handleAddToBag}
            onOrderWhatsApp={handleOrder}
          />

        </div>

      </div>
    </div>
  );
};
