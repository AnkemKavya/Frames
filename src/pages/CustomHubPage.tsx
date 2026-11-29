import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { WhatsAppOrderButton } from '../components/WhatsAppOrderButton';

interface CustomizerCard {
  id: string;
  title: string;
  subtitle: string;
  path: string;
  image: string;
  specs: string[];
  startingPrice: number;
  badge: string;
}

const CUSTOMIZERS: CustomizerCard[] = [
  {
    id: 'poster',
    title: 'Custom Wall Posters',
    subtitle: 'Editorial photo posters, quote layouts, couple prints, and travel coordinate typography on archival rag.',
    path: '/custom/poster',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    specs: ['A4, A3, A2 & Square', 'Quote & Film Layouts', 'Optional Solid Wood Frame'],
    startingPrice: 449,
    badge: 'Studio Choice'
  },
  {
    id: 'split-poster',
    title: 'Split Poster Studio',
    subtitle: 'Divide a single high-res memory across 2, 3, or 4 expansive framed archival panels.',
    path: '/custom/split-poster',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    specs: ['2, 3, or 4 Panels', 'Museum Archival Rag', 'Alignment Guides Included'],
    startingPrice: 1499,
    badge: 'Popular'
  },
  {
    id: 'stickers',
    title: 'Custom Stickers & Sheets',
    subtitle: 'Die-cut, kiss-cut, and holographic finish waterproof vinyl stickers for laptops and phone cases.',
    path: '/custom/stickers',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    specs: ['Die-Cut or Sheet', '100% Waterproof Vinyl', 'Zero Residue Adhesive'],
    startingPrice: 349,
    badge: 'Holographic'
  },
  {
    id: 'retro-prints',
    title: 'Retro Polaroid-Style Prints',
    subtitle: 'Nostalgic square prints with authentic film borders, textured paper, and custom date stamps.',
    path: '/custom/retro-prints',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    specs: ['350 GSM Cotton Paper', 'Custom Date Stamps', 'Gift Envelope Included'],
    startingPrice: 399,
    badge: 'Nostalgic'
  },
  {
    id: 'pocket-photos',
    title: 'Mini Pocket Photos',
    subtitle: 'Credit-card-sized velvet soft-touch prints designed for wallets and transparent phone cases.',
    path: '/custom/pocket-photos',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    specs: ['2.1 x 3.4 in Wallet Size', 'Velvet Soft-Touch', 'Pack of 15 or 30'],
    startingPrice: 299,
    badge: 'Everyday Carry'
  },
  {
    id: 'photobooth',
    title: 'Photobooth 4-Cut Strips',
    subtitle: 'Classic photo-booth style 4-panel vertical reels with vintage borders and date stamps.',
    path: '/custom/photobooth',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    specs: ['4 Photo Sequence', 'Sprocket Film Borders', 'Matte or Glossy Finish'],
    startingPrice: 279,
    badge: 'Trending'
  },
  {
    id: 'frames',
    title: 'Handcrafted Photo Frames',
    subtitle: 'Sustainably harvested solid ash and oak timber frames with shatterproof acrylic glass.',
    path: '/custom/frames',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    specs: ['Solid Ash & Oak', 'Acid-free Bevel Mat', 'Ready-to-Hang Hardware'],
    startingPrice: 1299,
    badge: 'Artisan Wood'
  }
];

export const CustomHubPage: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> The 3D Studio Workshop
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A]">
          Choose Your Customizer
        </h1>
        <p className="text-sm sm:text-base text-[#7A7268]">
          Select any format below to launch its dedicated real-time preview studio, configure finishes, and place your order directly via WhatsApp.
        </p>
      </div>

      {/* Customizer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CUSTOMIZERS.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-3xl overflow-hidden bg-white border border-[#E7DFC6] hover:border-[#D5CEBE] shadow-xs hover:shadow-float transition-all duration-300 flex flex-col justify-between"
          >
            {/* Visual Header */}
            <div className="relative aspect-4/3 overflow-hidden bg-[#F6F2EA]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-80" />

              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold bg-white/95 text-[#1E1C1A] backdrop-blur-md shadow-xs">
                {item.badge}
              </span>

              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-[11px] text-white/80 block">Starting from</span>
                <span className="text-xl font-black">₹{item.startingPrice}</span>
              </div>
            </div>

            {/* Description & Specs */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#7A7268] leading-relaxed">
                  {item.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {item.specs.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-0.5 rounded-md bg-[#FAF7F2] text-[#5C4533] text-[10px] font-medium border border-[#E7DFC6]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-[#F1ECE1] flex items-center gap-3">
                <Link
                  to={item.path}
                  className="flex-1 py-3 px-4 rounded-xl text-center text-xs font-bold bg-[#1E1C1A] hover:bg-[#33302C] text-white shadow-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Launch Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <WhatsAppOrderButton
                  details={{
                    productName: item.title,
                    category: 'Custom Studio Order',
                    estimatedPrice: item.startingPrice
                  }}
                  label="WhatsApp"
                  size="sm"
                  variant="subtle"
                  className="!rounded-xl py-3"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
