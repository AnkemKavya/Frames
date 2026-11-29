import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgTone?: 'cream' | 'white' | 'beige' | 'charcoal' | 'retro-yellow' | 'lavender';
  backgroundTone?: 'cream' | 'white' | 'beige' | 'charcoal' | 'retro-yellow' | 'lavender';
  delay?: number;
}

const BG_TONES = {
  cream: 'bg-[#FAF7F2] text-[#1E1C1A]',
  white: 'bg-white text-[#1E1C1A]',
  beige: 'bg-[#F2ECE1] text-[#1E1C1A]',
  charcoal: 'bg-[#181615] text-[#FAF7F2]',
  'retro-yellow': 'bg-[#F7F1DF] text-[#1E1C1A]',
  lavender: 'bg-[#F4F0F8] text-[#1E1C1A]'
};

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  id,
  bgTone,
  backgroundTone,
  delay = 0
}) => {
  const shouldReduceMotion = useReducedMotion();
  const activeTone = bgTone || backgroundTone || 'cream';

  return (
    <motion.section
      id={id}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`relative transition-colors duration-700 ${BG_TONES[activeTone]} ${className}`}
    >
      {children}
    </motion.section>
  );
};
