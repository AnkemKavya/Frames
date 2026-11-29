import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';

export const CollectionsPage: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> Editorial Curations
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A]">
          Memory Collections
        </h1>
        <p className="text-sm sm:text-base text-[#7A7268]">
          Curated print formats themed for your relationships, milestone journeys, and interior spaces.
        </p>
      </div>

      {/* Editorial Collection Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COLLECTIONS.map((col) => (
          <Link
            key={col.id}
            to={`/shop?collection=${col.id}`}
            className="group relative rounded-3xl overflow-hidden bg-white border border-[#E7DFC6] hover:border-[#D5CEBE] transition-all duration-300 hover:shadow-float flex flex-col justify-between"
          >
            {/* Image frame */}
            <div className="relative aspect-4/3 overflow-hidden bg-[#F3EDE2]">
              <img
                src={col.coverImage}
                alt={col.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              {/* Tagline */}
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#1E1C1A] backdrop-blur-md shadow-xs">
                {col.tagline}
              </span>

              <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white text-[#1E1C1A] flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Details */}
            <div className="p-6 flex-1 flex flex-col justify-between bg-white">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors">
                  {col.title}
                </h3>
                <p className="text-xs text-[#7A7268] mt-2 leading-relaxed">
                  {col.description}
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-[#F1ECE1] flex items-center justify-between text-xs font-semibold text-[#C85A32]">
                <span>Browse {col.title} Prints</span>
                <span>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};
