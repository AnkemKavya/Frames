import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ArrowDown, ShoppingBag } from 'lucide-react';
import { useOrderBag } from '../../../context/OrderBagContext';
import { useToast } from '../../../context/ToastContext';

export const MobileMovingPosterHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();
  const [heroTapped, setHeroTapped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001
  });

  // Hero Headline subtly recedes as objects take center stage
  const headlineOpacity = useTransform(smoothProgress, [0, 0.38, 0.72], [1, 0.9, 0.15]);
  const headlineY = useTransform(smoothProgress, [0, 0.5], [0, -32]);

  // 1. Primary Fine-Art Poster: starts low/tilted -> rises -> scales forward -> slides sideways toward Split Poster
  const posterY = useTransform(smoothProgress, [0, 0.4, 0.75, 1], [60, 0, -28, -75]);
  const posterX = useTransform(smoothProgress, [0, 0.65, 1], [0, 0, -45]);
  const posterRotate = useTransform(smoothProgress, [0, 0.4, 0.8, 1], [-6, 2, -1, 0]);
  const posterScale = useTransform(smoothProgress, [0, 0.45, 0.85, 1], [0.92, 1.05, 1.14, 1.08]);

  // 2. Secondary Printed Photograph hiding behind poster -> slides out behind right edge
  const photoBehindX = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [15, 78, 108, 60]);
  const photoBehindY = useTransform(smoothProgress, [0, 0.4, 1], [25, -18, -50]);
  const photoBehindRotate = useTransform(smoothProgress, [0, 0.45, 1], [5, 12, 6]);

  // 3. Sticker badge pops in and floats up-left
  const stickerX = useTransform(smoothProgress, [0, 0.35, 0.8, 1], [-18, -82, -110, -70]);
  const stickerY = useTransform(smoothProgress, [0, 0.35, 0.8, 1], [-10, -68, -96, -120]);
  const stickerRotate = useTransform(smoothProgress, [0, 0.5, 1], [-14, -4, -18]);
  const stickerScale = useTransform(smoothProgress, [0, 0.35, 0.8], [0.85, 1.08, 1]);

  // 4. Photobooth Strip travels vertically up the right flank
  const stripY = useTransform(smoothProgress, [0, 0.5, 1], [75, -15, -135]);
  const stripX = useTransform(smoothProgress, [0, 0.5, 1], [12, 48, 82]);
  const stripRotate = useTransform(smoothProgress, [0, 0.5, 1], [7, 4, -2]);

  // 5. Solid Oak Wood Frame slides in from bottom-left to anchor the composition
  const frameX = useTransform(smoothProgress, [0, 0.4, 0.85, 1], [-30, -85, -75, -40]);
  const frameY = useTransform(smoothProgress, [0, 0.4, 0.85, 1], [65, 42, 15, -20]);
  const frameRotate = useTransform(smoothProgress, [0, 0.45, 1], [-10, -6, 0]);

  const handleQuickAddPoster = () => {
    addItem({
      productId: 'custom-couple-poster',
      productName: 'Editorial Sunset Memory Poster',
      category: 'Posters',
      thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      size: 'A3 (11.7 × 16.5 in)',
      frame: 'Sleek Matte Black Wood',
      paperFinish: '300 GSM Museum Matte',
      unitPrice: 699,
      quantity: 1,
      customizerRoute: '/custom/poster'
    });
    showToast('Added Custom Poster to your Order Bag', 'success');
    openBag();
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[175vh] lg:min-h-[160vh] w-full bg-[#FAF7F2] text-[#1E1C1A]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between pt-4 pb-6 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Ambient Studio Warmth */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] md:w-[560px] h-[340px] md:h-[560px] rounded-full bg-[radial-gradient(circle,rgba(200,90,50,0.12)_0%,transparent_70%)] pointer-events-none" />

        {/* Desktop 2-Column Editorial Spread / Mobile Vertical Flow */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center my-auto">
          
          {/* Editorial Copy & Clear Purchase Entry */}
          <motion.div
            style={shouldReduceMotion ? {} : { opacity: headlineOpacity, y: headlineY }}
            className="lg:col-span-5 relative z-30 text-center lg:text-left max-w-md mx-auto lg:mx-0 space-y-3"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-[11px] font-bold tracking-wide shadow-xs">
              <Sparkles className="w-3 h-3 text-[#C85A32]" />
              <span>Studio Prints • From ₹199 • WhatsApp Ready</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl xl:text-6xl font-black text-[#1E1C1A] tracking-tight leading-[1.08]">
              Turn your <span className="italic font-normal underline decoration-[#C85A32]/50 decoration-wavy underline-offset-4">memories</span> into something you can hold.
            </h1>

            <p className="text-xs sm:text-sm text-[#6E665C] max-w-sm mx-auto lg:mx-0 leading-relaxed">
              Posters, split panels, stickers, retro prints, mini pocket photos, photobooth strips & solid wood frames. Upload your photo, preview live, and order via WhatsApp.
            </p>

            {/* Primary Actions (Mobile + Desktop) */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <Link
                to="/custom"
                className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#1E1C1A] hover:bg-[#33302C] text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-transform flex items-center gap-1.5"
              >
                <span>Create Custom Print</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to="/shop"
                className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-white hover:bg-[#F3EDE2] text-[#1E1C1A] text-xs sm:text-sm font-bold border border-[#E7DFC6] transition-all"
              >
                Shop Formats
              </Link>

              <button
                onClick={handleQuickAddPoster}
                className="px-3.5 py-2.5 rounded-full bg-[#C85A32]/10 hover:bg-[#C85A32] hover:text-white text-[#C85A32] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Add featured poster to Order Bag"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add Poster ₹699</span>
              </button>
            </div>
          </motion.div>

          {/* Interactive 3D Physical Print Cluster (Poster + Photo + Sticker + Strip + Frame) */}
          <div className="lg:col-span-7 relative w-full h-[320px] sm:h-[380px] lg:h-[470px] flex items-center justify-center perspective-1200">
            
            {/* OBJECT 2: Secondary Printed Photo (slides out behind right side) */}
            <motion.div
              style={
                shouldReduceMotion
                  ? {}
                  : { x: photoBehindX, y: photoBehindY, rotateZ: photoBehindRotate }
              }
              className="absolute z-10 w-36 sm:w-48 lg:w-56 aspect-square bg-[#FAF7F2] p-2 pb-6 rounded-md shadow-polaroid border border-[#E7DFC6]"
            >
              <img
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&q=80"
                alt="Couple Sunset Retro Print"
                className="w-full h-full object-cover rounded-xs"
              />
              <div className="pt-1.5 flex justify-between items-center text-[8px] font-mono text-[#7A7268]">
                <span className="font-hand text-xs text-[#2E2822]">golden hour</span>
                <span className="text-[#C85A32] font-bold">'25 04</span>
              </div>
            </motion.div>

            {/* OBJECT 5: Handcrafted Solid Oak Frame (enters bottom-left) */}
            <motion.div
              style={
                shouldReduceMotion
                  ? {}
                  : { x: frameX, y: frameY, rotateZ: frameRotate }
              }
              className="absolute z-15 w-28 sm:w-36 lg:w-44 aspect-3/4 bg-white p-2 rounded-lg shadow-xl border-6 border-[#C5A880]"
            >
              <div className="w-full h-full p-1.5 bg-[#FAF7F2] shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80"
                  alt="Solid Wood Frame"
                  className="w-full h-full object-cover rounded-xs"
                />
              </div>
            </motion.div>

            {/* OBJECT 4: Vertical Photobooth Strip (moves upward on right edge) */}
            <motion.div
              style={
                shouldReduceMotion
                  ? {}
                  : { x: stripX, y: stripY, rotateZ: stripRotate }
              }
              className="absolute z-25 w-16 sm:w-22 lg:w-24 bg-white p-1.5 pb-3 rounded shadow-2xl border border-gray-200"
            >
              <div className="space-y-1">
                {[
                  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80',
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
                  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80'
                ].map((src, i) => (
                  <div key={i} className="aspect-4/3 overflow-hidden rounded-[2px] bg-black/10">
                    <img src={src} alt={`Strip ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-[6px] text-center font-mono text-gray-500 mt-1">BOOTH 26</p>
            </motion.div>

            {/* OBJECT 1: PRIMARY HERO FINE-ART POSTER */}
            <motion.div
              onClick={() => setHeroTapped(!heroTapped)}
              whileTap={{ scale: 0.97 }}
              animate={heroTapped ? { rotateY: 8 } : { rotateY: 0 }}
              style={
                shouldReduceMotion
                  ? { boxShadow: '0 28px 50px -12px rgba(0,0,0,0.35)' }
                  : {
                      x: posterX,
                      y: posterY,
                      rotateZ: posterRotate,
                      scale: posterScale,
                      boxShadow: '0 30px 60px -15px rgba(0,0,0,0.38)'
                    }
              }
              className="relative z-20 w-48 sm:w-60 lg:w-72 aspect-3/4 bg-white p-2.5 sm:p-3.5 rounded-xl border-6 sm:border-8 border-[#1E1C1A] cursor-pointer select-none"
            >
              <div className="relative w-full h-full overflow-hidden rounded-xs bg-[#1A1816] shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                  alt="Archival Coastal Fine Art Poster"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-white text-[9px] font-mono">
                  A3 ARCHIVAL • 300 GSM
                </div>
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/95 text-[#1E1C1A] font-extrabold text-[10px] shadow-xs">
                  ₹699
                </div>
              </div>
              <div className="pt-1.5 text-center text-[8px] font-mono tracking-widest text-[#8C827A] uppercase">
                TAP TO INSPECT • FRAMES STUDIO
              </div>
            </motion.div>

            {/* OBJECT 3: Floating Holographic Vinyl Sticker */}
            <motion.div
              style={
                shouldReduceMotion
                  ? {}
                  : { x: stickerX, y: stickerY, rotateZ: stickerRotate, scale: stickerScale }
              }
              className="absolute z-30 w-18 h-18 sm:w-24 sm:h-24 rounded-2xl p-1 bg-white shadow-2xl border-2 border-indigo-200 cursor-pointer"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=350&q=80"
                  alt="Holographic Custom Sticker"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-pink-500/25 via-cyan-400/25 to-amber-300/25 mix-blend-color-dodge pointer-events-none" />
              </div>
              <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-indigo-600 text-white text-[8px] font-bold shadow-xs">
                STICKER
              </span>
            </motion.div>

          </div>

        </div>

        {/* Bottom Visual Bridge to Next Scene */}
        <div className="relative z-20 flex flex-col items-center justify-center text-[#8C827A] space-y-1 shrink-0 pt-1">
          <span className="text-[10px] font-mono uppercase tracking-wider">
            Scroll to watch your poster split ↓
          </span>
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#C85A32]" />
          </motion.div>
        </div>

      </div>
    </div>
  );
};
