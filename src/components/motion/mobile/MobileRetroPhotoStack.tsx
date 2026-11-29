import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

const RETRO_CARDS = [
  {
    id: 'rp1',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80',
    caption: 'ocean morning',
    date: "'24 06 12"
  },
  {
    id: 'rp2',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80',
    caption: 'sunday laughs',
    date: "'24 07 20"
  },
  {
    id: 'rp3',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80',
    caption: 'golden glow',
    date: "'25 01 15"
  },
  {
    id: 'rp4',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80',
    caption: 'mountain high',
    date: "'25 09 03"
  }
];

export const MobileRetroPhotoStack: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(3);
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

  // 1: Enters bottom-left
  const p1X = useTransform(smoothProgress, [0, 0.25, 0.72, 1], [-140, -10, -4, -35]);
  const p1Y = useTransform(smoothProgress, [0, 0.25, 0.72, 1], [120, 8, 2, -20]);
  const p1Rotate = useTransform(smoothProgress, [0, 0.25, 0.72, 1], [-18, -6, -3, -8]);

  // 2: Slides in behind from top-right
  const p2X = useTransform(smoothProgress, [0.12, 0.42, 0.72, 1], [140, 12, 4, 30]);
  const p2Y = useTransform(smoothProgress, [0.12, 0.42, 0.72, 1], [-90, -10, 0, -25]);
  const p2Rotate = useTransform(smoothProgress, [0.12, 0.42, 0.72, 1], [22, 8, 4, 10]);

  // 3: Slides over top from left
  const p3X = useTransform(smoothProgress, [0.28, 0.58, 0.75, 1], [-110, -8, 0, -20]);
  const p3Y = useTransform(smoothProgress, [0.28, 0.58, 0.75, 1], [-55, -4, 0, -15]);
  const p3Rotate = useTransform(smoothProgress, [0.28, 0.58, 0.75, 1], [-12, -3, -1, -4]);

  // 4: Joins stack -> Stack rotates -> Top print lifts forward toward user -> transitions away
  const p4X = useTransform(smoothProgress, [0.42, 0.68, 0.85, 1], [110, 0, 0, 0]);
  const p4Y = useTransform(smoothProgress, [0.42, 0.68, 0.85, 1], [90, 0, -24, -40]);
  const p4Rotate = useTransform(smoothProgress, [0.42, 0.68, 0.85, 1], [16, 2, 4, 0]);
  const p4Scale = useTransform(smoothProgress, [0.42, 0.68, 0.85, 1], [0.94, 1, 1.18, 1.12]);

  const handleCycleCard = () => {
    setActiveIndex((prev) => (prev + 1) % RETRO_CARDS.length);
  };

  const handleQuickAddRetro = () => {
    addItem({
      productId: 'retro-photo-set',
      productName: 'Retro Prints Box (Set of 20)',
      category: 'Retro Prints',
      thumbnail: RETRO_CARDS[activeIndex].img,
      size: 'Pack of 20 Prints (Most Popular)',
      frame: 'Classic Polaroid White',
      paperFinish: 'Warm Analog Film Tone',
      caption: RETRO_CARDS[activeIndex].caption,
      dateStamp: RETRO_CARDS[activeIndex].date,
      unitPrice: 349,
      quantity: 1,
      customizerRoute: '/custom/retro-prints'
    });
    showToast('Added Retro Prints Set to Order Bag', 'success');
    openBag();
  };

  const orderedCards = RETRO_CARDS.map((_, i) => RETRO_CARDS[(activeIndex + 1 + i) % RETRO_CARDS.length]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[215vh] w-full bg-[#1F1C19] text-[#FAF7F2]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-5 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Safelight Ambient Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] md:w-[560px] h-[380px] md:h-[560px] rounded-full bg-[radial-gradient(circle,rgba(217,130,43,0.18)_0%,transparent_70%)] pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 text-center max-w-lg mx-auto space-y-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-[11px] font-bold tracking-wide border border-white/10">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>350 GSM Analog Polaroid Prints • From ₹349</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Physical Prints on the Desk
          </h2>

          <p className="text-xs sm:text-sm text-[#A89F91] max-w-sm mx-auto leading-relaxed">
            Printed with warm vintage curves, custom handwritten captions, and date stamps. Tap or swipe the top print to flip the stack.
          </p>
        </div>

        {/* Darkroom Desk Stack Stage */}
        <div className="relative flex-1 w-full flex items-center justify-center my-auto py-4">
          <div className="relative w-54 sm:w-64 lg:w-72 aspect-square flex items-center justify-center">
            
            {/* Layer 1 */}
            <motion.div
              style={shouldReduceMotion ? {} : { x: p1X, y: p1Y, rotateZ: p1Rotate }}
              className="absolute w-50 sm:w-60 lg:w-68 bg-[#FAF7F2] p-2.5 pb-6 rounded-lg shadow-xl border border-[#E7DFC6] z-10"
            >
              <div className="aspect-square overflow-hidden rounded-xs bg-black">
                <img src={orderedCards[0].img} alt={orderedCards[0].caption} className="w-full h-full object-cover" />
              </div>
              <div className="pt-2 flex justify-between items-center text-[9px] font-mono text-[#2E2822]">
                <span className="font-hand text-sm">{orderedCards[0].caption}</span>
                <span className="text-[#C85A32] font-bold">{orderedCards[0].date}</span>
              </div>
            </motion.div>

            {/* Layer 2 */}
            <motion.div
              style={shouldReduceMotion ? {} : { x: p2X, y: p2Y, rotateZ: p2Rotate }}
              className="absolute w-50 sm:w-60 lg:w-68 bg-[#FAF7F2] p-2.5 pb-6 rounded-lg shadow-xl border border-[#E7DFC6] z-15"
            >
              <div className="aspect-square overflow-hidden rounded-xs bg-black">
                <img src={orderedCards[1].img} alt={orderedCards[1].caption} className="w-full h-full object-cover" />
              </div>
              <div className="pt-2 flex justify-between items-center text-[9px] font-mono text-[#2E2822]">
                <span className="font-hand text-sm">{orderedCards[1].caption}</span>
                <span className="text-[#C85A32] font-bold">{orderedCards[1].date}</span>
              </div>
            </motion.div>

            {/* Layer 3 */}
            <motion.div
              style={shouldReduceMotion ? {} : { x: p3X, y: p3Y, rotateZ: p3Rotate }}
              className="absolute w-50 sm:w-60 lg:w-68 bg-[#FAF7F2] p-2.5 pb-6 rounded-lg shadow-xl border border-[#E7DFC6] z-20"
            >
              <div className="aspect-square overflow-hidden rounded-xs bg-black">
                <img src={orderedCards[2].img} alt={orderedCards[2].caption} className="w-full h-full object-cover" />
              </div>
              <div className="pt-2 flex justify-between items-center text-[9px] font-mono text-[#2E2822]">
                <span className="font-hand text-sm">{orderedCards[2].caption}</span>
                <span className="text-[#C85A32] font-bold">{orderedCards[2].date}</span>
              </div>
            </motion.div>

            {/* Top Hero Card: Interactive Swipe/Tap + Scroll Lift */}
            <motion.div
              key={orderedCards[3].id}
              onClick={handleCycleCard}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 45) handleCycleCard();
              }}
              whileTap={{ scale: 0.96 }}
              style={
                shouldReduceMotion
                  ? { boxShadow: '0 25px 45px -10px rgba(0,0,0,0.85)' }
                  : {
                      x: p4X,
                      y: p4Y,
                      rotateZ: p4Rotate,
                      scale: p4Scale,
                      boxShadow: '0 25px 45px -10px rgba(0,0,0,0.85), 0 0 15px rgba(217,130,43,0.22)'
                    }
              }
              className="relative w-50 sm:w-60 lg:w-68 bg-[#FAF7F2] p-2.5 pb-7 rounded-lg border border-[#E7DFC6] z-30 cursor-grab active:cursor-grabbing select-none"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 washi-tape rotate-1 pointer-events-none" />

              <div className="aspect-square overflow-hidden rounded-xs bg-black">
                <img src={orderedCards[3].img} alt={orderedCards[3].caption} className="w-full h-full object-cover pointer-events-none" />
              </div>
              <div className="pt-2.5 flex justify-between items-center text-[10px] font-mono text-[#2E2822]">
                <span className="font-hand text-base font-bold">{orderedCards[3].caption}</span>
                <span className="text-[#C85A32] font-extrabold">{orderedCards[3].date}</span>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2 shrink-0">
          <button
            onClick={handleCycleCard}
            className="px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Flip Stack</span>
          </button>

          <Link
            to="/custom/retro-prints"
            className="px-6 py-3 rounded-full bg-white text-[#1E1C1A] text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <span>Customize Retro Box</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleQuickAddRetro}
            className="px-5 py-3 rounded-full bg-[#D9822B] hover:bg-[#c47322] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add Box ₹349</span>
          </button>
        </div>

      </div>
    </div>
  );
};
