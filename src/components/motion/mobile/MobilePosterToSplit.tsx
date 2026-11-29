import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

const PRESET_SCENES = [
  {
    name: 'Alpine Peaks',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Roadtrip Horizon',
    url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Golden Coast',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
  }
];

export const MobilePosterToSplit: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [presetIdx, setPresetIdx] = useState(0);
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001
  });

  // 4-panel separation choreography: ONE -> TWO -> THREE -> FOUR -> ALIGNED GALLERY
  const p1X = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, -18, -54, -36, -30]);
  const p1Y = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, -8, -16, -2, 0]);
  const p1Rotate = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, -3, -6, -1, 0]);

  const p2X = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, -6, -18, -12, -10]);
  const p2Y = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, 5, 12, 2, 0]);
  const p2Rotate = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, 1.5, -2, 0, 0]);

  const p3X = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, 6, 18, 12, 10]);
  const p3Y = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, -5, -10, -2, 0]);
  const p3Rotate = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, -1.5, 2, 0, 0]);

  const p4X = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, 18, 54, 36, 30]);
  const p4Y = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, 8, 16, 2, 0]);
  const p4Rotate = useTransform(smoothProgress, [0, 0.25, 0.62, 0.88, 1], [0, 3, 6, 1, 0]);

  // Dynamic visual status labels synced to transformation phases
  const stageOpacity1 = useTransform(smoothProgress, [0, 0.18, 0.28], [1, 1, 0]);
  const stageOpacity2 = useTransform(smoothProgress, [0.22, 0.35, 0.48], [0, 1, 0]);
  const stageOpacity3 = useTransform(smoothProgress, [0.45, 0.6, 0.78], [0, 1, 0]);
  const stageOpacity4 = useTransform(smoothProgress, [0.75, 0.9, 1], [0, 1, 1]);

  const currentPhoto = PRESET_SCENES[presetIdx];

  const handleQuickAddSplit = () => {
    addItem({
      productId: 'split-poster-triptych',
      productName: `Multi-Panel Split Poster (${currentPhoto.name})`,
      category: 'Split Posters',
      thumbnail: currentPhoto.url,
      splitPanels: 4,
      size: '4 Panels (A4 each)',
      frame: 'Matching Matte Black Set',
      unitPrice: 2199,
      quantity: 1,
      customizerRoute: '/custom/split-poster'
    });
    showToast('Added 4-Panel Split Poster to your Order Bag', 'success');
    openBag();
  };

  const panelConfigs = [
    { x: p1X, y: p1Y, rotate: p1Rotate, leftClass: 'left-0', bgLeft: '0%' },
    { x: p2X, y: p2Y, rotate: p2Rotate, leftClass: 'left-[25%]', bgLeft: '-100%' },
    { x: p3X, y: p3Y, rotate: p3Rotate, leftClass: 'left-[50%]', bgLeft: '-200%' },
    { x: p4X, y: p4Y, rotate: p4Rotate, leftClass: 'left-[75%]', bgLeft: '-300%' }
  ];

  return (
    <div
      ref={containerRef}
      className="relative min-h-[210vh] w-full bg-[#F3ECE1] text-[#1E1C1A]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-5 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Header */}
        <div className="relative z-10 text-center max-w-lg mx-auto space-y-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5DCB8] text-[#5C4533] text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3 h-3 text-[#C85A32]" />
            <span>Split Poster Architecture • From ₹899</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E1C1A] tracking-tight">
            One Photo → Four Wall Panels
          </h2>

          {/* Live Stage Indicator */}
          <div className="relative h-5 flex items-center justify-center">
            <motion.span style={{ opacity: stageOpacity1 }} className="absolute text-xs font-mono font-bold text-[#C85A32] uppercase tracking-wider">
              1 Complete Memory
            </motion.span>
            <motion.span style={{ opacity: stageOpacity2 }} className="absolute text-xs font-mono font-bold text-[#C85A32] uppercase tracking-wider">
              Dividing → 2 → 3 Panels
            </motion.span>
            <motion.span style={{ opacity: stageOpacity3 }} className="absolute text-xs font-mono font-bold text-[#C85A32] uppercase tracking-wider">
              Separating Across 4 Framed Pieces!
            </motion.span>
            <motion.span style={{ opacity: stageOpacity4 }} className="absolute text-xs font-mono font-bold text-[#536B5C] uppercase tracking-wider">
              ✓ Aligned Multi-Panel Wall Statement
            </motion.span>
          </div>

          {/* Touch Scene Switcher */}
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {PRESET_SCENES.map((sc, i) => (
              <button
                key={sc.name}
                onClick={() => setPresetIdx(i)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                  presetIdx === i
                    ? 'bg-[#1E1C1A] text-white shadow-xs'
                    : 'bg-white/80 text-[#6E665C] hover:bg-white'
                }`}
              >
                {sc.name}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Physically Separating Panels Stage */}
        <div className="relative flex-1 w-full flex items-center justify-center my-auto py-2">
          <div className="relative w-72 sm:w-96 lg:w-[620px] aspect-4/3 flex items-center justify-center">
            {panelConfigs.map((cfg, idx) => (
              <motion.div
                key={idx}
                whileTap={{ scale: 0.96, y: -6 }}
                style={
                  shouldReduceMotion
                    ? { boxShadow: '0 20px 30px -10px rgba(0,0,0,0.35)' }
                    : {
                        x: cfg.x,
                        y: cfg.y,
                        rotateZ: cfg.rotate,
                        boxShadow: '0 22px 35px -10px rgba(0,0,0,0.38)'
                      }
                }
                className={`absolute ${cfg.leftClass} top-0 bottom-0 w-[24%] bg-white p-1 sm:p-1.5 rounded-md border-2 sm:border-4 border-[#1E1C1A] overflow-hidden cursor-pointer`}
              >
                <div className="relative w-full h-full overflow-hidden rounded-xs bg-[#1A1816]">
                  <img
                    src={currentPhoto.url}
                    alt={`${currentPhoto.name} Panel ${idx + 1}`}
                    className="absolute h-full max-w-none object-cover"
                    style={{ width: '400%', left: cfg.bgLeft, top: 0 }}
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                  <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-mono">
                    0{idx + 1}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clear Interactive CTAs */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2 shrink-0">
          <Link
            to="/custom/split-poster"
            className="px-6 py-3 rounded-full bg-[#1E1C1A] hover:bg-[#33302C] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center justify-center gap-1.5"
          >
            <span>Create Your Split Poster</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleQuickAddSplit}
            className="px-5 py-3 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1E1C1A] text-xs sm:text-sm font-bold border border-[#D8CEBF] shadow-xs active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Add 4-Panel Set ₹2,199</span>
          </button>
        </div>

      </div>
    </div>
  );
};
