import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

interface PhotoboothCut {
  id: string;
  user: string;
  filter: 'vintage-warm' | 'classic-bw' | 'vibrant-color';
  images: string[];
}

const STRIPS: PhotoboothCut[] = [
  {
    id: 'strip-1',
    user: 'Besties Summer',
    filter: 'vintage-warm',
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    ]
  },
  {
    id: 'strip-2',
    user: 'Couple Roadtrip',
    filter: 'classic-bw',
    images: [
      'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
    ]
  },
  {
    id: 'strip-3',
    user: 'Golden Coast',
    filter: 'vibrant-color',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80'
    ]
  }
];

export const PhotoboothReel: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'vintage-warm' | 'classic-bw'>('all');

  const filteredStrips = selectedFilter === 'all'
    ? STRIPS
    : STRIPS.filter((s) => s.filter === selectedFilter);

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Authentic 4-Cut Film Strips</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          Photobooth Reel
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Vertical continuous film strips with authentic sprocket borders, custom footer dates, and matte archival coating.
        </p>
      </div>

      {/* Filter Switcher */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {(['all', 'vintage-warm', 'classic-bw'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
              selectedFilter === filter
                ? 'bg-[#1E1C1A] text-white shadow-xs'
                : 'bg-white text-[#6E665C] border border-[#E7DFC6] hover:bg-[#FAF7F2]'
            }`}
          >
            {filter === 'all' ? 'All Aesthetics' : filter.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* 3D Perspective Reel Stage */}
      <div className="relative rounded-3xl bg-[#1A1816] p-8 sm:p-14 border border-[#2E2A27] shadow-2xl overflow-hidden min-h-[480px] flex items-center justify-center">
        {/* Subtle Film Grain and Light Flare */}
        <div className="absolute inset-0 bg-radial from-white/5 via-transparent to-transparent pointer-events-none" />

        <div className="relative flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {filteredStrips.map((strip, idx) => {
            const rotY = idx === 0 ? -8 : idx === 1 ? 0 : 8;

            return (
              <motion.div
                key={strip.id}
                whileHover={{ scale: 1.05, rotateY: 0, zIndex: 30 }}
                style={{
                  transform: `perspective(1000px) rotateY(${rotY}deg)`,
                  transition: 'transform 0.4s ease-out'
                }}
                className="w-36 sm:w-44 bg-white p-2.5 pb-6 rounded-md shadow-2xl border border-gray-200 cursor-pointer group"
              >
                {/* 4 Photo Cuts */}
                <div className="space-y-2">
                  {strip.images.map((imgUrl, i) => (
                    <div
                      key={i}
                      className="relative aspect-4/3 overflow-hidden rounded-xs bg-[#2A2724]"
                    >
                      <img
                        src={imgUrl}
                        alt={`Cut ${i + 1}`}
                        className={`w-full h-full object-cover ${
                          strip.filter === 'classic-bw'
                            ? 'grayscale contrast-125'
                            : strip.filter === 'vintage-warm'
                            ? 'sepia-25 contrast-110'
                            : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {/* Footer Film Branding */}
                <div className="pt-3 text-center border-t border-gray-100 mt-2">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-gray-500 font-bold block">
                    FRAMES PHOTOBOOTH
                  </span>
                  <span className="text-[8px] text-gray-400 block font-mono">
                    2026.04 • #{strip.id}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E7DFC6]">
        <div>
          <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
            Custom Photobooth Strips (Set of 6 or 12)
          </h4>
          <p className="text-xs text-[#7A7268]">
            Perfect for gifting to your best friend, decorating locker doors, or taping to your computer monitor.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/custom/photobooth"
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1"
          >
            <span>Strip Customizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: 'Custom Photobooth Strips (Set of 6)',
              category: 'Photobooth Strips',
              quantity: 6,
              estimatedPrice: 279,
              notes: 'Ordered from Photobooth Reel'
            }}
            label="Order 6 Strips (₹279)"
            size="md"
            variant="primary"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
