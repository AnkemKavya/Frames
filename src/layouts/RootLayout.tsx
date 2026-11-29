import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SearchModal } from '../components/SearchModal';
import { OrderBagDrawer } from '../components/OrderBagDrawer';
import { ScrollToTop } from '../components/ScrollToTop';
import { MessageCircle } from 'lucide-react';
import { generateWhatsAppInquiryLink } from '../config/whatsapp';

export const RootLayout: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2] text-[#1E1C1A]">
      <ScrollToTop />
      
      {/* Global Navbar */}
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      {/* Global Search Dialog */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Global Order Bag Slide-over Drawer */}
      <OrderBagDrawer />

      {/* Main Content Area */}
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>

      {/* Global Floating WhatsApp Pill on Desktop (Bottom Right) */}
      <aside 
        aria-label="Direct WhatsApp Order Assistance"
        className="hidden md:flex fixed bottom-6 right-6 z-30 items-center gap-2 group"
      >
        <a
          href={generateWhatsAppInquiryLink('General Help & Mockup Request')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group-hover:pr-5"
          title="Direct WhatsApp Order Assistance"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 fill-current" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full animate-ping" />
            </span>
          </div>
          <span className="text-xs font-bold tracking-wide">
            Order on WhatsApp
          </span>
        </a>
      </aside>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
