import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { WhatsAppOrderButton } from '../WhatsAppOrderButton';

export const SplitPosterAnimation: React.FC = () => {
  const [panelCount, setPanelCount] = useState<2 | 3 | 4>(3);
  const [activePhoto, setActivePhoto] = useState<string>(
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80'
  );

  const samplePhotos = [
    {
      id: 'coastal',
      name: 'Coastal Sunset',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    },
    {
      id: 'mountains',
      name: 'Alpine Memories',
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    },
    {
      id: 'portrait',
      name: 'Golden Hour Smile',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=80',
    },
  ];

  return (
    <div className="relative w-full max-w-6xl mx-auto py-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Multi-Panel Gallery Experience</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
          One Memory. More Ways to See It.
        </h2>
        <p className="text-sm sm:text-base text-[#6E665C]">
          Turn a single high-resolution photograph into an expansive multi-piece statement wall installation. Seamless continuity across hand-framed archival panels.
        </p>
      </div>

      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E7DFC6] shadow-xs mb-8">
        {/* Panel Count Switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8C827A] mr-2">
            Panels:
          </span>
          {([2, 3, 4] as const).map((count) => (
            <button
              key={count}
              onClick={() => setPanelCount(count)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                panelCount === count
                  ? 'bg-[#1E1C1A] text-white shadow-sm scale-105'
                  : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
              }`}
            >
              {count} Panels
            </button>
          ))}
        </div>

        {/* Sample Photo Switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8C827A] mr-2">
            Photo:
          </span>
          {samplePhotos.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePhoto(p.url)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                activePhoto === p.url
                  ? 'bg-[#C85A32] text-white'
                  : 'bg-[#FAF7F2] text-[#6E665C] hover:bg-[#EAE2D2]'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Wall Preview Environment */}
      <div className="relative rounded-3xl bg-linear-to-b from-[#ECE5D8] to-[#DDD4C3] p-6 sm:p-12 shadow-inner border border-[#D5CBBA] overflow-hidden min-h-[380px] sm:min-h-[460px] flex items-center justify-center">
        {/* Wall Texture / Ambient Lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.7),transparent_70%)] pointer-events-none" />

        {/* Simulated wall spotlight beam */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-linear-to-b from-white/30 to-transparent blur-2xl pointer-events-none" />

        {/* Multi-Panel Frame Arrangement */}
        <div className="relative z-10 w-full max-w-4xl flex items-center justify-center gap-3 sm:gap-6">
          {Array.from({ length: panelCount }).map((_, index) => {
            const widthPercent = 100 / panelCount;
            const leftOffset = index * widthPercent;

            return (
              <motion.div
                key={`${panelCount}-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative flex-1 aspect-2/3 sm:aspect-3/4 bg-white p-2 sm:p-3 rounded-xl shadow-2xl border-4 sm:border-8 border-[#1E1C1A] overflow-hidden group cursor-pointer transition-shadow"
                style={{
                  boxShadow: '0 20px 35px -10px rgba(0, 0, 0, 0.35), 0 10px 15px -5px rgba(0, 0, 0, 0.2)'
                }}
              >
                {/* Frame Inner Mat Board Border */}
                <div className="relative w-full h-full overflow-hidden rounded-sm bg-[#FAF7F2]">
                  {/* Sliced Image Panel Viewport */}
                  <div
                    className="absolute h-full"
                    style={{
                      width: `${panelCount * 100}%`,
                      left: `-${leftOffset * panelCount}%`,
                      top: 0,
                    }}
                  >
                    <img
                      src={activePhoto}
                      alt={`Split Panel ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                    />
                  </div>

                  {/* Glass Reflection Simulation */}
                  <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />

                  {/* Panel Indicator Badge on Hover */}
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Panel {index + 1} of {panelCount}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Feature Footnote & Actions */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-3xl bg-white border border-[#E7DFC6]">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-serif font-bold text-lg text-[#1E1C1A]">
            Want this custom split poster on your wall?
          </h4>
          <p className="text-xs text-[#7A7268]">
            Archival museum paper, matte anti-glare finish, precision alignment hanging guides included.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/custom/split-poster"
            className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6] transition-all flex items-center justify-center gap-1.5"
          >
            <span>Full Customizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <WhatsAppOrderButton
            details={{
              productName: `Custom Split Poster (${panelCount} Panels)`,
              category: 'Split Posters',
              size: `${panelCount}x A3 Panels`,
              frame: 'Matte Black',
              estimatedPrice: panelCount === 2 ? 1499 : panelCount === 3 ? 1999 : 2499,
              notes: 'Ordered from interactive Split Poster showcase'
            }}
            label={`Order ${panelCount}-Panel via WhatsApp`}
            size="md"
            variant="glow"
            className="flex-1 sm:flex-initial"
          />
        </div>
      </div>
    </div>
  );
};
