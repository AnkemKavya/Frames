import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Laptop, Smartphone, BookOpen } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

interface Sticker {
  id: string;
  name: string;
  shape: string;
  image: string;
  rotation: number;
}

const STICKERS: Sticker[] = [
  {
    id: 'st-1',
    name: 'Retro Sunshine',
    shape: 'Die-cut circle',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80',
    rotation: -8
  },
  {
    id: 'st-2',
    name: 'Film Strip Smile',
    shape: 'Wave stamp',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    rotation: 6
  },
  {
    id: 'st-3',
    name: 'Tokyo Sunset',
    shape: 'Archival square',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    rotation: -4
  },
  {
    id: 'st-4',
    name: 'Besties Memory',
    shape: 'Heart contour',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    rotation: 10
  }
];

export const StickerPlayground: React.FC = () => {
  const [activeFinish, setActiveFinish] = useState<'matte' | 'glossy' | 'holographic'>('holographic');
  const [activeSurface, setActiveSurface] = useState<'laptop' | 'phone' | 'journal'>('laptop');
  const [peeledId, setPeeledId] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Waterproof Vinyl & Holographic Foil</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          The Sticker Playground
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Peelable, scratch-resistant vinyl stickers printed with vivid archival ink. Tap any sticker to peel and inspect finish.
        </p>
      </div>

      {/* Surface & Finish Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E7DFC6] shadow-xs mb-8">
        {/* Surface Switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8C827A] mr-2">
            Surface:
          </span>
          <button
            onClick={() => setActiveSurface('laptop')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSurface === 'laptop'
                ? 'bg-[#1E1C1A] text-white shadow-xs'
                : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" /> Laptop Lid
          </button>
          <button
            onClick={() => setActiveSurface('phone')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSurface === 'phone'
                ? 'bg-[#1E1C1A] text-white shadow-xs'
                : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Phone Case
          </button>
          <button
            onClick={() => setActiveSurface('journal')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSurface === 'journal'
                ? 'bg-[#1E1C1A] text-white shadow-xs'
                : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Journal
          </button>
        </div>

        {/* Finish Switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8C827A] mr-2">
            Finish:
          </span>
          {(['holographic', 'matte', 'glossy'] as const).map((finish) => (
            <button
              key={finish}
              onClick={() => setActiveFinish(finish)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                activeFinish === finish
                  ? 'bg-[#C85A32] text-white'
                  : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
              }`}
            >
              {finish === 'holographic' ? '✨ Holographic' : finish}
            </button>
          ))}
        </div>
      </div>

      {/* Surface Preview Canvas */}
      <div className="relative rounded-3xl bg-[#E8E2D5] p-8 sm:p-14 border border-[#D5CBBA] shadow-inner overflow-hidden min-h-[400px] flex items-center justify-center">
        {/* Device Silhouette Base */}
        <div
          className={`relative transition-all duration-500 rounded-3xl p-6 sm:p-10 shadow-2xl ${
            activeSurface === 'laptop'
              ? 'w-full max-w-2xl aspect-16/10 bg-[#35373A] border-4 border-[#252628]'
              : activeSurface === 'phone'
              ? 'w-72 aspect-9/18 bg-[#2A2B2D] border-4 border-[#1E1F21] rounded-[40px]'
              : 'w-full max-w-lg aspect-4/5 bg-[#D9CBBE] border-4 border-[#BDB0A3]'
          }`}
        >
          {/* Surface Texture & Apple-style Centered Logo/Grip */}
          <div className="absolute inset-0 bg-radial from-white/10 to-transparent pointer-events-none rounded-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center pointer-events-none">
            <div className="w-2 h-2 rounded-full bg-white/20" />
          </div>

          {/* Interactive Floating Stickers on the surface */}
          <div className="relative w-full h-full flex flex-wrap items-center justify-around gap-6">
            {STICKERS.map((sticker) => {
              const isPeeled = peeledId === sticker.id;

              return (
                <motion.div
                  key={sticker.id}
                  onClick={() => setPeeledId(isPeeled ? null : sticker.id)}
                  whileHover={{ scale: 1.12, zIndex: 30 }}
                  animate={{
                    rotate: isPeeled ? sticker.rotation + 12 : sticker.rotation,
                    y: isPeeled ? -15 : 0
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative cursor-pointer group"
                >
                  {/* Sticker Base */}
                  <div
                    className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-1 bg-white shadow-xl overflow-hidden transition-all duration-300 ${
                      activeFinish === 'holographic'
                        ? 'border-2 border-indigo-200 shadow-indigo-500/20'
                        : 'border border-gray-100'
                    }`}
                  >
                    <img
                      src={sticker.image}
                      alt={sticker.name}
                      className="w-full h-full object-cover rounded-xl"
                    />

                    {/* Holographic Shimmer Effect Overlay */}
                    {activeFinish === 'holographic' && (
                      <div className="absolute inset-0 bg-linear-to-tr from-pink-500/20 via-cyan-400/25 to-yellow-300/20 mix-blend-color-dodge pointer-events-none group-hover:opacity-100 transition-opacity" />
                    )}

                    {/* Peel Corner Visual Simulation */}
                    <div
                      className={`absolute bottom-0 right-0 w-5 h-5 bg-linear-to-tl from-white via-[#EFEFEF] to-transparent shadow-xs transition-transform duration-300 ${
                        isPeeled ? 'scale-150 rotate-45' : 'scale-100'
                      }`}
                    />
                  </div>

                  {/* Peel Label Tooltip */}
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-black/75 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {isPeeled ? 'Peeling!' : 'Tap to peel'}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E7DFC6]">
        <div>
          <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
            Custom Sticker Sheets (Pack of 12 or 24)
          </h4>
          <p className="text-xs text-[#7A7268]">
            Die-cut around your photos with optional white borders. High-tack adhesive that leaves 0 residue.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/custom/stickers"
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1"
          >
            <span>Sticker Customizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: `Custom Stickers (${activeFinish} finish)`,
              category: 'Custom Stickers',
              finish: activeFinish,
              quantity: 24,
              estimatedPrice: 349,
              notes: 'Ordered from Sticker Playground'
            }}
            label="Order Stickers on WhatsApp (₹349)"
            size="md"
            variant="primary"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
