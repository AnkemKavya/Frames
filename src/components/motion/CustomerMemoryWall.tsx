import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';

export const CustomerMemoryWall: React.FC = () => {
  return (
    <div className="relative w-full max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Real Homes • Real Moments</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          The Living Memory Wall
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Over 14,000+ personal stories turned into tangible prints. Here is how our community decorates their lives with their favorite memories.
        </p>
      </div>

      {/* Wall Collage Grid */}
      <div className="relative rounded-3xl bg-[#ECE5D8] p-6 sm:p-12 border border-[#D8CEBF] shadow-inner overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#D0C4B0_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {REVIEWS.slice(0, 6).map((rev, idx) => {
            const rotations = [-2, 3, -1, 2, -3, 1];
            const rot = rotations[idx % rotations.length];

            return (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03, rotate: 0, zIndex: 10 }}
                transition={{ duration: 0.3 }}
                className="relative bg-[#FAF7F2] p-5 rounded-2xl shadow-xl border border-[#E7DFC6] group cursor-pointer"
                style={{
                  transform: `rotate(${rot}deg)`,
                }}
              >
                {/* Washi Tape Accent */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#E0D1B1]/80 rotate-1 shadow-xs border-y border-dashed border-[#C5B38E] backdrop-blur-xs" />

                {/* Customer Photo Thumbnail */}
                {rev.image && (
                  <div className="relative aspect-4/3 overflow-hidden rounded-xl mb-4 bg-gray-200">
                    <img
                      src={rev.image}
                      alt={rev.author}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                      {rev.productTitle}
                    </span>
                  </div>
                )}

                {/* Rating & Review */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-500 text-xs">
                      {'★'.repeat(rev.rating)}
                    </div>
                    <span className="text-[10px] text-[#8C827A] font-mono">
                      {rev.date}
                    </span>
                  </div>

                  <p className="font-serif italic text-sm text-[#1E1C1A] leading-relaxed">
                    "{rev.comment}"
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs text-[#7A7268] border-t border-[#EAE3D5]">
                    <span className="font-bold text-[#1E1C1A]">{rev.author}</span>
                    <span className="text-[11px] text-[#536B5C] font-semibold flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-current" /> Verified Print
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
