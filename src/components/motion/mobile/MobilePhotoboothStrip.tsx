import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

export const MobilePhotoboothStrip: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [filterMode, setFilterMode] = useState<'vintage' | 'bw' | 'color'>('vintage');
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

  // Vertical travel upward -> centers -> rotates in 3D -> scales forward -> slides downward into Frame scene
  const stripY = useTransform(smoothProgress, [0, 0.45, 0.8, 1], [280, 20, -10, -55]);
  const stripRotateY = useTransform(smoothProgress, [0, 0.4, 0.78, 1], [-18, 10, -2, 0]);
  const stripRotateZ = useTransform(smoothProgress, [0, 0.4, 0.78, 1], [-5, 3, -1, 0]);
  const stripScale = useTransform(smoothProgress, [0, 0.45, 0.8, 1], [0.88, 1.06, 1.18, 1.22]);

  // Progressive photo reveal as strip travels
  const cut1Opacity = useTransform(smoothProgress, [0.05, 0.2], [0.25, 1]);
  const cut2Opacity = useTransform(smoothProgress, [0.15, 0.35], [0.25, 1]);
  const cut3Opacity = useTransform(smoothProgress, [0.25, 0.5], [0.25, 1]);
  const cut4Opacity = useTransform(smoothProgress, [0.35, 0.65], [0.25, 1]);

  const stripPhotos = [
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=350&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=350&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=350&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=350&q=80'
  ];

  const handleQuickAddStrip = () => {
    addItem({
      productId: 'photobooth-strip-set',
      productName: 'Classic Photobooth Strips (Set of 3)',
      category: 'Photobooth Strips',
      thumbnail: stripPhotos[0],
      size: 'Set of 3 Strips (4-Cut)',
      frame: `Studio White • Filter: ${filterMode.toUpperCase()}`,
      splitPanels: 4,
      unitPrice: 229,
      quantity: 1,
      customizerRoute: '/custom/photobooth'
    });
    showToast('Added Photobooth Strips to Order Bag', 'success');
    openBag();
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[215vh] w-full bg-[#FAF7F2] text-[#1E1C1A]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-5 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Header */}
        <div className="relative z-10 text-center max-w-lg mx-auto space-y-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3 h-3 text-[#785964]" />
            <span>Authentic 3 & 4-Cut Film Strips • From ₹229</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E1C1A] tracking-tight">
            Classic Photobooth Reel
          </h2>

          {/* Filter Tone Controls */}
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {([
              { id: 'vintage', label: 'Warm Film' },
              { id: 'bw', label: 'B&W Noir' },
              { id: 'color', label: 'True Color' }
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterMode(tab.id)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                  filterMode === tab.id
                    ? 'bg-[#1E1C1A] text-white shadow-xs'
                    : 'bg-white text-gray-600 border border-[#E7DFC6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Center Moving Film Strip */}
        <div className="relative flex-1 w-full flex items-center justify-center my-auto py-2 perspective-1000">
          <motion.div
            style={
              shouldReduceMotion
                ? { boxShadow: '0 25px 50px -12px rgba(0,0,0,0.35)' }
                : {
                    y: stripY,
                    rotateY: stripRotateY,
                    rotateZ: stripRotateZ,
                    scale: stripScale,
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.35)'
                  }
            }
            className="relative w-36 sm:w-44 lg:w-48 bg-white p-2 sm:p-2.5 pb-5 rounded-md border border-gray-200"
          >
            <div className="space-y-1.5">
              {[
                { img: stripPhotos[0], opacity: cut1Opacity },
                { img: stripPhotos[1], opacity: cut2Opacity },
                { img: stripPhotos[2], opacity: cut3Opacity },
                { img: stripPhotos[3], opacity: cut4Opacity }
              ].map((cut, idx) => (
                <motion.div
                  key={idx}
                  style={shouldReduceMotion ? {} : { opacity: cut.opacity }}
                  className="relative aspect-4/3 overflow-hidden rounded-xs bg-[#2A2724]"
                >
                  <img
                    src={cut.img}
                    alt={`Photobooth Cut ${idx + 1}`}
                    className={`w-full h-full object-cover transition-all ${
                      filterMode === 'bw'
                        ? 'grayscale contrast-125'
                        : filterMode === 'vintage'
                        ? 'sepia-25 contrast-110'
                        : ''
                    }`}
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                </motion.div>
              ))}
            </div>

            <div className="pt-2 text-center border-t border-gray-100 mt-1.5">
              <span className="font-mono text-[8px] tracking-widest uppercase text-gray-500 font-bold block">
                FRAMES PHOTOBOOTH
              </span>
              <span className="text-[7px] text-gray-400 block font-mono">
                4-CUT STRIP • STUDIO EDITION
              </span>
            </div>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2 shrink-0">
          <Link
            to="/custom/photobooth"
            className="px-6 py-3 rounded-full bg-[#1E1C1A] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <span>Create Photobooth Strip</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleQuickAddStrip}
            className="px-5 py-3 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1E1C1A] text-xs sm:text-sm font-bold border border-[#E7DFC6] shadow-xs active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Add 3-Strip Pack ₹229</span>
          </button>
        </div>

      </div>
    </div>
  );
};
