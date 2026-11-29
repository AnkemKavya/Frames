import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Upload, CheckCircle2 } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

type FormatType = 'poster' | 'split' | 'retro' | 'photobooth' | 'pocket' | 'frame';

interface FormatOption {
  id: FormatType;
  label: string;
  defaultPrice: number;
}

const FORMAT_OPTIONS: FormatOption[] = [
  { id: 'poster', label: 'Custom Poster', defaultPrice: 699 },
  { id: 'split', label: 'Split Poster (3-Piece)', defaultPrice: 1999 },
  { id: 'retro', label: 'Retro Prints (24-pk)', defaultPrice: 399 },
  { id: 'photobooth', label: 'Photobooth (6-pk)', defaultPrice: 279 },
  { id: 'pocket', label: 'Mini Pocket (15-pk)', defaultPrice: 299 },
  { id: 'frame', label: 'Solid Wood Frame', defaultPrice: 1299 }
];

const PRESET_PHOTOS = [
  {
    id: 'ph-1',
    name: 'Coastline',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ph-2',
    name: 'Portraits',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ph-3',
    name: 'Alps',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
  }
];

export const CustomCreatorPreview: React.FC = () => {
  const [selectedFormat, setSelectedFormat] = useState<FormatType>('poster');
  const [activePhoto, setActivePhoto] = useState<string>(PRESET_PHOTOS[0].url);
  const [userUploaded, setUserUploaded] = useState(false);
  const [finishChoice, setFinishChoice] = useState<'Matte Archival' | 'Velvet Soft-Touch' | 'Lustre Gloss'>('Matte Archival');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setActivePhoto(url);
      setUserUploaded(true);
    }
  };

  const currentOption = FORMAT_OPTIONS.find((f) => f.id === selectedFormat) || FORMAT_OPTIONS[0];

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Interactive 5-Step Studio</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          Make It Yours in 5 Steps
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Upload your photo or select a memory, choose your physical format, inspect the real-time 3D mockup, and generate your WhatsApp order.
        </p>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-[#E7DFC6] shadow-sm">
        
        {/* Left Controls (Steps 1, 2, 3) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Step 1: Memory Photo */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#1E1C1A]">
                01 • Select Memory
              </span>
              <label className="text-xs text-[#C85A32] font-semibold cursor-pointer hover:underline flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Custom Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <div className="flex items-center gap-2">
              {PRESET_PHOTOS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePhoto(p.url);
                    setUserUploaded(false);
                  }}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                    activePhoto === p.url && !userUploaded
                      ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                      : 'border-[#E7DFC6] bg-white text-[#6E665C] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Format */}
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#1E1C1A] block mb-2">
              02 • Physical Format
            </span>
            <div className="grid grid-cols-2 gap-2">
              {FORMAT_OPTIONS.map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setSelectedFormat(fmt.id)}
                  className={`p-2.5 rounded-xl text-left text-xs font-semibold border transition-all ${
                    selectedFormat === fmt.id
                      ? 'border-[#1E1C1A] bg-[#1E1C1A] text-white shadow-xs'
                      : 'border-[#E7DFC6] bg-[#FAF7F2] text-[#1E1C1A] hover:bg-[#EAE2D2]'
                  }`}
                >
                  <span className="block truncate">{fmt.label}</span>
                  <span className={`text-[10px] block ${selectedFormat === fmt.id ? 'text-white/70' : 'text-[#8C827A]'}`}>
                    from ₹{fmt.defaultPrice}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Finish */}
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#1E1C1A] block mb-2">
              03 • Archival Paper Finish
            </span>
            <div className="flex gap-2">
              {(['Matte Archival', 'Velvet Soft-Touch', 'Lustre Gloss'] as const).map((fin) => (
                <button
                  key={fin}
                  onClick={() => setFinishChoice(fin)}
                  className={`flex-1 py-2 px-1 text-center rounded-xl text-xs font-semibold border transition-all ${
                    finishChoice === fin
                      ? 'border-[#536B5C] bg-[#536B5C]/10 text-[#536B5C]'
                      : 'border-[#E7DFC6] bg-[#FAF7F2] text-[#7A7268] hover:bg-[#EAE2D2]'
                  }`}
                >
                  {fin.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4 & 5: WhatsApp Action */}
          <div className="pt-4 border-t border-[#F1ECE1] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-[#8C827A] block">Estimated Studio Cost</span>
                <span className="text-2xl font-black text-[#1E1C1A]">
                  ₹{currentOption.defaultPrice}
                </span>
              </div>
              <span className="text-xs font-bold text-[#536B5C] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Ready to Print
              </span>
            </div>

            <WhatsAppOrderButton
              details={{
                productName: currentOption.label,
                category: currentOption.label,
                finish: finishChoice,
                estimatedPrice: currentOption.defaultPrice,
                notes: userUploaded
                  ? 'I uploaded my custom photo in the studio tool, sending it directly in this chat.'
                  : 'Selected demo photo preset.'
              }}
              label="Customize & Order on WhatsApp"
              size="lg"
              variant="glow"
              className="w-full"
            />
          </div>
        </div>

        {/* Right Live 3D Preview (Step 4 Visual) */}
        <div className="lg:col-span-7 relative aspect-4/3 rounded-2xl bg-[#EBE5D8] p-6 sm:p-10 border border-[#D5CBBA] shadow-inner flex items-center justify-center overflow-hidden">
          {/* Ambient Lighting */}
          <div className="absolute inset-0 bg-radial from-white/50 via-transparent to-black/10 pointer-events-none" />

          {/* Dynamic Mockup Presentation */}
          <motion.div
            key={`${selectedFormat}-${activePhoto}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="relative z-10 flex items-center justify-center"
          >
            {selectedFormat === 'split' ? (
              <div className="flex items-center gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-24 sm:w-32 aspect-2/3 bg-white p-2 rounded-lg shadow-2xl border-4 border-[#1E1C1A] overflow-hidden"
                  >
                    <div
                      className="relative w-full h-full overflow-hidden"
                      style={{
                        width: '300%',
                        left: `-${i * 100}%`,
                        position: 'relative'
                      }}
                    >
                      <img src={activePhoto} alt="Split" className="w-full h-full object-cover" />
                    </div>
                  </div>
                ))}
              </div>
            ) : selectedFormat === 'photobooth' ? (
              <div className="w-28 sm:w-36 bg-white p-2.5 pb-6 rounded shadow-2xl border border-gray-200">
                <div className="space-y-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="aspect-4/3 overflow-hidden rounded-xs bg-gray-100">
                      <img src={activePhoto} alt="Strip" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            ) : selectedFormat === 'retro' ? (
              <div className="w-52 sm:w-60 bg-[#FAF7F2] p-3 pb-8 rounded-lg shadow-2xl border border-[#E7DFC6] rotate-2">
                <div className="aspect-square overflow-hidden rounded-xs bg-gray-100">
                  <img src={activePhoto} alt="Retro" className="w-full h-full object-cover" />
                </div>
                <div className="pt-2 text-right">
                  <span className="font-mono text-[10px] text-[#C85A32] font-bold">'26 04 18</span>
                </div>
              </div>
            ) : (
              <div className="w-60 sm:w-72 aspect-3/4 bg-white p-3 rounded-xl shadow-2xl border-8 border-[#1E1C1A]">
                <div className="w-full h-full overflow-hidden rounded-xs bg-gray-100">
                  <img src={activePhoto} alt="Artwork" className="w-full h-full object-cover" />
                </div>
              </div>
            )}
          </motion.div>

          <span className="absolute bottom-3 right-4 text-[10px] font-mono text-[#8C827A] uppercase tracking-wider">
            Live 3D Specimen Mockup
          </span>
        </div>

      </div>
    </div>
  );
};
