import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Heart,
  Search,
  MessageCircle,
  ChevronDown,
  Layers,
  Image as ImageIcon,
  Grid,
  Square,
  Scissors,
  Sparkles,
  Home,
  Compass,
  PlusCircle,
  ShoppingBag,
  Frame
} from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useOrderBag } from '../context/OrderBagContext';
import { generateWhatsAppInquiryLink } from '../config/whatsapp';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [customDropdownOpen, setCustomDropdownOpen] = useState(false);
  const location = useLocation();
  const { count: wishlistCount } = useWishlist();
  const { totalCount: bagCount, openBag } = useOrderBag();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const customizerLinks = [
    { name: 'Custom Wall Posters', path: '/custom/poster', icon: Frame, desc: 'Single, couple, quote & travel prints' },
    { name: 'Split Posters', path: '/custom/split-poster', icon: Layers, desc: '1 photo sliced in 2-4 panels' },
    { name: 'Custom Stickers', path: '/custom/stickers', icon: Scissors, desc: 'Waterproof & holographic vinyl' },
    { name: 'Retro Prints', path: '/custom/retro-prints', icon: ImageIcon, desc: 'Vintage Polaroid style prints' },
    { name: 'Mini Pocket Photos', path: '/custom/pocket-photos', icon: Grid, desc: 'Credit-card keepsake prints' },
    { name: 'Photobooth Strips', path: '/custom/photobooth', icon: Square, desc: 'Classic vertical 3 & 4-frame strips' },
    { name: 'Photo Frames', path: '/custom/frames', icon: Sparkles, desc: 'Handcrafted solid wood frames' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Studio Announcement Bar */}
      <div className="bg-[#1E1C1A] text-[#FAF7F2] text-[11px] md:text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-3 overflow-hidden">
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[#E7DFC6]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
          Studio Online • Upload & Preview Live
        </span>
        <span className="hidden sm:inline text-white/30">•</span>
        <span>Build Your Order Bag & Send Complete Order via WhatsApp</span>
        <span className="hidden md:inline text-white/30">•</span>
        <span className="hidden md:inline-flex items-center gap-1 text-[#E7DFC6]">
          ✨ No Login • Dispatched in 48 hrs
        </span>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-xs border-b border-[#E8E1D3]'
            : 'bg-[#FAF7F2] border-b border-[#EFE9DD]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#1E1C1A] text-[#FAF7F2] flex items-center justify-center font-serif text-lg font-bold shadow-md transition-transform group-hover:scale-105">
              F
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-black tracking-tight text-[#1E1C1A] leading-none">
                FRAMES
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8C827A] font-medium mt-0.5">
                Memory Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <Link
              to="/shop"
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                isActive('/shop')
                  ? 'bg-[#1E1C1A] text-white'
                  : 'text-[#2A2826] hover:bg-[#EFE9DD]'
              }`}
            >
              Shop
            </Link>

            {/* Custom Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => setCustomDropdownOpen(!customDropdownOpen)}
                onMouseEnter={() => setCustomDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                  location.pathname.startsWith('/custom')
                    ? 'bg-[#1E1C1A] text-white'
                    : 'text-[#2A2826] hover:bg-[#EFE9DD]'
                }`}
              >
                <span>Custom</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${customDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {customDropdownOpen && (
                <div
                  onMouseLeave={() => setCustomDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 w-80 bg-white rounded-3xl shadow-xl border border-[#E7DFC6] p-3 grid grid-cols-1 gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <div className="px-3 py-2 border-b border-[#F1ECE1] mb-1 flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C827A]">
                      Select Studio Customizer
                    </p>
                    <Link
                      to="/custom"
                      onClick={() => setCustomDropdownOpen(false)}
                      className="text-[11px] font-bold text-[#C85A32] hover:underline"
                    >
                      View All
                    </Link>
                  </div>
                  {customizerLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setCustomDropdownOpen(false)}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#FAF7F2] transition-colors group"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#F1ECE1] group-hover:bg-[#C85A32] group-hover:text-white text-[#1E1C1A] flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#8C827A] line-clamp-1">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/collections"
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                isActive('/collections')
                  ? 'bg-[#1E1C1A] text-white'
                  : 'text-[#2A2826] hover:bg-[#EFE9DD]'
              }`}
            >
              Collections
            </Link>

            <Link
              to="/about"
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                isActive('/about')
                  ? 'bg-[#1E1C1A] text-white'
                  : 'text-[#2A2826] hover:bg-[#EFE9DD]'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                isActive('/contact')
                  ? 'bg-[#1E1C1A] text-white'
                  : 'text-[#2A2826] hover:bg-[#EFE9DD]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Controls: Search | Wishlist | Order Bag | WhatsApp */}
          <div className="flex items-center gap-1.5 md:gap-2.5">
            <button
              onClick={onOpenSearch}
              aria-label="Search prints and custom options"
              className="p-2.5 rounded-full hover:bg-[#EFE9DD] text-[#1E1C1A] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-5 h-5 text-[#2A2826]" />
              <span className="hidden xl:inline text-xs font-medium text-[#7A7268] bg-[#EFE9DD] px-2 py-0.5 rounded-md">
                ⌘K
              </span>
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2.5 rounded-full hover:bg-[#EFE9DD] text-[#1E1C1A] transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlistCount > 0 ? 'fill-[#C85A32] text-[#C85A32]' : 'text-[#2A2826]'
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-[#C85A32] text-white text-[10px] font-bold flex items-center justify-center px-1 shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Order Bag Drawer Trigger */}
            <button
              onClick={openBag}
              aria-label="Open Order Bag"
              className="relative p-2.5 rounded-full hover:bg-[#EFE9DD] text-[#1E1C1A] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-[#1E1C1A]" />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-[#1E1C1A] text-white text-[10px] font-bold flex items-center justify-center px-1 shadow-xs">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Direct WhatsApp Button on Desktop */}
            <a
              href={generateWhatsAppInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebd59] text-white text-xs md:text-sm font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar: Home | Shop | Create | Wishlist | Order Bag | WhatsApp */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#E8E1D3] py-2 px-1.5 shadow-lg">
        <div className="grid grid-cols-6 items-center justify-items-center">
          
          <Link
            to="/"
            className={`flex flex-col items-center gap-0.5 py-1 transition-colors ${
              location.pathname === '/' ? 'text-[#C85A32]' : 'text-[#7A7268]'
            }`}
          >
            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[9px] font-semibold">Home</span>
          </Link>

          <Link
            to="/shop"
            className={`flex flex-col items-center gap-0.5 py-1 transition-colors ${
              location.pathname.startsWith('/shop') ? 'text-[#C85A32]' : 'text-[#7A7268]'
            }`}
          >
            <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[9px] font-semibold">Shop</span>
          </Link>

          <Link
            to="/custom"
            className="flex flex-col items-center -mt-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-[#1E1C1A] text-[#FAF7F2] shadow-md flex items-center justify-center transition-transform active:scale-95 border-2 border-white">
              <PlusCircle className="w-5 h-5 text-[#D9822B]" />
            </div>
            <span className="text-[9px] font-bold text-[#1E1C1A] mt-0.5">Create</span>
          </Link>

          <Link
            to="/wishlist"
            className={`relative flex flex-col items-center gap-0.5 py-1 transition-colors ${
              location.pathname === '/wishlist' ? 'text-[#C85A32]' : 'text-[#7A7268]'
            }`}
          >
            <div className="relative">
              <Heart
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  wishlistCount > 0 ? 'fill-[#C85A32] text-[#C85A32]' : 'text-[#7A7268]'
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-[#C85A32] text-white text-[8px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span className="text-[9px] font-semibold">Wishlist</span>
          </Link>

          <button
            onClick={openBag}
            className={`relative flex flex-col items-center gap-0.5 py-1 transition-colors ${
              location.pathname === '/order-bag' ? 'text-[#C85A32]' : 'text-[#1E1C1A]'
            }`}
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-[#1E1C1A] text-white text-[8px] font-bold flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </div>
            <span className="text-[9px] font-semibold">Order Bag</span>
          </button>

          <a
            href={generateWhatsAppInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 py-1 text-[#25D366]"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span className="text-[9px] font-bold">WhatsApp</span>
          </a>

        </div>
      </nav>
    </>
  );
};
