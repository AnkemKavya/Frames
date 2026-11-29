import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

export const MobileFrameWall: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [frameFinish, setFrameFinish] = useState<'oak' | 'walnut' | 'black' | 'white'>('oak');
  const [focusedFrameId, setFocusedFrameId] = useState<string>('hero');
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 20,
    restDelta: 0.001
  });

  // Wall assembly progression: 1 frame -> 2 -> 4 -> full asymmetrical gallery wall -> approach center frame
  const f2X = useTransform(smoothProgress, [0.1, 0.4, 0.72, 1], [-180, -98, -108, -135]);
  const f2Y = useTransform(smoothProgress, [0.1, 0.4, 0.72, 1], [0, -35, -40, -52]);
  const f2Opacity = useTransform(smoothProgress, [0.1, 0.3, 0.8, 1], [0, 1, 0.92, 0.65]);

  const f3X = useTransform(smoothProgress, [0.18, 0.48, 0.72, 1], [180, 98, 108, 135]);
  const f3Y = useTransform(smoothProgress, [0.18, 0.48, 0.72, 1], [-115, -44, -48, -60]);
  const f3Opacity = useTransform(smoothProgress, [0.18, 0.38, 0.8, 1], [0, 1, 0.92, 0.65]);

  const f4X = useTransform(smoothProgress, [0.3, 0.6, 0.78, 1], [-155, -88, -96, -120]);
  const f4Y = useTransform(smoothProgress, [0.3, 0.6, 0.78, 1], [135, 68, 72, 85]);
  const f4Opacity = useTransform(smoothProgress, [0.3, 0.5, 0.8, 1], [0, 1, 0.92, 0.65]);

  const f5X = useTransform(smoothProgress, [0.35, 0.65, 0.82, 1], [155, 88, 96, 120]);
  const f5Y = useTransform(smoothProgress, [0.35, 0.65, 0.82, 1], [135, 62, 66, 78]);
  const f5Opacity = useTransform(smoothProgress, [0.35, 0.55, 0.8, 1], [0, 1, 0.92, 0.65]);

  // Center Hero Frame approaches viewer in 3D space
  const heroScale = useTransform(smoothProgress, [0, 0.48, 0.78, 1], [0.85, 0.98, 1.18, 1.28]);
  const heroY = useTransform(smoothProgress, [0, 0.48, 0.78, 1], [0, 0, -10, -18]);

  const finishStyles = {
    oak: { border: 'border-[#C5A880]', label: 'Scandinavian Oak', price: 699 },
    walnut: { border: 'border-[#4A3525]', label: 'Smoked Walnut', price: 749 },
    black: { border: 'border-[#1E1C1A]', label: 'Gallery Charcoal', price: 649 },
    white: { border: 'border-[#FAF7F2]', label: 'Studio White', price: 649 }
  }[frameFinish];

  const handleQuickAddFrame = () => {
    addItem({
      productId: 'custom-photo-frame-solid',
      productName: `Handcrafted ${finishStyles.label} Frame`,
      category: 'Frames',
      thumbnail: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
      size: 'Wall A4 (8.3 × 11.7 in)',
      frame: `${finishStyles.label} (With Archival Bevel Mat)`,
      unitPrice: finishStyles.price,
      quantity: 1,
      customizerRoute: '/custom/frames'
    });
    showToast(`Added ${finishStyles.label} Frame to Order Bag`, 'success');
    openBag();
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[220vh] w-full bg-[#EAE3D5] text-[#1E1C1A]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-5 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Header */}
        <div className="relative z-10 text-center max-w-lg mx-auto space-y-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DED5C5] text-[#5C4533] text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3 h-3 text-[#C85A32]" />
            <span>Single, Collage & Wall Display Sets • From ₹649</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E1C1A] tracking-tight">
            The Living Memory Wall
          </h2>

          {/* Finish Switcher */}
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {(['oak', 'walnut', 'black', 'white'] as const).map((finish) => (
              <button
                key={finish}
                onClick={() => setFrameFinish(finish)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold capitalize transition-all cursor-pointer ${
                  frameFinish === finish
                    ? 'bg-[#1E1C1A] text-white shadow-xs'
                    : 'bg-white/75 text-gray-700 hover:bg-white'
                }`}
              >
                {finish}
              </button>
            ))}
          </div>
        </div>

        {/* Center Perspective Wall */}
        <div className="relative flex-1 w-full flex items-center justify-center my-auto py-2 perspective-1200">
          <div className="relative w-72 sm:w-96 lg:w-[460px] aspect-square flex items-center justify-center">
            
            {/* Frame 2 (Left Blonde Oak) */}
            <motion.div
              onClick={() => setFocusedFrameId('f2')}
              whileTap={{ scale: 1.08 }}
              animate={focusedFrameId === 'f2' ? { scale: 1.15, zIndex: 40 } : {}}
              style={shouldReduceMotion ? {} : { x: f2X, y: f2Y, opacity: f2Opacity }}
              className="absolute w-28 sm:w-36 lg:w-40 aspect-3/4 p-1.5 bg-white rounded-md shadow-xl border-4 border-[#C5A880] z-10 cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=350&q=80" alt="Memory Frame 2" className="w-full h-full object-cover rounded-xs" />
            </motion.div>

            {/* Frame 3 (Top Right Walnut) */}
            <motion.div
              onClick={() => setFocusedFrameId('f3')}
              whileTap={{ scale: 1.08 }}
              animate={focusedFrameId === 'f3' ? { scale: 1.15, zIndex: 40 } : {}}
              style={shouldReduceMotion ? {} : { x: f3X, y: f3Y, opacity: f3Opacity }}
              className="absolute w-24 sm:w-30 lg:w-34 aspect-square p-1.5 bg-white rounded-md shadow-xl border-4 border-[#4A3525] z-10 cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=350&q=80" alt="Memory Frame 3" className="w-full h-full object-cover rounded-xs" />
            </motion.div>

            {/* Frame 4 (Bottom Left Charcoal) */}
            <motion.div
              onClick={() => setFocusedFrameId('f4')}
              whileTap={{ scale: 1.08 }}
              animate={focusedFrameId === 'f4' ? { scale: 1.15, zIndex: 40 } : {}}
              style={shouldReduceMotion ? {} : { x: f4X, y: f4Y, opacity: f4Opacity }}
              className="absolute w-24 sm:w-28 lg:w-32 aspect-square p-1 bg-white rounded-md shadow-xl border-4 border-[#1E1C1A] z-10 cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=350&q=80" alt="Memory Frame 4" className="w-full h-full object-cover rounded-xs" />
            </motion.div>

            {/* Frame 5 (Bottom Right White Mat) */}
            <motion.div
              onClick={() => setFocusedFrameId('f5')}
              whileTap={{ scale: 1.08 }}
              animate={focusedFrameId === 'f5' ? { scale: 1.15, zIndex: 40 } : {}}
              style={shouldReduceMotion ? {} : { x: f5X, y: f5Y, opacity: f5Opacity }}
              className="absolute w-26 sm:w-32 lg:w-36 aspect-3/4 p-2 bg-[#FAF7F2] rounded-md shadow-xl border-4 border-white z-10 cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=350&q=80" alt="Memory Frame 5" className="w-full h-full object-cover rounded-xs" />
            </motion.div>

            {/* Hero Solid Wood Frame */}
            <motion.div
              onClick={() => setFocusedFrameId('hero')}
              style={
                shouldReduceMotion
                  ? { boxShadow: '0 30px 60px -15px rgba(0,0,0,0.45)' }
                  : {
                      scale: heroScale,
                      y: heroY,
                      boxShadow: '0 30px 60px -15px rgba(0,0,0,0.45), 0 0 15px rgba(0,0,0,0.1)'
                    }
              }
              className={`relative w-44 sm:w-56 lg:w-64 aspect-3/4 p-2.5 sm:p-3.5 bg-white rounded-lg border-6 sm:border-8 ${finishStyles.border} transition-colors duration-300 z-30 cursor-pointer`}
            >
              <div className="relative w-full h-full overflow-hidden rounded-xs bg-[#1A1816] shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80"
                  alt="Hero Frame"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/18 to-transparent pointer-events-none" />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-white text-[8px] font-mono">
                  {finishStyles.label}
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2 shrink-0">
          <Link
            to="/custom/frames"
            className="px-6 py-3 rounded-full bg-[#1E1C1A] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <span>Design Frame Wall</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleQuickAddFrame}
            className="px-5 py-3 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1E1C1A] text-xs sm:text-sm font-bold border border-[#D8CEBF] shadow-xs active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Add Frame ₹{finishStyles.price}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
