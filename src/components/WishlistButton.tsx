import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import type { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

interface WishlistButtonProps {
  product: Product;
  className?: string;
  iconClassName?: string;
  showText?: boolean;
  text?: string;
  variant?: 'icon' | 'badge' | 'full';
}

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
}

const PARTICLE_COLORS = ['#C85A32', '#D9822B', '#E7DFC6', '#536B5C', '#1E1C1A'];

export const WishlistButton: React.FC<WishlistButtonProps> = ({
  product,
  className = '',
  iconClassName = 'w-4 h-4',
  showText = false,
  text,
  variant = 'icon'
}) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isInWishlist(product.id);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const willBeWishlisted = !wishlisted;
    if (willBeWishlisted) {
      // Generate 8 micro photo fragments/particles around heart
      const newParticles: Particle[] = Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
        const distance = 24 + Math.random() * 18;
        return {
          id: Math.random(),
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
          size: 4 + Math.random() * 4,
          rotation: Math.random() * 360
        };
      });
      setParticles(newParticles);
      setIsAnimating(true);
      setTimeout(() => {
        setParticles([]);
        setIsAnimating(false);
      }, 700);
    }

    const added = toggleWishlist(product);
    if (added) {
      showToast(`Saved "${product.name}" to your wishlist ♡`, 'wishlist');
    } else {
      showToast('Removed from wishlist', 'info');
    }
  };

  if (variant === 'full') {
    return (
      <button
        onClick={handleClick}
        className={`relative inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-semibold text-xs transition-all active:scale-95 ${
          wishlisted
            ? 'bg-[#C85A32]/10 text-[#C85A32] border border-[#C85A32]/30'
            : 'bg-[#FAF7F2] text-[#1E1C1A] border border-[#E7DFC6] hover:bg-[#F0ECE1]'
        } ${className}`}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
      >
        <motion.div
          animate={isAnimating ? { scale: [1, 1.45, 0.85, 1.15, 1] } : { scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative flex items-center justify-center"
        >
          <Heart
            className={`${iconClassName} transition-colors ${
              wishlisted ? 'fill-[#C85A32] text-[#C85A32]' : 'text-current'
            }`}
          />
          <AnimatePresence>
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{ x: p.x, y: p.y, scale: 1, opacity: 0, rotate: p.rotation }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="absolute pointer-events-none rounded-xs"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>
        <span>{text || (wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist')}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-[#1E1C1A] shadow-md backdrop-blur-md transition-all active:scale-90 ${className}`}
      aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
    >
      <motion.div
        animate={isAnimating ? { scale: [1, 1.45, 0.85, 1.15, 1] } : { scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative flex items-center justify-center"
      >
        <Heart
          className={`${iconClassName} transition-colors ${
            wishlisted
              ? 'fill-[#C85A32] text-[#C85A32]'
              : 'text-[#1E1C1A] hover:text-[#C85A32]'
          }`}
        />
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
              animate={{ x: p.x, y: p.y, scale: 1, opacity: 0, rotate: p.rotation }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="absolute pointer-events-none rounded-xs"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color
              }}
            />
          ))}
        </AnimatePresence>
      </motion.div>
      {showText && (
        <span className="ml-1.5 text-xs font-semibold">
          {wishlisted ? 'Saved' : 'Save'}
        </span>
      )}
    </button>
  );
};
