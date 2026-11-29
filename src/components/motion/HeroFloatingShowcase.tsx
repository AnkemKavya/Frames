import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export const HeroFloatingShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-7xl mx-auto pt-6 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Ambient Warm Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(200,90,50,0.08),transparent_70%)] pointer-events-none" />
      <div className="absolute top-40 right-10 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(217,130,43,0.06),transparent_70%)] pointer-events-none" />

      {/* =========================================================================
          SCENE 01: CINEMATIC OPENING (MEMORIES DESERVE A PLACE)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 md:mb-28">
        
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE2D2] text-[#5C4533] text-xs font-semibold tracking-wide shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Studio 2026 Collection • Handcrafted Prints</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl xl:text-7xl font-black text-[#1E1C1A] tracking-tight leading-[1.08]"
          >
            Turn your <span className="italic font-normal underline decoration-[#C85A32]/40 decoration-wavy underline-offset-8">memories</span> into something you can hold.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#6E665C] max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Posters, stickers, retro prints, pocket photos, and frames — made from your favorite moments and ordered straight to WhatsApp.
          </motion.p>

          {/* Primary Action Buttons (Strictly WhatsApp / Discover, NO CART) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <Link
              to="/shop"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1E1C1A] hover:bg-[#33302C] text-[#FAF7F2] font-bold text-sm tracking-wide shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Shop Prints</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/custom/split-poster"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-[#F3EDE2] text-[#1E1C1A] font-bold text-sm tracking-wide border-2 border-[#E7DFC6] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Create Something Custom</span>
              <Sparkles className="w-4 h-4 text-[#C85A32]" />
            </Link>
          </motion.div>

          {/* Social Proof */}
          <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-xs text-[#7A7268]">
            <div className="flex -space-x-2">
              {[
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
                'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
              ].map((avatar, i) => (
                <img
                  key={i}
                  src={avatar}
                  alt="Customer avatar"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-xs"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center text-amber-500">
                {'★'.repeat(5)}
                <span className="ml-1.5 font-bold text-[#1E1C1A]">4.9 / 5.0</span>
              </div>
              <p className="text-[11px] text-[#8C827A]">Trusted by 14,000+ memory-makers</p>
            </div>
          </div>
        </div>

        {/* Right 3D Floating Physical Studio Showcase */}
        <div className="lg:col-span-6 relative aspect-4/3 sm:aspect-square flex items-center justify-center">
          
          {/* Main Elevated Framed Photo (A3 Center) */}
          <motion.div
            style={{
              x: mousePos.x * 20,
              y: mousePos.y * 20,
            }}
            transition={{ type: 'spring', damping: 25 }}
            className="relative z-20 w-64 sm:w-80 aspect-3/4 rounded-2xl bg-white p-3 shadow-2xl border-6 border-[#1E1C1A] overflow-hidden"
          >
            <div className="relative w-full h-full overflow-hidden rounded-xs bg-[#1A1816]">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
                alt="Main Framed Print"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
            </div>
            <div className="absolute bottom-2 left-2 right-2 text-center text-[10px] font-mono text-gray-500 bg-white/90 py-0.5 rounded backdrop-blur-xs">
              MUSEUM ARCHIVAL • 300 GSM
            </div>
          </motion.div>

          {/* Floating Sticker (Top Left) */}
          <motion.div
            style={{
              x: mousePos.x * -35,
              y: mousePos.y * -35,
            }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute -top-4 left-4 sm:left-10 z-30 w-24 h-24 rounded-2xl p-1 bg-white shadow-xl -rotate-12 border-2 border-indigo-200"
          >
            <img
              src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80"
              alt="Holographic Sticker"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-linear-to-tr from-pink-500/20 via-cyan-400/25 to-yellow-300/20 mix-blend-color-dodge rounded-xl pointer-events-none" />
          </motion.div>

          {/* Floating Retro Polaroid (Bottom Left) */}
          <motion.div
            style={{
              x: mousePos.x * -20,
              y: mousePos.y * 30,
            }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute bottom-4 -left-2 sm:left-4 z-30 w-36 sm:w-44 bg-[#FAF7F2] p-2.5 pb-6 rounded-lg shadow-2xl border border-[#E7DFC6] rotate-8"
          >
            <div className="aspect-square overflow-hidden rounded-xs bg-[#1A1816]">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80"
                alt="Retro Polaroid"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-2 flex justify-between items-center text-[9px] font-mono">
              <span className="italic text-[#2E2822]">summer days</span>
              <span className="text-[#C85A32] font-bold">'24 07 14</span>
            </div>
          </motion.div>

          {/* Floating Photobooth Strip (Right Edge) */}
          <motion.div
            style={{
              x: mousePos.x * 35,
              y: mousePos.y * -20,
            }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute top-2 -right-2 sm:right-4 z-30 w-24 sm:w-28 bg-white p-1.5 pb-4 rounded-md shadow-2xl border border-gray-200 -rotate-6"
          >
            <div className="space-y-1">
              {[
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
              ].map((img, i) => (
                <div key={i} className="aspect-4/3 overflow-hidden rounded-xs bg-gray-100">
                  <img src={img} alt="Strip Cut" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="pt-1.5 text-center font-mono text-[7px] text-gray-400">
              PHOTOBOOTH 2026
            </div>
          </motion.div>

        </div>
      </div>

      {/* =========================================================================
          SCENE 02: PRODUCTS COME TO LIFE (PRINT YOUR MEMORIES)
          ========================================================================= */}
      <div className="relative pt-12 border-t border-[#E7DFC6]">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C85A32]">
            Scene 02 • Physical Specimen Choreography
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A] tracking-tight">
            Print Your Memories
          </h2>
          <p className="text-sm text-[#7A7268]">
            Every digital photo in your camera roll has an ideal physical form waiting to be made.
          </p>
        </div>

        {/* 6 Core Product Formats Floating Reel */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            {
              title: 'Custom Posters',
              format: 'A1, A2, A3 Archival',
              link: '/custom/split-poster',
              img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
              accent: 'border-[#1E1C1A]'
            },
            {
              title: 'Split Posters',
              format: '2, 3, or 4 Panels',
              link: '/custom/split-poster',
              img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80',
              accent: 'border-[#C85A32]'
            },
            {
              title: 'Sticker Sheets',
              format: 'Waterproof Vinyl',
              link: '/custom/stickers',
              img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80',
              accent: 'border-[#D9822B]'
            },
            {
              title: 'Retro Prints',
              format: 'Classic Polaroid',
              link: '/custom/retro-prints',
              img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
              accent: 'border-[#536B5C]'
            },
            {
              title: 'Photobooth',
              format: '4-Cut Film Reel',
              link: '/custom/photobooth',
              img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
              accent: 'border-[#785964]'
            },
            {
              title: 'Solid Wood Frames',
              format: 'Oak, Ash, Walnut',
              link: '/custom/frames',
              img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80',
              accent: 'border-[#8E5A44]'
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                to={item.link}
                className="group block p-3 rounded-2xl bg-white border border-[#E7DFC6] hover:border-[#D5CEBE] shadow-xs hover:shadow-float transition-all"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-2.5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                </div>
                <h3 className="font-serif font-bold text-xs text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-[10px] text-[#8C827A] truncate">
                  {item.format}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
