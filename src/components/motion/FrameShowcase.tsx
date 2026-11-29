import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

interface WoodFinish {
  id: string;
  name: string;
  borderClass: string;
  colorHex: string;
  description: string;
}

const WOOD_FINISHES: WoodFinish[] = [
  {
    id: 'oak',
    name: 'Natural Scandinavian Oak',
    borderClass: 'border-[#C5A880]',
    colorHex: '#C5A880',
    description: 'Warm blonde grain with subtle natural wood rings.'
  },
  {
    id: 'walnut',
    name: 'Deep Smoked Walnut',
    borderClass: 'border-[#4A3525]',
    colorHex: '#4A3525',
    description: 'Rich dark espresso tones, elegant and moody.'
  },
  {
    id: 'black',
    name: 'Matte Gallery Charcoal',
    borderClass: 'border-[#1E1C1A]',
    colorHex: '#1E1C1A',
    description: 'Ultra-crisp modern minimalist studio edge.'
  },
  {
    id: 'white',
    name: 'Studio White Oak',
    borderClass: 'border-[#EAE5DC]',
    colorHex: '#EAE5DC',
    description: 'Bright, airy, museum-grade architectural profile.'
  }
];

export const FrameShowcase: React.FC = () => {
  const [selectedFinish, setSelectedFinish] = useState<WoodFinish>(WOOD_FINISHES[0]);
  const [hasMatBoard, setHasMatBoard] = useState(true);

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Solid Sustainably-Sourced Timber</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          Handcrafted Solid Wood Frames
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Solid ash and oak mouldings, acid-free bevel-cut mat boards, and optical-grade shatterproof acrylic glass.
        </p>
      </div>

      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E7DFC6] shadow-xs mb-8">
        {/* Wood Finish Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8C827A] mr-2">
            Finish:
          </span>
          {WOOD_FINISHES.map((finish) => (
            <button
              key={finish.id}
              onClick={() => setSelectedFinish(finish)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                selectedFinish.id === finish.id
                  ? 'bg-[#1E1C1A] text-white shadow-xs'
                  : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: finish.colorHex }}
              />
              <span>{finish.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Mat Board Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHasMatBoard(!hasMatBoard)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              hasMatBoard
                ? 'bg-[#536B5C] text-white'
                : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
            }`}
          >
            {hasMatBoard ? '✓ Bevel Mat Board Active' : '+ Add Passe-Partout Mat'}
          </button>
        </div>
      </div>

      {/* 3D Depth Room Stage */}
      <div className="relative rounded-3xl bg-[#EBE4D8] p-8 sm:p-16 border border-[#D8CEBF] shadow-inner overflow-hidden min-h-[460px] flex items-center justify-center">
        {/* Wall Depth & Light Cast */}
        <div className="absolute inset-0 bg-radial from-white/40 via-transparent to-black/10 pointer-events-none" />

        {/* 3D Elevated Solid Wood Frame */}
        <motion.div
          key={`${selectedFinish.id}-${hasMatBoard}`}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={`relative max-w-sm w-full aspect-3/4 p-4 sm:p-6 rounded-xl border-12 sm:border-16 shadow-2xl transition-colors duration-500 ${selectedFinish.borderClass} bg-white`}
          style={{
            boxShadow: '0 30px 60px -15px rgba(0,0,0,0.4), 0 0 15px rgba(0,0,0,0.1)'
          }}
        >
          {/* Mat Board Layer */}
          <div
            className={`relative w-full h-full transition-all duration-300 rounded-xs overflow-hidden ${
              hasMatBoard
                ? 'p-6 sm:p-8 bg-[#FAF7F2] shadow-inner border border-[#E2DBD0]'
                : 'p-0'
            }`}
          >
            {/* The Print Artwork */}
            <div className="relative w-full h-full overflow-hidden rounded-xs bg-[#1A1816]">
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"
                alt="Framed Fine Art"
                className="w-full h-full object-cover"
              />

              {/* Glass Reflection Simulation */}
              <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E7DFC6]">
        <div>
          <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
            {selectedFinish.name}
          </h4>
          <p className="text-xs text-[#7A7268]">
            {selectedFinish.description} Comes pre-installed with heavy-duty sawtooth hanging hardware.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/custom/frames"
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1"
          >
            <span>Frame Customizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: `Custom Photo Frame (${selectedFinish.name})`,
              category: 'Custom Frames',
              frame: selectedFinish.name,
              size: 'A3 (12x18 in)',
              finish: hasMatBoard ? 'With Bevel Mat' : 'Full Bleed',
              estimatedPrice: 1299,
              notes: 'Ordered from Frame Showcase'
            }}
            label="Order Frame on WhatsApp (₹1,299)"
            size="md"
            variant="primary"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
