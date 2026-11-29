import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Smartphone, Laptop, BookOpen, Frame, ShoppingBag } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

type SurfaceMode = 'sheet' | 'phone' | 'laptop' | 'notebook' | 'wall';

export const MobileFloatingStickers: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [surface, setSurface] = useState<SurfaceMode>('sheet');
  const [peeledId, setPeeledId] = useState<string | null>(null);
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001
  });

  // Backing Sheet / Surface entrance
  const sheetY = useTransform(smoothProgress, [0, 0.35, 0.8, 1], [90, 0, -12, -35]);
  const sheetScale = useTransform(smoothProgress, [0, 0.35, 0.7], [0.88, 1, 0.96]);

  // Individual Stickers peel away cleanly with spring trajectory
  const s1X = useTransform(smoothProgress, [0.18, 0.52, 0.9], [0, -55, -85]);
  const s1Y = useTransform(smoothProgress, [0.18, 0.52, 0.9], [0, -55, -95]);
  const s1Rotate = useTransform(smoothProgress, [0.18, 0.55, 1], [0, -14, -20]);

  const s2X = useTransform(smoothProgress, [0.18, 0.52, 0.9], [0, 55, 85]);
  const s2Y = useTransform(smoothProgress, [0.18, 0.52, 0.9], [0, -35, -55]);
  const s2Rotate = useTransform(smoothProgress, [0.18, 0.55, 1], [0, 10, 16]);

  const s3X = useTransform(smoothProgress, [0.18, 0.52, 0.9], [0, -50, -78]);
  const s3Y = useTransform(smoothProgress, [0.18, 0.52, 0.9], [0, 48, 82]);
  const s3Rotate = useTransform(smoothProgress, [0.18, 0.55, 1], [0, 8, 14]);
  const s3Scale = useTransform(smoothProgress, [0.2, 0.65], [1, 0.86]); // drifts slightly behind

  // Sticker 4: Hero holographic sticker comes forward toward viewer
  const s4Scale = useTransform(smoothProgress, [0.2, 0.58, 0.9], [1, 1.32, 1.42]);
  const s4Y = useTransform(smoothProgress, [0.2, 0.58, 0.9], [0, -18, -22]);
  const s4Rotate = useTransform(smoothProgress, [0.2, 0.6, 1], [0, 4, 2]);

  const handleQuickAddSticker = () => {
    addItem({
      productId: 'custom-sticker-sheet',
      productName: 'Custom Vinyl Sticker Sheet (Holographic)',
      category: 'Stickers',
      thumbnail: 'https://images.unsplash.com/photo-1589384267710-7a25be1595fb?auto=format&fit=crop&w=500&q=80',
      size: 'A5 Sheet (8-12 mini stickers)',
      paperFinish: 'Prismatic Holographic Vinyl',
      stickerStyle: 'SHEET - Die-Cut Contour',
      unitPrice: 279,
      quantity: 1,
      customizerRoute: '/custom/stickers'
    });
    showToast('Added Waterproof Holographic Stickers to Order Bag', 'success');
    openBag();
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[205vh] w-full bg-[#FAF7F2] text-[#1E1C1A]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-5 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Header */}
        <div className="relative z-10 text-center max-w-lg mx-auto space-y-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3 h-3 text-[#D9822B]" />
            <span>Die-Cut & Kiss-Cut Vinyl • From ₹199</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E1C1A] tracking-tight">
            Stick Your Vibe Everywhere
          </h2>

          {/* Attach To Surface Interactive Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {[
              { id: 'sheet', label: 'Sticker Sheet', icon: Sparkles },
              { id: 'phone', label: 'Phone Case', icon: Smartphone },
              { id: 'laptop', label: 'Laptop', icon: Laptop },
              { id: 'notebook', label: 'Notebook', icon: BookOpen },
              { id: 'wall', label: 'Wall', icon: Frame }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setSurface(item.id as SurfaceMode)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    surface === item.id
                      ? 'bg-[#1E1C1A] text-white shadow-xs'
                      : 'bg-white border border-[#E7DFC6] text-[#6E665C] hover:bg-[#EFE9DD]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Visual Surface Stage */}
        <div className="relative flex-1 w-full flex items-center justify-center my-auto py-3">
          <motion.div
            style={shouldReduceMotion ? {} : { y: sheetY, scale: sheetScale }}
            className={`relative transition-all duration-500 flex items-center justify-center shadow-2xl ${
              surface === 'phone'
                ? 'w-56 sm:w-64 aspect-9/16 bg-[#2A2B2D] rounded-[36px] border-6 border-[#191A1C] p-5'
                : surface === 'laptop'
                ? 'w-80 sm:w-[460px] aspect-16/10 bg-[#35373A] rounded-2xl border-4 border-[#232426] p-6'
                : surface === 'notebook'
                ? 'w-68 sm:w-80 aspect-4/5 bg-[#D9CBBE] rounded-r-2xl rounded-l-sm border-l-8 border-[#8E5A44] p-6'
                : surface === 'wall'
                ? 'w-80 sm:w-[460px] aspect-4/3 bg-[#EDE5D7] rounded-3xl border border-[#D8CEBF] p-6'
                : 'w-72 sm:w-84 aspect-4/5 bg-white/90 rounded-3xl border-2 border-dashed border-[#D5CBBA] p-5'
            }`}
          >
            {/* Surface Marker */}
            <div className="absolute top-3 left-4 text-[9px] font-mono font-bold uppercase tracking-widest opacity-60">
              {surface === 'sheet' ? 'KISS-CUT STICKER SHEET' : `STUCK TO YOUR ${surface.toUpperCase()}`}
            </div>

            {/* Peel Backing Marks when in sheet mode */}
            {surface === 'sheet' && (
              <>
                <div className="absolute top-12 left-7 w-18 h-18 rounded-2xl border-2 border-dashed border-gray-300 opacity-40 pointer-events-none" />
                <div className="absolute top-12 right-7 w-18 h-18 rounded-2xl border-2 border-dashed border-gray-300 opacity-40 pointer-events-none" />
                <div className="absolute bottom-12 left-7 w-18 h-18 rounded-2xl border-2 border-dashed border-gray-300 opacity-40 pointer-events-none" />
                <div className="absolute bottom-12 right-7 w-22 h-22 rounded-2xl border-2 border-dashed border-indigo-300 opacity-40 pointer-events-none" />
              </>
            )}

            {/* Sticker 1: Moves up-left when sheet scrolls */}
            <motion.div
              onClick={() => setPeeledId(peeledId === 's1' ? null : 's1')}
              whileTap={{ scale: 0.9, y: -8 }}
              animate={peeledId === 's1' ? { scale: 1.15, rotate: -6 } : {}}
              style={
                shouldReduceMotion || surface !== 'sheet'
                  ? { rotate: -10 }
                  : { x: s1X, y: s1Y, rotateZ: s1Rotate }
              }
              className="absolute top-10 left-6 w-18 h-18 sm:w-22 sm:h-22 rounded-2xl p-1 bg-white shadow-xl border border-gray-100 cursor-pointer z-20"
            >
              <img
                src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=300&q=80"
                alt="Artwork Sticker"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>

            {/* Sticker 2: Moves sideways right */}
            <motion.div
              onClick={() => setPeeledId(peeledId === 's2' ? null : 's2')}
              whileTap={{ scale: 0.9, y: -8 }}
              animate={peeledId === 's2' ? { scale: 1.15, rotate: 8 } : {}}
              style={
                shouldReduceMotion || surface !== 'sheet'
                  ? { rotate: 12 }
                  : { x: s2X, y: s2Y, rotateZ: s2Rotate }
              }
              className="absolute top-12 right-6 w-18 h-18 sm:w-22 sm:h-22 rounded-full p-1 bg-white shadow-xl border border-gray-100 cursor-pointer z-20"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                alt="Portrait Stamp Sticker"
                className="w-full h-full object-cover rounded-full"
              />
            </motion.div>

            {/* Sticker 3: Slides down & slightly behind */}
            <motion.div
              onClick={() => setPeeledId(peeledId === 's3' ? null : 's3')}
              whileTap={{ scale: 0.9 }}
              style={
                shouldReduceMotion || surface !== 'sheet'
                  ? { rotate: 6 }
                  : { x: s3X, y: s3Y, rotateZ: s3Rotate, scale: s3Scale }
              }
              className="absolute bottom-12 left-6 w-18 h-18 sm:w-20 sm:h-20 rounded-2xl p-1 bg-white shadow-lg border border-gray-100 cursor-pointer z-15"
            >
              <img
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=300&q=80"
                alt="Pet Portrait Sticker"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>

            {/* Sticker 4: COMES FORWARD WITH HOLOGRAPHIC FOIL SHEEN */}
            <motion.div
              onClick={() => setPeeledId(peeledId === 's4' ? null : 's4')}
              whileTap={{ scale: 0.95 }}
              style={
                shouldReduceMotion || surface !== 'sheet'
                  ? { rotate: -4, boxShadow: '0 22px 45px -10px rgba(99, 102, 241, 0.35)' }
                  : {
                      scale: s4Scale,
                      y: s4Y,
                      rotateZ: s4Rotate,
                      boxShadow: '0 22px 45px -10px rgba(99, 102, 241, 0.35), 0 10px 20px -5px rgba(0,0,0,0.2)'
                    }
              }
              className="absolute bottom-10 right-6 w-22 h-22 sm:w-26 sm:h-26 rounded-2xl p-1 bg-white shadow-2xl border-2 border-indigo-200 cursor-pointer z-30"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1589384267710-7a25be1595fb?auto=format&fit=crop&w=350&q=80"
                  alt="Holographic Vibes Sticker"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-pink-500/25 via-cyan-400/30 to-yellow-300/25 mix-blend-color-dodge pointer-events-none" />
              </div>
              <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-indigo-600 text-white text-[8px] font-bold shadow-xs">
                HOLO FOIL
              </span>
            </motion.div>

          </motion.div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2 shrink-0">
          <Link
            to="/custom/stickers"
            className="px-6 py-3 rounded-full bg-[#1E1C1A] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <span>Create Sticker Sheet</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleQuickAddSticker}
            className="px-5 py-3 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1E1C1A] text-xs sm:text-sm font-bold border border-[#E7DFC6] shadow-xs active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Add Holographic Pack ₹279</span>
          </button>
        </div>

      </div>
    </div>
  );
};
