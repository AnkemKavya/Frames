import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ShoppingBag, MessageCircle } from 'lucide-react';
import type { Product } from '../types';
import { WishlistButton } from './WishlistButton';
import { useOrderBag } from '../context/OrderBagContext';
import { useToast } from '../context/ToastContext';
import { generateWhatsAppOrderLink } from '../config/whatsapp';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      x: ((y - centerY) / centerY) * -5,
      y: ((x - centerX) / centerX) * 5
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleQuickAddToBag = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      productName: product.name,
      category: product.categoryLabel,
      thumbnail: product.images[0],
      size: product.sizes?.[0]?.name,
      frame: product.frames?.[0]?.name,
      paperFinish: product.finishes?.[0]?.name,
      unitPrice: product.startingPrice,
      quantity: 1,
      customizerRoute: product.customizerRoute
    });
    showToast(`Added "${product.name}" to your Order Bag`, 'success');
    openBag();
  };

  const whatsAppUrl = generateWhatsAppOrderLink({
    productName: product.name,
    category: product.categoryLabel,
    size: product.sizes?.[0]?.name,
    estimatedPrice: product.startingPrice
  });

  // Subtle alternating physical card angle for lively editorial shelf feel
  const subtleOffset = index % 2 === 0 ? -0.6 : 0.6;

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
      }}
      className="group relative flex flex-col bg-white rounded-3xl overflow-visible border border-[#EBE5D8] hover:border-[#D5CEBE] shadow-xs hover:shadow-float transition-shadow duration-300"
    >
      {/* Floating / Slightly Overlapping Physical Specimen Frame */}
      <div className="relative px-3 pt-3">
        <div
          className="relative aspect-4/5 overflow-hidden rounded-2xl bg-[#F6F2EA] shadow-md -mt-4 group-hover:-mt-5 transition-all duration-300 border border-[#E7DFC6]"
          style={{ transform: `rotate(${subtleOffset}deg)` }}
        >
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
              loading="lazy"
            />
          </Link>

          <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/45 via-transparent to-black/10 opacity-60 group-hover:opacity-40 transition-opacity" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {product.bestSeller && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#1E1C1A]/90 text-[#FAF7F2] backdrop-blur-md flex items-center gap-1 shadow-xs">
                <Sparkles className="w-3 h-3 text-[#D9822B]" />
                Bestseller
              </span>
            )}
            {product.badges && product.badges.includes('Trending') && !product.bestSeller && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#C85A32] text-white backdrop-blur-md shadow-xs">
                Trending
              </span>
            )}
          </div>

          {/* Wishlist Button with Animated Heart Burst */}
          <div className="absolute top-3 right-3 z-10">
            <WishlistButton product={product} variant="icon" />
          </div>

          {/* Bottom quick inspect badge */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white/90 text-[11px] pointer-events-none opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
            <span className="backdrop-blur-md bg-black/45 px-2.5 py-0.5 rounded-full font-medium truncate">
              {product.categoryLabel}
            </span>
            <span className="backdrop-blur-md bg-black/45 px-2.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
              Details <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="p-4 md:p-5 flex flex-col flex-1 justify-between bg-white rounded-b-3xl">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C827A]">
              {product.categoryLabel}
            </span>
            <span className="text-[11px] font-semibold text-[#536B5C] bg-[#536B5C]/10 px-2 py-0.5 rounded-full">
              ★ {product.rating}
            </span>
          </div>

          <Link to={`/product/${product.id}`} className="block group-hover:text-[#C85A32] transition-colors">
            <h3 className="font-serif font-bold text-base md:text-lg text-[#1E1C1A] line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-[#7A7268] line-clamp-2 mt-1 leading-relaxed">
            {product.subtitle}
          </p>
        </div>

        {/* Price & Actions: Customize + Order Bag + Direct WhatsApp */}
        <div className="pt-3.5 mt-3.5 border-t border-[#F1ECE1]">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-[10px] text-[#8C827A] block">Starting from</span>
              <span className="text-lg font-extrabold text-[#1E1C1A]">
                ₹{product.startingPrice}
              </span>
            </div>
            <span className="text-[10px] font-semibold text-[#536B5C] bg-[#FAF7F2] border border-[#E7DFC6] px-2 py-0.5 rounded-full">
              Upload & Preview
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to={product.customizerRoute || `/product/${product.id}`}
              className="flex-1 py-2.5 px-2.5 rounded-xl text-center text-xs font-semibold bg-[#FAF7F2] hover:bg-[#EAE4D7] text-[#1E1C1A] border border-[#E7DFC6] transition-all flex items-center justify-center"
            >
              Customize
            </Link>

            <button
              onClick={handleQuickAddToBag}
              className="flex-1 py-2.5 px-2.5 rounded-xl text-center text-xs font-bold bg-[#1E1C1A] hover:bg-[#33302C] text-white transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
              title="Add to Order Bag"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>+ Bag</span>
            </button>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} on WhatsApp`}
              title="Order directly on WhatsApp"
              className="p-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-xs transition-all active:scale-95 flex items-center justify-center shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
