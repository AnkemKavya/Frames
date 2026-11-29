import React, { useState } from 'react';
import { 
  MessageCircle, 
  Mail, 
  ChevronDown, 
  Sparkles, 
  Send 
} from 'lucide-react';
import { WHATSAPP_CONFIG, generateWhatsAppInquiryLink } from '../config/whatsapp';
import { InstagramIcon } from '../components/Icons';

const FAQS = [
  {
    q: 'How does WhatsApp ordering work?',
    a: 'Simply choose or customize any product on the website and click "Order on WhatsApp". It opens WhatsApp with all your chosen dimensions, finishes, and quantities pre-filled. You then send your photo directly in the chat, where our studio team checks the resolution and confirms delivery details with you.'
  },
  {
    q: 'Why is there no online checkout or payment gateway?',
    a: 'Every print we craft is personal! You can collect multiple customized items (with uploaded photo previews) into your Order Bag, then click Order Everything on WhatsApp. Our studio verifies cropping, resolution, and confirms pricing before sending you UPI / payment instructions directly in chat.'
  },
  {
    q: 'What photo resolution do I need to send?',
    a: 'Photos taken on modern smartphones (iPhones, Pixels, Samsungs) or cameras look stunning! If a photo is slightly low-resolution or dark, our studio designers run AI super-resolution and contrast enhancement free of charge.'
  },
  {
    q: 'How long does printing and delivery take?',
    a: 'Prints are crafted in our studio within 24 to 48 hours. Express courier shipping takes 2 to 4 business days depending on your pincode. We send you the tracking link directly on WhatsApp.'
  },
  {
    q: 'Can you create split posters or custom dimensions not listed on the site?',
    a: 'Yes, absolutely! Just message us on WhatsApp with the wall dimensions or special requirements, and our bespoke atelier team will draft a custom split layout preview for you.'
  }
];

export const ContactPage: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [inquiryTopic, setInquiryTopic] = useState('Custom Print Advice');
  const [inquiryMessage, setInquiryMessage] = useState('');

  const handleCustomInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const link = generateWhatsAppInquiryLink(
      `${inquiryTopic}: "${inquiryMessage || 'I need help selecting prints'}"`
    );
    window.open(link, '_blank');
  };

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center justify-center gap-1.5">
          <MessageCircle className="w-4 h-4" /> We're Online & Ready
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A]">
          Get in Touch with FRAMES
        </h1>
        <p className="text-sm sm:text-base text-[#7A7268]">
          Have questions about sizing, framing, or photo quality? Connect with our studio print specialist directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Contact Channels & Studio Form (6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Main WhatsApp Card */}
          <div className="p-8 rounded-3xl bg-[#25D366]/10 border border-[#25D366]/30 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md">
                <MessageCircle className="w-6 h-6 fill-current" />
              </div>
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#128C7E] bg-white/70 px-2.5 py-0.5 rounded-full mb-1">
                  Fastest Response (Under 5 Mins)
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1E1C1A]">
                  Direct WhatsApp Studio
                </h3>
                <p className="text-xs text-[#524C44] mt-1">
                  Chat directly with our master printers. Send photos, get live previews, and place orders.
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-base font-bold text-[#1E1C1A]">
                {WHATSAPP_CONFIG.displayPhoneNumber}
              </p>
              <p className="text-xs text-[#7A7268] mt-0.5">
                {WHATSAPP_CONFIG.supportHours}
              </p>
            </div>

            <a
              href={generateWhatsAppInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Chat on WhatsApp Now</span>
            </a>
          </div>

          {/* Quick Contact Info Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-white border border-[#E7DFC6] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center shrink-0">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#8C827A] font-semibold">Instagram DM</p>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#1E1C1A] hover:text-[#C85A32]"
                >
                  {WHATSAPP_CONFIG.instagram}
                </a>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-[#E7DFC6] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#536B5C] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#8C827A] font-semibold">Studio Email</p>
                <a
                  href={`mailto:${WHATSAPP_CONFIG.email}`}
                  className="text-xs font-bold text-[#1E1C1A] hover:text-[#C85A32]"
                >
                  {WHATSAPP_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Fast WhatsApp Message Builder Form */}
          <div className="p-6 rounded-3xl bg-white border border-[#E7DFC6] shadow-sm">
            <h3 className="font-serif text-lg font-bold text-[#1E1C1A] mb-3">
              Send a Quick Inquiry to WhatsApp
            </h3>
            <form onSubmit={handleCustomInquiry} className="space-y-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1">
                  Topic
                </label>
                <select
                  value={inquiryTopic}
                  onChange={(e) => setInquiryTopic(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E7DFC6] bg-[#FAF7F2] text-[#1E1C1A]"
                >
                  <option value="Custom Print Advice">Custom Print Advice & Sizing</option>
                  <option value="Split Poster Query">Split Poster Layout Help</option>
                  <option value="Bulk Order">Bulk Gifting / Corporate Orders</option>
                  <option value="Delivery Tracking">Delivery Tracking Status</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1">
                  Your Question
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Can you frame a 12x18 photo in walnut wood?"
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-[#E7DFC6] bg-[#FAF7F2] focus:border-[#C85A32] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#1E1C1A] hover:bg-[#33302C] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send via WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

        {/* Right Column: FAQs Accordion (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] block mb-1">
              Common Questions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#E7DFC6] bg-white overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-[#1E1C1A] hover:text-[#C85A32] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8C827A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C85A32]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6E665C] leading-relaxed border-t border-[#FAF7F2]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Guarantee Box */}
          <div className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#E7DFC6] mt-8 text-center space-y-2">
            <Sparkles className="w-5 h-5 text-[#C85A32] mx-auto" />
            <h4 className="font-serif font-bold text-base text-[#1E1C1A]">
              100% Happiness Studio Guarantee
            </h4>
            <p className="text-xs text-[#7A7268] max-w-sm mx-auto leading-relaxed">
              If your print arrives damaged or the colors don't match our digital proof, we reprint and re-ship it immediately at zero cost.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
