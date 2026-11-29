import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, RefreshCw } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

interface RetroPhoto {
  id: string;
  caption: string;
  date: string;
  image: string;
  rotation: number;
}

const RETRO_PHOTOS: RetroPhoto[] = [
  {
    id: 'rp-1',
    caption: 'sunset swim',
    date: "'24 07 14",
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80',
    rotation: -5
  },
  {
    id: 'rp-2',
    caption: 'sunday coffee',
    date: "'25 02 18",
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80',
    rotation: 4
  },
  {
    id: 'rp-3',
    caption: 'golden hour glow',
    date: "'25 09 03",
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
    rotation: -2
  },
  {
    id: 'rp-4',
    caption: 'mountain hike',
    date: "'24 11 20",
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80',
    rotation: 7
  }
];

export const RetroPrintStack: React.FC = () => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isDeveloping, setIsDeveloping] = useState(false);

  const cyclePhoto = () => {
    setIsDeveloping(true);
    setActivePhotoIndex((prev) => (prev + 1) % RETRO_PHOTOS.length);
    setTimeout(() => setIsDeveloping(false), 800);
  };

  const current = RETRO_PHOTOS[activePhotoIndex];

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>The Darkroom Studio Table</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          Retro Polaroid-Style Prints
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Heavyweight 350 GSM cotton-touch paper with classic Polaroid margins, textured borders, and custom vintage date stamps.
        </p>
      </div>

      {/* Darkroom Studio Desk Environment */}
      <div className="relative rounded-3xl bg-[#23201D] p-8 sm:p-14 border border-[#3C3630] shadow-2xl overflow-hidden min-h-[460px] flex flex-col md:flex-row items-center justify-around gap-8">
        {/* Amber Studio Darkroom Safelight Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_top,rgba(217,130,43,0.18),transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[radial-gradient(ellipse_at_bottom,rgba(200,90,50,0.15),transparent_70%)] pointer-events-none" />

        {/* Left Side: Nostalgic Context / Film Notes */}
        <div className="text-white z-10 max-w-md space-y-4 text-center md:text-left">
          <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/10 text-amber-300 backdrop-blur-md">
            Darkroom Lab • Batch 2026
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold">
            Physical memories develop with soul.
          </h3>
          <p className="text-xs sm:text-sm text-[#A89F91] leading-relaxed">
            Every photo print is cured with a matte UV coat to prevent fading or yellowing for over 75 years. Taped to moodboards, pinned to corkboards, or gifted in our craft envelopes.
          </p>

          <div className="pt-2 flex items-center justify-center md:justify-start gap-4">
            <button
              onClick={cyclePhoto}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 border border-white/10"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Flip to Next Print</span>
            </button>
            <span className="text-xs text-[#8C827A]">
              {activePhotoIndex + 1} of {RETRO_PHOTOS.length}
            </span>
          </div>
        </div>

        {/* Right Side: The Developing Retro Print on Table */}
        <div className="relative z-10 flex items-center justify-center p-4">
          <motion.div
            key={current.id}
            initial={{ scale: 0.9, rotate: current.rotation - 10, opacity: 0 }}
            animate={{ scale: 1, rotate: current.rotation, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="relative w-64 sm:w-72 bg-[#FAF7F2] p-4 pb-8 rounded-lg shadow-2xl border border-[#E7DFC6]"
            style={{
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.7), 0 0 20px rgba(0,0,0,0.4)'
            }}
          >
            {/* Washi Tape Strip on Top Edge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#E5D7B7]/90 rotate-1 shadow-xs border-y border-dashed border-[#D5C29C] backdrop-blur-xs" />

            {/* Photo Square Viewport */}
            <div className="relative aspect-square overflow-hidden rounded-xs bg-[#1A1816]">
              <img
                src={current.image}
                alt={current.caption}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  isDeveloping ? 'brightness-50 contrast-125 sepia-50' : 'brightness-100 contrast-100'
                }`}
              />

              {/* Developing Exposure Mask Animation */}
              {isDeveloping && (
                <div className="absolute inset-0 bg-[#C85A32]/30 animate-pulse pointer-events-none" />
              )}

              {/* Vintage Grain Texture Simulation */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)] pointer-events-none" />
            </div>

            {/* Handwritten Caption & Date Stamp Bottom Area */}
            <div className="pt-4 flex items-center justify-between px-1">
              <span className="font-serif italic text-sm text-[#2E2822] tracking-wide">
                {current.caption}
              </span>
              <span className="font-mono text-xs font-bold text-[#C85A32] tracking-wider">
                {current.date}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E7DFC6]">
        <div>
          <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
            Retro Print Packs (Set of 12, 24, or 48)
          </h4>
          <p className="text-xs text-[#7A7268]">
            Includes complimentary mini wooden display stands and washi tape strips in your gift box.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/custom/retro-prints"
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1"
          >
            <span>Retro Customizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: 'Retro Polaroid Prints (Set of 24)',
              category: 'Retro Prints',
              quantity: 24,
              size: '4x4 inch Classic',
              estimatedPrice: 399,
              notes: 'Ordered from Darkroom Studio Table'
            }}
            label="Order 24 Retro Prints (₹399)"
            size="md"
            variant="primary"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
