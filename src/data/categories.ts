import type { CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'posters',
    title: 'Posters',
    subtitle: 'Single, couple, quote & travel prints',
    description: 'Museum-grade 300 GSM matte art paper prints designed to become the centerpiece of your room.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/poster',
    tagline: 'Bold. Expressive. Timeless.'
  },
  {
    id: 'split-posters',
    title: 'Split Posters',
    subtitle: '2, 3, or 4 panel wall sets',
    description: 'Slice one panoramic memory seamlessly across multiple museum frames for dramatic wall scale.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/split-poster',
    tagline: 'One memory. More ways to see it.'
  },
  {
    id: 'stickers',
    title: 'Stickers',
    subtitle: 'Sheets, laptop & phone decals',
    description: 'Weatherproof vinyl stickers with holographic, matte, and glossy finishes for laptops, bottles, and cases.',
    image: 'https://images.unsplash.com/photo-1589384267710-7a25be1595fb?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/stickers',
    tagline: 'Stick your vibe everywhere.'
  },
  {
    id: 'retro-prints',
    title: 'Retro Prints',
    subtitle: 'Polaroid-style & date-stamp prints',
    description: 'Nostalgic white-border photo prints with authentic film grain, custom handwritten captions, and date stamps.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/retro-prints',
    tagline: 'Golden hour in your hands.'
  },
  {
    id: 'pocket-photos',
    title: 'Mini Pocket Photos',
    subtitle: 'Tiny prints for wallets & cases',
    description: 'Credit-card sized keepsake photos perfect for wallet slips, phone cases, and journal scrapbooks.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/pocket-photos',
    tagline: 'Carry your people with you.'
  },
  {
    id: 'photobooth',
    title: 'Photobooth Strips',
    subtitle: '3-shot & 4-shot vertical strips',
    description: 'Iconic 3-shot and 4-shot retro photo strips capturing sequential smiles, silly faces, and pure candid moments.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/photobooth',
    tagline: '4 frames of pure memories.'
  },
  {
    id: 'frames',
    title: 'Frames',
    subtitle: 'Single, collage & gallery walls',
    description: 'Solid natural pinewood, smoked walnut, and collage frames with shatterproof acrylic glass and archival mats.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    customizerRoute: '/custom/frames',
    tagline: 'Give your story a home.'
  }
];
