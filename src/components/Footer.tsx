import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Heart, 
  Mail, 
  ShieldCheck, 
  Truck, 
  Palette 
} from 'lucide-react';
import { WHATSAPP_CONFIG, generateWhatsAppInquiryLink } from '../config/whatsapp';
import { InstagramIcon } from './Icons';

const CURRENT_YEAR = 2026;

export const Footer = () => {
  return (
    <footer className="bg-[#181615] text-[#FAF7F2] pt-16 pb-28 md:pb-16 border-t border-[#2A2826]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Studio WhatsApp Help Banner */}
        <div className="bg-[#23201E] rounded-3xl p-6 md:p-8 border border-[#3A3633] mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold font-serif text-white">
                Unsure which photo or size fits best?
              </h3>
              <p className="text-xs md:text-sm text-[#A89F93] mt-0.5">
                Send your photos to our WhatsApp studio team for free crop suggestions and mockup previews.
              </p>
            </div>
          </div>
          <a
            href={generateWhatsAppInquiryLink('Free Photo Mockup Consultation')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebd59] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            Chat with Studio Specialist
          </a>
        </div>

        {/* Brand Promise Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-[#2E2A27] mb-12">
          <div className="flex items-start gap-3">
            <Palette className="w-5 h-5 text-[#D9822B] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">300 GSM Archival</h4>
              <p className="text-xs text-[#9E9589] mt-0.5">Heavy museum cotton paper that won't curl or fade.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#536B5C] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Color Guarantee</h4>
              <p className="text-xs text-[#9E9589] mt-0.5">Studio-calibrated 12-color pigment giclée printing.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">48h Dispatch</h4>
              <p className="text-xs text-[#9E9589] mt-0.5">Handcrafted, inspected, and shipped in armored tubes.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">WhatsApp Ordering</h4>
              <p className="text-xs text-[#9E9589] mt-0.5">Prepare your Order Bag and settle payments cleanly on WhatsApp.</p>
            </div>
          </div>
        </div>

        {/* 4-Column Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Col 1: Brand Info & Manifesto */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white text-[#1E1C1A] flex items-center justify-center font-serif text-base font-bold">
                F
              </div>
              <span className="font-serif text-2xl font-black text-white tracking-tight">
                FRAMES
              </span>
            </Link>

            <p className="font-serif italic text-lg text-[#E7DFC6] mb-3">
              "Turn your memories into something you can hold."
            </p>

            <p className="text-xs text-[#A89F93] leading-relaxed max-w-sm mb-6">
              A digital creative memory-printing studio bridging physical nostalgia and modern craftsmanship. We turn your camera roll candids into tactile wall art, retro prints, and stickers.
            </p>

            <div className="flex items-center gap-3 text-sm text-[#A89F93]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2A2826] hover:bg-[#C85A32] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={generateWhatsAppInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2A2826] hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${WHATSAPP_CONFIG.email}`}
                className="w-9 h-9 rounded-full bg-[#2A2826] hover:bg-[#D9822B] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Studio Customizers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Customizers
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A89F93]">
              <li>
                <Link to="/custom/poster" className="hover:text-white transition-colors">
                  Custom Wall Posters
                </Link>
              </li>
              <li>
                <Link to="/custom/split-poster" className="hover:text-white transition-colors">
                  Split Poster (2-4 Panels)
                </Link>
              </li>
              <li>
                <Link to="/custom/stickers" className="hover:text-white transition-colors">
                  Custom Stickers & Sheets
                </Link>
              </li>
              <li>
                <Link to="/custom/retro-prints" className="hover:text-white transition-colors">
                  Retro Prints & Polaroid Style
                </Link>
              </li>
              <li>
                <Link to="/custom/pocket-photos" className="hover:text-white transition-colors">
                  Mini Pocket Photos (Wallet)
                </Link>
              </li>
              <li>
                <Link to="/custom/photobooth" className="hover:text-white transition-colors">
                  Photobooth Strips
                </Link>
              </li>
              <li>
                <Link to="/custom/frames" className="hover:text-white transition-colors">
                  Solid Wood Photo Frames
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Shop & Curations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Shop & Vibes
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A89F93]">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?category=posters" className="hover:text-white transition-colors">
                  Wall Posters
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-white transition-colors">
                  Curated Collections
                </Link>
              </li>
              <li>
                <Link to="/shop?collection=couples" className="hover:text-white transition-colors">
                  For Couples
                </Link>
              </li>
              <li>
                <Link to="/shop?collection=travel" className="hover:text-white transition-colors">
                  Travel Horizons
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#C85A32]" />
                  Your Wishlist
                </Link>
              </li>
              <li>
                <Link to="/order-bag" className="hover:text-white transition-colors">
                  Order Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Info & WhatsApp */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Studio & Orders
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A89F93]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & FAQs
                </Link>
              </li>
              <li className="pt-2">
                <span className="block text-[11px] text-[#6E665C]">Direct WhatsApp:</span>
                <a
                  href={generateWhatsAppInquiryLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#25D366] font-semibold transition-colors flex items-center gap-1 mt-0.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                  {WHATSAPP_CONFIG.displayPhoneNumber}
                </a>
              </li>
              <li>
                <span className="block text-[11px] text-[#6E665C]">Studio Hours:</span>
                <span className="text-xs text-[#FAF7F2]">{WHATSAPP_CONFIG.supportHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & No-Cart Guarantee */}
        <div className="pt-8 border-t border-[#262321] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7268]">
          <p>
            © {CURRENT_YEAR} FRAMES Memory Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#25D366]" />
            <span>Zero payment gateways required • Direct WhatsApp ordering</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
