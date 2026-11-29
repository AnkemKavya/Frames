import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

interface PosterItem {
  id: string;
  title: string;
  artistNote: string;
  image: string;
  frameColor: string;
  size: string;
  price: number;
}

const POSTERS: PosterItem[] = [
  {
    id: 'post-1',
    title: 'Aura of the Coast',
    artistNote: 'Golden hour waves on 300gsm fine art rag',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    frameColor: 'border-[#1E1C1A]',
    size: 'A2 (42x59.4cm)',
    price: 999
  },
  {
    id: 'post-2',
    title: 'Dusk Roadtrip',
    artistNote: 'Vintage grain, muted retro palette',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    frameColor: 'border-[#5C4533]',
    size: 'A3 (29.7x42cm)',
    price: 699
  },
  {
    id: 'post-3',
    title: 'Tokyo Neon Glow',
    artistNote: 'High-contrast archival pigment ink',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    frameColor: 'border-[#1E1C1A]',
    size: 'A1 (59.4x84.1cm)',
    price: 1499
  },
  {
    id: 'post-4',
    title: 'Botanical Geometry',
    artistNote: 'Minimalist foliage, warm cream paper',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    frameColor: 'border-[#CBBDA9]',
    size: 'A3 (29.7x42cm)',
    price: 699
  },
  {
    id: 'post-5',
    title: 'Golden Studio Portrait',
    artistNote: 'Smooth tone gradations, velvet finish',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    frameColor: 'border-[#1E1C1A]',
    size: 'A2 (42x59.4cm)',
    price: 999
  }
];

export const PosterWall: React.FC = () => {
  const [activePoster, setActivePoster] = useState<PosterItem>(POSTERS[0]);

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Interactive Gallery Wall</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          The Poster Wall
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Handcrafted solid wood frames, glare-free optical acrylic, and 300 GSM archival gallery paper. Hover any frame to lift it forward in 3D.
        </p>
      </div>

      {/* Gallery Wall Room Simulation */}
      <div className="relative rounded-3xl bg-[#ECE5D8] p-6 sm:p-12 border border-[#D5CBBA] shadow-inner overflow-hidden">
        {/* Wall molding / subtle floor line */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-linear-to-b from-black/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-linear-to-t from-[#DDD4C3] to-transparent pointer-events-none" />

        {/* Asymmetrical Gallery Frame Arrangement */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-6 items-center">
          {/* Main Large Center Frame */}
          <motion.div
            className="col-span-2 md:col-span-6 row-span-2 relative group cursor-pointer"
            whileHover={{ scale: 1.02, y: -6, zIndex: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePoster(POSTERS[0])}
          >
            <div className="relative bg-white p-3 sm:p-4 rounded-xl shadow-2xl border-8 sm:border-12 border-[#1E1C1A]">
              <div className="relative aspect-3/4 overflow-hidden rounded-xs bg-[#FAF7F2]">
                <img
                  src={POSTERS[0].image}
                  alt={POSTERS[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
              </div>
              <div className="pt-3 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-serif font-bold text-[#1E1C1A]">{POSTERS[0].title}</h4>
                  <p className="text-[11px] text-[#8C827A]">{POSTERS[0].size}</p>
                </div>
                <span className="font-extrabold text-[#1E1C1A]">₹{POSTERS[0].price}</span>
              </div>
            </div>
          </motion.div>

          {/* Top Right Frame */}
          <motion.div
            className="col-span-1 md:col-span-3 relative group cursor-pointer"
            whileHover={{ scale: 1.04, y: -6, zIndex: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePoster(POSTERS[1])}
          >
            <div className="relative bg-white p-2.5 rounded-lg shadow-xl border-6 border-[#5C4533]">
              <div className="relative aspect-4/5 overflow-hidden rounded-xs bg-[#FAF7F2]">
                <img
                  src={POSTERS[1].image}
                  alt={POSTERS[1].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 text-[11px]">
                <h4 className="font-serif font-bold text-[#1E1C1A] truncate">{POSTERS[1].title}</h4>
                <p className="text-[10px] text-[#8C827A]">₹{POSTERS[1].price}</p>
              </div>
            </div>
          </motion.div>

          {/* Top Far-Right Frame */}
          <motion.div
            className="col-span-1 md:col-span-3 relative group cursor-pointer"
            whileHover={{ scale: 1.04, y: -6, zIndex: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePoster(POSTERS[2])}
          >
            <div className="relative bg-white p-2.5 rounded-lg shadow-xl border-6 border-[#1E1C1A]">
              <div className="relative aspect-4/5 overflow-hidden rounded-xs bg-[#FAF7F2]">
                <img
                  src={POSTERS[2].image}
                  alt={POSTERS[2].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 text-[11px]">
                <h4 className="font-serif font-bold text-[#1E1C1A] truncate">{POSTERS[2].title}</h4>
                <p className="text-[10px] text-[#8C827A]">₹{POSTERS[2].price}</p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Right Frame 1 */}
          <motion.div
            className="col-span-1 md:col-span-3 relative group cursor-pointer"
            whileHover={{ scale: 1.04, y: -6, zIndex: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePoster(POSTERS[3])}
          >
            <div className="relative bg-white p-2.5 rounded-lg shadow-xl border-6 border-[#CBBDA9]">
              <div className="relative aspect-4/5 overflow-hidden rounded-xs bg-[#FAF7F2]">
                <img
                  src={POSTERS[3].image}
                  alt={POSTERS[3].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 text-[11px]">
                <h4 className="font-serif font-bold text-[#1E1C1A] truncate">{POSTERS[3].title}</h4>
                <p className="text-[10px] text-[#8C827A]">₹{POSTERS[3].price}</p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Right Frame 2 */}
          <motion.div
            className="col-span-1 md:col-span-3 relative group cursor-pointer"
            whileHover={{ scale: 1.04, y: -6, zIndex: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePoster(POSTERS[4])}
          >
            <div className="relative bg-white p-2.5 rounded-lg shadow-xl border-6 border-[#1E1C1A]">
              <div className="relative aspect-4/5 overflow-hidden rounded-xs bg-[#FAF7F2]">
                <img
                  src={POSTERS[4].image}
                  alt={POSTERS[4].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 text-[11px]">
                <h4 className="font-serif font-bold text-[#1E1C1A] truncate">{POSTERS[4].title}</h4>
                <p className="text-[10px] text-[#8C827A]">₹{POSTERS[4].price}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Selected Poster Details & WhatsApp Order Bar */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E7DFC6]">
        <div className="flex items-center gap-3">
          <img
            src={activePoster.image}
            alt={activePoster.title}
            className="w-12 h-14 rounded-lg object-cover border border-[#E7DFC6]"
          />
          <div>
            <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
              {activePoster.title}
            </h4>
            <p className="text-xs text-[#7A7268]">
              {activePoster.size} • {activePoster.artistNote}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/shop?category=posters"
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1"
          >
            <span>All Posters</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: `Custom Poster: ${activePoster.title}`,
              category: 'Custom Posters',
              size: activePoster.size,
              estimatedPrice: activePoster.price,
              notes: 'Ordered from Poster Wall gallery'
            }}
            label={`Order ${activePoster.title} (₹${activePoster.price})`}
            size="md"
            variant="primary"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
