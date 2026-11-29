import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  CheckCircle2, 
  MessageCircle,
  Truck,
  Eye,
  Upload,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppOrderButton } from '../components/WhatsAppOrderButton';
import { CustomerMemoryWall } from '../components/motion/CustomerMemoryWall';
import { useOrderBag } from '../context/OrderBagContext';

// Continuous Scroll-Driven Motion Scenes
import { MobileMovingPosterHero } from '../components/motion/mobile/MobileMovingPosterHero';
import { MobilePosterToSplit } from '../components/motion/mobile/MobilePosterToSplit';
import { MobileFloatingStickers } from '../components/motion/mobile/MobileFloatingStickers';
import { MobileRetroPhotoStack } from '../components/motion/mobile/MobileRetroPhotoStack';
import { MobilePocketPhotoScene } from '../components/motion/mobile/MobilePocketPhotoScene';
import { MobilePhotoboothStrip } from '../components/motion/mobile/MobilePhotoboothStrip';
import { MobileFrameWall } from '../components/motion/mobile/MobileFrameWall';

export const HomePage: React.FC = () => {
  const { openBag, totalCount } = useOrderBag();
  const featuredProducts = PRODUCTS.slice(0, 6);

  return (
    <div className="w-full overflow-x-clip bg-[#FAF7F2]">
      
      {/* SCENE 1: HERO & MOVING POSTER */}
      <section className="relative">
        <MobileMovingPosterHero />
      </section>

      {/* SCENE 2: POSTER -> SPLIT POSTER TRANSFORMATION */}
      <section className="relative">
        <MobilePosterToSplit />
      </section>

      {/* SCENE 3: STICKER PLAYGROUND (PHONE, LAPTOP, NOTEBOOK, WALL) */}
      <section className="relative">
        <MobileFloatingStickers />
      </section>

      {/* SCENE 4: RETRO PHOTO STACK ON DARKROOM DESK */}
      <section className="relative">
        <MobileRetroPhotoStack />
      </section>

      {/* SCENE 5: MINI POCKET PHOTO SCATTER -> STACK -> FLIP */}
      <section className="relative">
        <MobilePocketPhotoScene />
      </section>

      {/* SCENE 6: PHOTOBOOTH VERTICAL FILM REEL */}
      <section className="relative">
        <MobilePhotoboothStrip />
      </section>

      {/* SCENE 7: LIVING FRAME WALL (1 -> 2 -> 4 -> MEMORY WALL) */}
      <section className="relative">
        <MobileFrameWall />
      </section>

      {/* QUICK-SHOP CATALOG BRIDGE (ALL 7 CUSTOM FORMATS) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7DFC6]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-[11px] font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
              <span>Ready to Customize or Add to Bag</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#1E1C1A] tracking-tight">
              Pick Your Keepsake Format
            </h2>
            <p className="text-xs sm:text-sm text-[#7A7268] max-w-lg">
              Upload your photo, preview live, add multiple items to your Order Bag, or send directly on WhatsApp.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#C85A32] hover:text-[#A7441F] transition-colors self-start sm:self-auto"
          >
            <span>Explore Full Shop ({PRODUCTS.length} items)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* COMMUNITY MEMORY WALL */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7DFC6]">
        <CustomerMemoryWall />
      </section>

      {/* HOW WHATSAPP + ORDER BAG WORKS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7DFC6]">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE2D2] text-[#5C4533] text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>No Accounts • No Online Payment Gateways</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#1E1C1A] tracking-tight">
            Customize → Order Bag → WhatsApp → Pay
          </h2>
          <p className="text-xs sm:text-sm text-[#7A7268]">
            Combine multiple custom prints in your Order Bag with live uploaded preview URLs, then send one single WhatsApp order. Payment is confirmed directly in chat via UPI or link after preview approval.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              step: '01',
              title: 'Upload Your Photo',
              desc: 'Pick any print format and upload your favorite memory to generate an instant preview URL.',
              icon: Upload
            },
            {
              step: '02',
              title: 'Customize Live',
              desc: 'Test split panels, vinyl finishes, Retro captions, pocket packs, and frame woods.',
              icon: Eye
            },
            {
              step: '03',
              title: 'Add to Order Bag',
              desc: 'Mix posters, stickers, retro prints, and frames together before ordering.',
              icon: ShoppingBag
            },
            {
              step: '04',
              title: 'Order on WhatsApp',
              desc: 'Send your entire Order Bag with image links and specs in one tap.',
              icon: MessageCircle
            },
            {
              step: '05',
              title: 'Confirm & Receive',
              desc: 'Approve proofs and pay via UPI/link in chat. Dispatched within 48 hours.',
              icon: Truck
            }
          ].map((st, i) => {
            const Icon = st.icon;
            return (
              <div
                key={i}
                className="relative p-5 rounded-2xl bg-white border border-[#E7DFC6] flex flex-col justify-between space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl font-black text-[#C85A32]">
                    {st.step}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#FAF7F2] border border-[#E7DFC6] flex items-center justify-center text-[#1E1C1A]">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#1E1C1A]">
                    {st.title}
                  </h3>
                  <p className="text-[11px] text-[#7A7268] mt-1 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-linear-to-b from-[#1E1C1A] to-[#121110] text-[#FAF7F2] p-8 sm:p-14 overflow-hidden shadow-2xl border border-white/10 text-center">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <span className="px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest bg-white/10 text-amber-300 border border-white/10">
              Hold Your Favorite Moments
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ready to make your memories real?
            </h2>

            <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
              Skip the screen. Turn that road trip, concert night, or couple portrait into physical prints you can touch and keep.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <WhatsAppOrderButton
                details={{
                  productName: 'Custom Memory Print Consultation',
                  category: 'Studio Order',
                  notes: 'Direct inquiry from homepage finale'
                }}
                label="Chat & Order on WhatsApp"
                size="lg"
                variant="glow"
                className="w-full sm:w-auto px-8 py-4"
              />

              {totalCount > 0 ? (
                <button
                  onClick={openBag}
                  className="w-full sm:w-auto px-6 py-4 rounded-full bg-white text-[#1E1C1A] font-bold text-xs tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C85A32]" />
                  <span>Open Order Bag ({totalCount})</span>
                </button>
              ) : (
                <Link
                  to="/custom"
                  className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs tracking-wide border border-white/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Open 3D Customizers</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                </Link>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/60">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                No mandatory login
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                Pay via WhatsApp after proof
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                100yr archival ink
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
