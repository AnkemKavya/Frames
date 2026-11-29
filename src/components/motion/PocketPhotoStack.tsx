import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Layers, CreditCard } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

interface PocketPhoto {
  id: string;
  name: string;
  image: string;
}

const POCKET_PHOTOS: PocketPhoto[] = [
  {
    id: 'pk-1',
    name: 'Best Friend Laughs',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pk-2',
    name: 'Weekend Getaway',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pk-3',
    name: 'Sunset Rooftop',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pk-4',
    name: 'Festival Nights',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pk-5',
    name: 'Quiet Coffee Morning',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=500&q=80'
  }
];

export const PocketPhotoStack: React.FC = () => {
  const [isScattered, setIsScattered] = useState(false);
  const [topIndex, setTopIndex] = useState(0);

  const flipCard = () => {
    setTopIndex((prev) => (prev + 1) % POCKET_PHOTOS.length);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Keep Your People in Your Wallet</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          Mini Pocket Photos
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Credit-card-sized prints (2.1 x 3.4 in) with velvet soft-touch lamination. Engineered to slip into transparent phone cases, cardholders, and passport wallets.
        </p>
      </div>

      {/* Mode Controls */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <button
          onClick={() => setIsScattered(false)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            !isScattered
              ? 'bg-[#1E1C1A] text-white shadow-xs'
              : 'bg-white text-[#6E665C] border border-[#E7DFC6] hover:bg-[#FAF7F2]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Flippable Stack</span>
        </button>
        <button
          onClick={() => setIsScattered(true)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            isScattered
              ? 'bg-[#1E1C1A] text-white shadow-xs'
              : 'bg-white text-[#6E665C] border border-[#E7DFC6] hover:bg-[#FAF7F2]'
          }`}
        >
          <span>Scatter on Table</span>
        </button>
      </div>

      {/* Pocket Photos Interactive Mat */}
      <div className="relative rounded-3xl bg-[#F0EAE1] p-8 sm:p-14 border border-[#E0D5C7] shadow-inner overflow-hidden min-h-[380px] flex items-center justify-center">
        {/* Subtle Wallet / Desk Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#D5C8B8_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        {isScattered ? (
          /* Scattered Layout */
          <div className="relative w-full max-w-2xl flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {POCKET_PHOTOS.map((photo, i) => {
              const rotation = (i - 2) * 8;
              return (
                <motion.div
                  key={photo.id}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1, rotate: rotation }}
                  whileHover={{ scale: 1.1, rotate: 0, zIndex: 20 }}
                  className="w-28 sm:w-36 aspect-2/3 bg-white p-2 rounded-xl shadow-lg border border-[#E7DFC6] cursor-pointer"
                >
                  <img
                    src={photo.image}
                    alt={photo.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Neat Flippable Deck */
          <div
            onClick={flipCard}
            className="relative w-44 sm:w-52 aspect-2/3 cursor-pointer group"
          >
            {POCKET_PHOTOS.map((photo, index) => {
              const depth = (index - topIndex + POCKET_PHOTOS.length) % POCKET_PHOTOS.length;
              const isTop = depth === 0;

              return (
                <motion.div
                  key={photo.id}
                  animate={{
                    scale: 1 - depth * 0.04,
                    y: depth * 8,
                    rotate: depth * 2.5,
                    zIndex: POCKET_PHOTOS.length - depth,
                    opacity: depth > 3 ? 0 : 1
                  }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="absolute inset-0 bg-white p-2.5 rounded-2xl shadow-xl border border-[#E7DFC6] overflow-hidden"
                  style={{
                    boxShadow: '0 15px 30px -5px rgba(0,0,0,0.18)'
                  }}
                >
                  <img
                    src={photo.image}
                    alt={photo.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  {isTop && (
                    <div className="absolute bottom-3 left-3 right-3 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] text-center font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      Tap to flip card
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E7DFC6]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E7DFC6] flex items-center justify-center text-[#C85A32]">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
              Pocket Photo Sets (Pack of 15 or 30)
            </h4>
            <p className="text-xs text-[#7A7268]">
              Velvet soft-touch coating that repels fingerprints, moisture, and scratches.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/custom/pocket-photos"
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1"
          >
            <span>Pocket Customizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: 'Mini Pocket Photos (Pack of 15)',
              category: 'Pocket Photos',
              quantity: 15,
              size: '2.1 x 3.4 in',
              estimatedPrice: 299,
              notes: 'Ordered from Mini Pocket Photos stack'
            }}
            label="Order 15 Pocket Prints (₹299)"
            size="md"
            variant="primary"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
