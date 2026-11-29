import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CreditCard, ShoppingBag, Smartphone } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

const POCKET_PHOTOS = [
  {
    id: 'pk1',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    label: 'Best Friends'
  },
  {
    id: 'pk2',
    img: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&q=80',
    label: 'Anniversary'
  },
  {
    id: 'pk3',
    img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80',
    label: 'Good Boy'
  },
  {
    id: 'pk4',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    label: 'Beach Escape'
  }
];

export const MobilePocketPhotoScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [frontIdx, setFrontIdx] = useState(0);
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

  // Scattered -> Stack Forms -> Fan/Flip -> Focus Card Comes Forward -> Exit toward Photobooth
  const c1X = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-115, -10, -28, -16]);
  const c1Y = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-95, 6, 10, 40]);
  const c1Rot = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-22, -4, -10, -6]);

  const c2X = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [120, 10, 26, 18]);
  const c2Y = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-70, 4, 8, 35]);
  const c2Rot = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [24, 5, 11, 7]);

  const c3X = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-95, -4, -14, -8]);
  const c3Y = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [95, 2, 4, 25]);
  const c3Rot = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [16, -2, -5, -2]);

  // Top hero pocket card comes toward viewer
  const c4X = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [90, 0, 0, 0]);
  const c4Y = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [85, 0, -18, -32]);
  const c4Rot = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-14, 0, 3, 0]);
  const c4Scale = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [0.85, 1.02, 1.24, 1.15]);

  const phase1Op = useTransform(smoothProgress, [0, 0.25, 0.35], [1, 1, 0]);
  const phase2Op = useTransform(smoothProgress, [0.3, 0.5, 0.65], [0, 1, 0]);
  const phase3Op = useTransform(smoothProgress, [0.6, 0.8, 1], [0, 1, 1]);

  const flipCard = () => {
    setFrontIdx((prev) => (prev + 1) % POCKET_PHOTOS.length);
  };

  const handleQuickAddPocket = () => {
    addItem({
      productId: 'mini-pocket-photos',
      productName: 'Mini Pocket Photos (Pack of 12)',
      category: 'Mini Pocket Photos',
      thumbnail: POCKET_PHOTOS[frontIdx].img,
      size: 'Pack of 12 Pocket Prints',
      paperFinish: 'Glossy Fingerprint-Resistant',
      layout: 'Classic Clean White Border',
      unitPrice: 249,
      quantity: 1,
      customizerRoute: '/custom/pocket-photos'
    });
    showToast('Added Mini Pocket Photos to Order Bag', 'success');
    openBag();
  };

  const ordered = POCKET_PHOTOS.map((_, idx) => POCKET_PHOTOS[(frontIdx + 1 + idx) % POCKET_PHOTOS.length]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[205vh] w-full bg-[#EFE8DA] text-[#1E1C1A]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-5 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Subtle Pocket Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#D0C4B0_1px,transparent_1px)] [background-size:18px_18px] opacity-40 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 text-center max-w-lg mx-auto space-y-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3D9C5] text-[#5C4533] text-[11px] font-bold tracking-wide">
            <CreditCard className="w-3 h-3 text-[#C85A32]" />
            <span>2.1 × 3.4 in Wallet & Case Prints • From ₹249</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E1C1A] tracking-tight">
            Carry Your People Everywhere
          </h2>

          {/* Dynamic Phase Tag */}
          <div className="relative h-5 flex items-center justify-center">
            <motion.span style={{ opacity: phase1Op }} className="absolute text-xs font-mono font-bold text-[#C85A32] uppercase tracking-wider">
              Scattered Pocket Memories...
            </motion.span>
            <motion.span style={{ opacity: phase2Op }} className="absolute text-xs font-mono font-bold text-[#C85A32] uppercase tracking-wider">
              Gathering Into Wallet Stack...
            </motion.span>
            <motion.span style={{ opacity: phase3Op }} className="absolute text-xs font-mono font-bold text-[#536B5C] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5" /> Fits Inside Any Phone Case & Wallet
            </motion.span>
          </div>
        </div>

        {/* Center Stage: Scatter -> Stack -> Flip -> Focus */}
        <div className="relative flex-1 w-full flex items-center justify-center my-auto py-4 perspective-1000">
          <div className="relative w-44 sm:w-52 lg:w-56 aspect-[2.1/3.4] flex items-center justify-center">
            
            {/* Scattered -> Stack Card 1 */}
            <motion.div
              style={shouldReduceMotion ? {} : { x: c1X, y: c1Y, rotateZ: c1Rot }}
              className="absolute inset-0 bg-white p-2 rounded-2xl shadow-lg border border-[#E7DFC6] z-10"
            >
              <img src={ordered[0].img} alt={ordered[0].label} className="w-full h-full object-cover rounded-xl" />
            </motion.div>

            {/* Scattered -> Stack Card 2 */}
            <motion.div
              style={shouldReduceMotion ? {} : { x: c2X, y: c2Y, rotateZ: c2Rot }}
              className="absolute inset-0 bg-white p-2 rounded-2xl shadow-lg border border-[#E7DFC6] z-15"
            >
              <img src={ordered[1].img} alt={ordered[1].label} className="w-full h-full object-cover rounded-xl" />
            </motion.div>

            {/* Scattered -> Stack Card 3 */}
            <motion.div
              style={shouldReduceMotion ? {} : { x: c3X, y: c3Y, rotateZ: c3Rot }}
              className="absolute inset-0 bg-white p-2 rounded-2xl shadow-lg border border-[#E7DFC6] z-20"
            >
              <img src={ordered[2].img} alt={ordered[2].label} className="w-full h-full object-cover rounded-xl" />
            </motion.div>

            {/* Hero Focus Card 4: Comes forward + Tap/Swipe to Flip */}
            <motion.div
              key={ordered[3].id}
              onClick={flipCard}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 40) flipCard();
              }}
              whileTap={{ scale: 0.94, rotateY: 12 }}
              style={
                shouldReduceMotion
                  ? { boxShadow: '0 24px 45px -10px rgba(0,0,0,0.28)' }
                  : {
                      x: c4X,
                      y: c4Y,
                      rotateZ: c4Rot,
                      scale: c4Scale,
                      boxShadow: '0 24px 45px -10px rgba(0,0,0,0.28)'
                    }
              }
              className="relative w-full h-full bg-white p-2 sm:p-2.5 rounded-2xl border border-[#E7DFC6] z-30 cursor-grab active:cursor-grabbing select-none"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-black/5">
                <img src={ordered[3].img} alt={ordered[3].label} className="w-full h-full object-cover pointer-events-none" />
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/18 to-transparent pointer-events-none" />

                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[8px] font-mono">
                  2.1 × 3.4 IN
                </span>

                <div className="absolute bottom-2 inset-x-2 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[9px] text-center font-bold">
                  Tap or swipe to flip ({ordered[3].label})
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2 shrink-0">
          <Link
            to="/custom/pocket-photos"
            className="px-6 py-3 rounded-full bg-[#1E1C1A] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <span>Create Pocket Pack</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleQuickAddPocket}
            className="px-5 py-3 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1E1C1A] text-xs sm:text-sm font-bold border border-[#D8CEBF] shadow-xs active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Add 12-Pack ₹249</span>
          </button>
        </div>

      </div>
    </div>
  );
};
