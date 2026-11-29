import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MotionTextProps {
  children: string;
  className?: string;
  el?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  stagger?: number;
  delay?: number;
  by?: 'words' | 'characters' | 'lines';
}

export const MotionText: React.FC<MotionTextProps> = ({
  children,
  className = '',
  el = 'h2',
  stagger = 0.04,
  delay = 0,
  by = 'words'
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const Component = el;
    return <Component className={className}>{children}</Component>;
  }

  const items = by === 'characters'
    ? Array.from(children)
    : children.split(by === 'lines' ? '\n' : ' ');

  const Component = motion[el] as any;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10%' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}
    >
      {items.map((item, index) => (
        <span key={index} className="inline-block overflow-hidden pb-[0.1em]">
          <motion.span
            variants={{
              hidden: { y: '105%', opacity: 0, rotateZ: 3 },
              visible: {
                y: '0%',
                opacity: 1,
                rotateZ: 0,
                transition: {
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1]
                }
              }
            }}
            className="inline-block"
          >
            {item}
            {by === 'characters' && item === ' ' ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Component>
  );
};
