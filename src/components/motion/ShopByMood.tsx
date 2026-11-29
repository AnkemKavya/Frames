import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';

interface MoodCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  categoryLink: string;
  accentColor: string;
  badge: string;
}

const MOODS: MoodCard[] = [
  {
    id: 'wall',
    tag: 'FOR YOUR WALL',
    title: 'The Statement Gallery',
    subtitle: 'Large fine art split posters and handcrafted wooden frames that turn blank walls into personal museums.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    categoryLink: '/shop?category=posters',
    accentColor: '#C85A32',
    badge: 'Archival Matte'
  },
  {
    id: 'laptop',
    tag: 'FOR YOUR LAPTOP & TECH',
    title: 'Waterproof Vinyl Badges',
    subtitle: 'Holographic, die-cut kiss stickers that survive coffee spills, desk friction, and laptop sleeves.',
    image: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=900&q=80',
    categoryLink: '/shop?category=stickers',
    accentColor: '#D9822B',
    badge: 'UV Protected'
  },
  {
    id: 'room',
    tag: 'FOR YOUR BEDROOM & DESK',
    title: 'Nostalgic Film Strips',
    subtitle: 'Authentic 4-frame photobooth strips with vintage borders taped directly to your vanity mirror or monitor.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    categoryLink: '/shop?category=photobooth',
    accentColor: '#536B5C',
    badge: 'True Retro'
  },
  {
    id: 'pocket',
    tag: 'FOR YOUR WALLET & POCKET',
    title: 'Mini Wallet Keepsakes',
    subtitle: 'Credit-card-sized velvet touch prints designed to live in clear phone cases and leather wallets.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    categoryLink: '/shop?category=pocket-photos',
    accentColor: '#785964',
    badge: 'Velvet Soft-Touch'
  },
  {
    id: 'memories',
    tag: 'FOR YOUR MEMORIES',
    title: 'Darkroom Retro Prints',
    subtitle: 'Classic square Polaroid aesthetic with vintage date stamps and textured paper borders.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    categoryLink: '/shop?category=retro-prints',
    accentColor: '#8E5A44',
    badge: 'Vintage Feel'
  }
];

export const ShopByMood: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = direction === 'left' ? -380 : 380;
    scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header with Navigation Arrows */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 px-4 sm:px-0">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Curated Everyday Spaces</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
            Shop by Mood & Space
          </h2>
          <p className="text-sm sm:text-base text-[#6E665C] max-w-xl">
            Where do your memories belong today? Explore tailor-made formats for your desk, walls, pockets, and everyday essentials.
          </p>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="w-11 h-11 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#E7DFC6] flex items-center justify-center text-[#1E1C1A] shadow-xs active:scale-95 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="w-11 h-11 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#E7DFC6] flex items-center justify-center text-[#1E1C1A] shadow-xs active:scale-95 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto pb-6 pt-2 px-4 sm:px-2 scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {MOODS.map((mood, idx) => (
          <motion.div
            key={mood.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="w-[300px] sm:w-[360px] shrink-0 snap-start"
          >
            <Link
              to={mood.categoryLink}
              className="group relative block rounded-3xl overflow-hidden bg-white border border-[#E7DFC6] hover:border-[#D5CEBE] shadow-xs hover:shadow-float transition-all duration-300"
            >
              {/* Photo Area */}
              <div className="relative aspect-4/5 overflow-hidden bg-[#F6F2EA]">
                <img
                  src={mood.image}
                  alt={mood.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                {/* Mood Tag */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase bg-white/95 text-[#1E1C1A] backdrop-blur-md shadow-xs">
                    {mood.tag}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md">
                    {mood.badge}
                  </span>
                </div>

                {/* Bottom Content within Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white z-10 space-y-2">
                  <h3 className="font-serif text-2xl font-bold leading-tight group-hover:text-[#F8D279] transition-colors">
                    {mood.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                    {mood.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="p-4 bg-white flex items-center justify-between text-xs font-bold text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors border-t border-[#F3EDE2]">
                <span>Explore Formats</span>
                <span className="w-8 h-8 rounded-full bg-[#FAF7F2] group-hover:bg-[#C85A32] group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
