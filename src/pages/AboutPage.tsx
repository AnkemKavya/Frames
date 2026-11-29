import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { generateWhatsAppInquiryLink } from '../config/whatsapp';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-16 md:space-y-24">
      
      {/* Hero Manifesto */}
      <div className="text-center space-y-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> The Story of FRAMES
        </span>

        <h1 className="font-serif text-3xl sm:text-6xl font-black text-[#1E1C1A] leading-tight">
          We take what lives on your screen and turn it into something real.
        </h1>

        <p className="font-serif italic text-lg sm:text-2xl text-[#8E5A44] max-w-2xl mx-auto">
          "Turn your memories into something you can hold."
        </p>

        <p className="text-sm sm:text-base text-[#6E665C] leading-relaxed max-w-3xl mx-auto">
          In an era where thousands of laughter-filled road trips, goofy inside jokes, and candid golden hours get buried beneath endless algorithmic feeds, FRAMES was born to rescue them. We believe the photographs you love deserve weight, paper texture, and a permanent place in your physical world.
        </p>
      </div>

      {/* Visual Collage */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl overflow-hidden shadow-frame aspect-4/5 bg-[#F3EDE2]">
          <img
            src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80"
            alt="Studio printing"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-3xl overflow-hidden shadow-frame aspect-4/5 bg-[#F3EDE2] md:-translate-y-6">
          <img
            src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80"
            alt="Physical prints"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-3xl overflow-hidden shadow-frame aspect-4/5 bg-[#F3EDE2]">
          <img
            src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80"
            alt="Gallery wall room"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Philosophy Pillars */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7DFC6] shadow-sm space-y-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E1C1A]">
            Why we do things differently
          </h2>
          <p className="text-sm text-[#7A7268] mt-2">
            No mandatory logins or impersonal gateways. Just physical artistry, custom previews, and personal WhatsApp care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1E1C1A]">Tactile Nostalgia</h3>
            <p className="text-xs text-[#6E665C] leading-relaxed">
              Real 300 GSM archival velvet paper, solid New Zealand timber, and vintage film borders that make you pause and smile whenever you walk by.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#536B5C] flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1E1C1A]">Personal WhatsApp Care</h3>
            <p className="text-xs text-[#6E665C] leading-relaxed">
              Build your multi-item Order Bag, attach uploaded image preview links, and chat directly with our studio specialist who verifies framing before payment via UPI.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#D9822B] flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1E1C1A]">Archival Longevity</h3>
            <p className="text-xs text-[#6E665C] leading-relaxed">
              We use 12-color giclée pigment printing that is laboratory-tested to resist UV fading for over 100 years. Your memories outlive every phone upgrade.
            </p>
          </div>
        </div>
      </div>

      {/* Closing CTA */}
      <div className="text-center space-y-4 pt-4">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
          Ready to hold your memories?
        </h3>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/shop"
            className="px-8 py-3.5 rounded-full bg-[#1E1C1A] text-white font-bold text-xs sm:text-sm hover:bg-[#33302C] transition-colors flex items-center gap-2"
          >
            <span>Explore All Formats</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={generateWhatsAppInquiryLink('Studio Story / Custom Project')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs sm:text-sm hover:bg-[#1ebd59] transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
};
