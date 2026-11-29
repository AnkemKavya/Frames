import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'custom-couple-poster',
    name: 'Custom Couple Poster',
    subtitle: 'Editorial portrait on 300 GSM archival art paper',
    category: 'posters',
    categoryLabel: 'Posters',
    startingPrice: 499,
    description: 'Transform your favorite candid photo into a minimalist gallery-style portrait poster with optional title, coordinates, and date.',
    longDescription: 'Printed on ultra-heavy 300 GSM velvet matte fine-art paper using 12-color archival pigment inks. Won’t fade for over 100 years. Choose your preferred size and frame finish, upload your photo, and our studio design team will adjust lighting and contrast for the crispest print.',
    images: [
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/poster',
    badges: ['Bestseller', 'Staff Pick'],
    features: [
      '300 GSM Archival Velvet Matte Paper',
      '12-color high-definition giclée print',
      'Optional custom caption, date, or song wave',
      'Available with or without solid wooden frame'
    ],
    sizes: [
      { id: 'a4', name: 'A4 (8.3 × 11.7 in)', priceModifier: 0 },
      { id: 'a3', name: 'A3 (11.7 × 16.5 in)', priceModifier: 250 },
      { id: 'a2', name: 'A2 (16.5 × 23.4 in)', priceModifier: 550 },
      { id: 'sq-12', name: 'Square 12 × 12 in', priceModifier: 200 }
    ],
    frames: [
      { id: 'no-frame', name: 'Print Only (No Frame)', priceModifier: 0 },
      { id: 'black-wood', name: 'Sleek Matte Black Wood', priceModifier: 350 },
      { id: 'oak-wood', name: 'Natural Oak Pinewood', priceModifier: 400 },
      { id: 'walnut-wood', name: 'Warm Walnut Finish', priceModifier: 420 },
      { id: 'white-wood', name: 'Minimalist Ivory White', priceModifier: 350 }
    ],
    finishes: [
      { id: 'matte', name: 'Museum Matte', priceModifier: 0 },
      { id: 'luster', name: 'Fine Luster Pearl', priceModifier: 50 },
      { id: 'textured', name: 'Textured Cotton Rag', priceModifier: 120 }
    ],
    collections: ['couples', 'couple-memories', 'room-decor', 'memory-wall', 'birthday'],
    bestSeller: true,
    rating: 4.9,
    reviewCount: 312
  },
  {
    id: 'split-poster-triptych',
    name: 'Multi-Panel Split Poster',
    subtitle: '1 photo sliced seamlessly across 2, 3, or 4 panels',
    category: 'split-posters',
    categoryLabel: 'Split Posters',
    startingPrice: 899,
    description: 'Break one panoramic memory or dramatic portrait across multiple museum frames. The ultimate statement piece for living rooms and headboards.',
    longDescription: 'Our precision image-split workflow ensures zero pixel distortion across frame margins. Each panel is individually printed and matted so when hung 1-2 inches apart, your wall creates an architectural triptych window effect.',
    images: [
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/split-poster',
    badges: ['Iconic 3D', 'Trending'],
    features: [
      'Continuous alignment with border bleed compensation',
      'Choose 2, 3, or 4 equal panels',
      'Includes hanging spacing template guide',
      'Ultra-dense archival pigment printing'
    ],
    sizes: [
      { id: 'duo-a4', name: '2 Panels (A4 each)', priceModifier: 0 },
      { id: 'trio-a4', name: '3 Panels (A4 each)', priceModifier: 350 },
      { id: 'trio-a3', name: '3 Panels (A3 each)', priceModifier: 850 },
      { id: 'quad-a4', name: '4 Panels (A4 each)', priceModifier: 650 }
    ],
    frames: [
      { id: 'black-frames', name: 'Matching Matte Black Set', priceModifier: 600 },
      { id: 'oak-frames', name: 'Matching Natural Oak Set', priceModifier: 700 },
      { id: 'prints-only', name: 'Prints Only (Unframed)', priceModifier: 0 }
    ],
    collections: ['travel', 'travel-days', 'room-decor', 'memory-wall', 'couples', 'couple-memories'],
    bestSeller: true,
    rating: 5.0,
    reviewCount: 184
  },
  {
    id: 'custom-sticker-sheet',
    name: 'Custom Vinyl Sticker Sheet',
    subtitle: 'A5 / A4 die-cut & kiss-cut personalized stickers',
    category: 'stickers',
    categoryLabel: 'Stickers',
    startingPrice: 199,
    description: 'Turn your friends’ faces, inside jokes, pets, or travel snaps into high-grade waterproof vinyl stickers with custom peel outlines.',
    longDescription: 'Laminated with scratch-resistant, water-resistant, and UV-resistant film. Stick them on MacBooks, water flasks, phone cases, skateboards, or suitcases without fear of residue or fading.',
    images: [
      'https://images.unsplash.com/photo-1589384267710-7a25be1595fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/stickers',
    badges: ['Waterproof', 'Gen-Z Pick'],
    features: [
      'Precision kiss-cut peel lines',
      '100% waterproof & dishwasher safe vinyl',
      'Holographic rainbow sheen option',
      'Zero residue adhesive removal'
    ],
    sizes: [
      { id: 'sheet-a5', name: 'A5 Sheet (8-12 mini stickers)', priceModifier: 0 },
      { id: 'sheet-a4', name: 'A4 Sheet (16-24 stickers)', priceModifier: 150 },
      { id: 'diecut-10', name: 'Pack of 10 Individual Die-Cut Singles', priceModifier: 120 }
    ],
    finishes: [
      { id: 'matte-vinyl', name: 'Smooth Matte Vinyl', priceModifier: 0 },
      { id: 'glossy-vinyl', name: 'Vibrant Gloss Vinyl', priceModifier: 20 },
      { id: 'holographic', name: 'Prismatic Holographic', priceModifier: 80 },
      { id: 'glitter', name: 'Shimmering Glitter Star', priceModifier: 90 }
    ],
    collections: ['best-friends', 'best-friend-energy', 'retro-vibes', 'retro-summer', 'birthday', 'everyday-moments'],
    bestSeller: true,
    rating: 4.8,
    reviewCount: 420
  },
  {
    id: 'retro-photo-set',
    name: 'Retro Prints Box (Set of 20)',
    subtitle: 'Polaroid-style vintage prints with captions & dates',
    category: 'retro-prints',
    categoryLabel: 'Retro Prints',
    startingPrice: 349,
    description: 'Authentic 3.5 × 4.2 inch Polaroid-proportioned prints on heavy photographic board. Add custom handwritten-style captions and memorable dates.',
    longDescription: 'Nothing compares to holding physical photos. Each print features our signature warm analog color profile, soft film grain, and crisp white bottom borders. Comes packaged in our embossed craft keepsake envelope.',
    images: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/retro-prints',
    badges: ['Nostalgic', 'Gift Ready'],
    features: [
      'Authentic vintage Polaroid proportions',
      '350 GSM satin-touch cardstock',
      'Custom bottom caption & date stamping',
      'Includes string & 10 mini wooden clothespins'
    ],
    sizes: [
      { id: 'set-10', name: 'Pack of 10 Prints', priceModifier: -100 },
      { id: 'set-20', name: 'Pack of 20 Prints (Most Popular)', priceModifier: 0 },
      { id: 'set-35', name: 'Pack of 35 Prints + Display Stand', priceModifier: 220 },
      { id: 'set-50', name: 'Curated Box of 50 Prints', priceModifier: 450 }
    ],
    finishes: [
      { id: 'warm-film', name: 'Warm Analog Film Tone', priceModifier: 0 },
      { id: 'bw-noir', name: 'Vintage Black & White', priceModifier: 0 },
      { id: 'true-color', name: 'Original True Colors', priceModifier: 0 }
    ],
    collections: ['retro-vibes', 'retro-summer', 'couples', 'couple-memories', 'best-friends', 'best-friend-energy', 'travel', 'travel-days'],
    bestSeller: true,
    rating: 4.9,
    reviewCount: 518
  },
  {
    id: 'mini-pocket-photos',
    name: 'Mini Pocket Photos (Pack of 12)',
    subtitle: 'Credit-card sized keepsakes for wallets & phone cases',
    category: 'pocket-photos',
    categoryLabel: 'Mini Pocket Photos',
    startingPrice: 249,
    description: 'Tiny 2.1 × 3.4 inch prints designed to slip right behind your clear phone case or inside your wallet ID slot.',
    longDescription: 'Keep the faces you love in your pocket everywhere you go. Printed on water-resistant synthetic photo film with rounded corners and fingerprint-proof gloss coating.',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/pocket-photos',
    badges: ['Pocket Sized', 'Daily Carry'],
    features: [
      'Credit card size (fits any wallet or phone case)',
      'Rounded corner die-cut finish',
      'Fingerprint & smudge resistant',
      'Optional mini magnet backings'
    ],
    sizes: [
      { id: 'pack-6', name: 'Pack of 6 Pocket Prints', priceModifier: -80 },
      { id: 'pack-12', name: 'Pack of 12 Pocket Prints', priceModifier: 0 },
      { id: 'pack-24', name: 'Pack of 24 Pocket Prints', priceModifier: 180 }
    ],
    finishes: [
      { id: 'classic-border', name: 'Classic White Border', priceModifier: 0 },
      { id: 'borderless', name: 'Full Bleed Borderless', priceModifier: 0 },
      { id: 'magnetic-back', name: 'Magnetic Fridge Backing', priceModifier: 100 }
    ],
    collections: ['best-friends', 'best-friend-energy', 'couples', 'couple-memories', 'everyday-moments', 'birthday'],
    bestSeller: false,
    rating: 4.8,
    reviewCount: 209
  },
  {
    id: 'photobooth-strip-set',
    name: 'Classic Photobooth Strips (Set of 4)',
    subtitle: 'Vertical 3 & 4-frame film strips for memories on repeat',
    category: 'photobooth',
    categoryLabel: 'Photobooth Strips',
    startingPrice: 229,
    description: 'Recreate the magic of carnival and cinema photobooths. Send 3-4 candid photos per strip and get glossy vertical film strips delivered.',
    longDescription: 'Available in classic monochrome, warm nostalgic sepia, or vibrant saturated colors. Add custom footer typography with your nickname, anniversary date, or inside joke.',
    images: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/photobooth',
    badges: ['Gen-Z Viral', 'Candid Favorite'],
    features: [
      'Vertical 2 × 7.5 inch classic proportions',
      'High gloss heavyweight photo film',
      'Custom bottom text & date imprint',
      'Includes bookmark protective sleeves'
    ],
    sizes: [
      { id: 'strips-3', name: 'Set of 3 Strips', priceModifier: 0 },
      { id: 'strips-6', name: 'Set of 6 Strips (Share with friends)', priceModifier: 140 },
      { id: 'strips-10', name: 'Set of 10 Strips Party Pack', priceModifier: 280 }
    ],
    finishes: [
      { id: 'white-classic', name: 'Classic Studio White Border', priceModifier: 0 },
      { id: 'noir-black', name: 'Cinema Noir Black Border', priceModifier: 0 },
      { id: 'pastel-pink', name: 'Pastel Rose Tint', priceModifier: 20 }
    ],
    collections: ['best-friends', 'best-friend-energy', 'couples', 'couple-memories', 'retro-vibes', 'retro-summer'],
    bestSeller: true,
    rating: 4.9,
    reviewCount: 367
  },
  {
    id: 'custom-photo-frame-solid',
    name: 'Custom Framed Memory Art',
    subtitle: 'Handcrafted pinewood & aluminum frame with bevel mount',
    category: 'frames',
    categoryLabel: 'Photo Frames',
    startingPrice: 649,
    description: 'The complete heirloom piece. Your photo printed in rich giclée, paired with a custom conservation mat board and premium handcrafted frame.',
    longDescription: 'Crafted by local artisans using sustainably sourced New Zealand pinewood and aircraft-grade brushed aluminum. Arrives fully assembled with sawtooth hangers and stand, ready to hang or display on a desk.',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/frames',
    badges: ['Heirloom Quality', 'Gift Boxed'],
    features: [
      'Solid timber or brushed anodized aluminum',
      'Anti-reflective shatterproof acrylic glass',
      'Acid-free archival white mat board bevel',
      'Pre-installed hanging hardware + desktop easel'
    ],
    sizes: [
      { id: 'frame-6x8', name: 'Desk 6 × 8 in (With Easel)', priceModifier: 0 },
      { id: 'frame-a4', name: 'Wall A4 (8.3 × 11.7 in)', priceModifier: 200 },
      { id: 'frame-a3', name: 'Statement A3 (11.7 × 16.5 in)', priceModifier: 550 },
      { id: 'frame-sq-12', name: 'Square 12 × 12 in Gallery', priceModifier: 400 }
    ],
    frames: [
      { id: 'natural-oak', name: 'Natural Scandinavian Oak', priceModifier: 50 },
      { id: 'deep-walnut', name: 'Rich Dark Walnut', priceModifier: 70 },
      { id: 'satin-black', name: 'Satin Architectural Black', priceModifier: 0 },
      { id: 'warm-white', name: 'Warm Gallery White', priceModifier: 0 },
      { id: 'brushed-brass', name: 'Antique Brushed Brass Aluminum', priceModifier: 150 }
    ],
    collections: ['room-decor', 'memory-wall', 'couples', 'couple-memories', 'birthday', 'travel', 'travel-days'],
    bestSeller: true,
    rating: 5.0,
    reviewCount: 289
  },
  {
    id: 'film-strip-triptych',
    name: 'Cinematic Golden Hour Poster',
    subtitle: 'Dramatic warm panoramic print with film borders',
    category: 'posters',
    categoryLabel: 'Posters',
    startingPrice: 549,
    description: 'Capture the golden hour warmth of road trips and beach sunsets. Includes film stock markers (35mm Portra 400 aesthetic).',
    longDescription: 'Infused with warm tones that evoke the tactile nostalgia of Kodak film stocks. Perfect for travel photography, car shoots, and golden sunsets.',
    images: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/poster',
    badges: ['Film Aesthetic'],
    features: [
      '35mm Kodak Portra warm color curve',
      'Subtle film border with exposure numbers',
      'Archival 300 GSM photo rag'
    ],
    sizes: [
      { id: 'a4', name: 'A4', priceModifier: 0 },
      { id: 'a3', name: 'A3', priceModifier: 250 },
      { id: 'a2', name: 'A2 Panoramic', priceModifier: 550 }
    ],
    frames: [
      { id: 'black-wood', name: 'Sleek Matte Black Wood', priceModifier: 350 },
      { id: 'oak-wood', name: 'Natural Oak Pinewood', priceModifier: 400 },
      { id: 'no-frame', name: 'Print Only', priceModifier: 0 }
    ],
    collections: ['travel', 'travel-days', 'retro-vibes', 'retro-summer', 'room-decor', 'memory-wall'],
    bestSeller: false,
    rating: 4.7,
    reviewCount: 94
  },
  {
    id: 'quote-memory-poster',
    name: 'Editorial Quote & Memory Poster',
    subtitle: 'Pair your favorite photograph with custom serif typography',
    category: 'posters',
    categoryLabel: 'Posters',
    startingPrice: 449,
    description: 'Minimalist Swiss editorial poster combining your uploaded photograph with custom lyrics, inside-joke quotes, coordinates, and timestamps.',
    longDescription: 'Designed by our studio typographers to look like an exhibition print. Upload any candid moment and type your headline or quote; we typeset it cleanly on heavy matte cotton rag.',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/poster',
    badges: ['Gen-Z Favorite', 'Typography'],
    features: [
      'Custom headline, lyric or coordinate footer',
      'Museum-grade 300 GSM matte cotton rag',
      'Includes free typography proof on WhatsApp'
    ],
    sizes: [
      { id: 'a4', name: 'A4 (8.3 × 11.7 in)', priceModifier: 0 },
      { id: 'a3', name: 'A3 (11.7 × 16.5 in)', priceModifier: 250 },
      { id: 'a2', name: 'A2 Statement', priceModifier: 550 }
    ],
    frames: [
      { id: 'no-frame', name: 'Print Only (No Frame)', priceModifier: 0 },
      { id: 'black-wood', name: 'Sleek Matte Black Wood', priceModifier: 350 },
      { id: 'oak-wood', name: 'Natural Oak Pinewood', priceModifier: 400 }
    ],
    finishes: [
      { id: 'matte', name: 'Museum Matte', priceModifier: 0 },
      { id: 'textured', name: 'Warm Cream Rag', priceModifier: 80 }
    ],
    collections: ['room-decor', 'memory-wall', 'everyday-moments', 'couples', 'couple-memories'],
    bestSeller: true,
    rating: 4.9,
    reviewCount: 146
  },
  {
    id: 'collage-multi-photo-frame',
    name: 'Collage Gallery Wall Frame Set',
    subtitle: 'Curated multi-photo & wall display collection',
    category: 'frames',
    categoryLabel: 'Frames',
    startingPrice: 1299,
    description: 'Turn 4 to 6 favorite snapshots into one cohesive solid wood gallery display with beveled conservation matting and mounting guide.',
    longDescription: 'Ideal for bedrooms, staircases, and gifting milestone anniversaries. Includes coordinated wooden mouldings, optical anti-glare acrylic, and a full paper wall alignment template.',
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
    ],
    isCustomizable: true,
    customizerRoute: '/custom/frames',
    badges: ['Wall Set', '4–6 Photos'],
    features: [
      'Set of coordinated solid wood frames + prints',
      'Acid-free multi-aperture bevel mat boards',
      'Wall spacing template & hanging nails included'
    ],
    sizes: [
      { id: 'collage-4', name: '4-Frame Wall Set (Assorted)', priceModifier: 0 },
      { id: 'collage-6', name: '6-Frame Gallery Wall Collection', priceModifier: 550 }
    ],
    frames: [
      { id: 'oak-mix', name: 'Natural Scandinavian Oak', priceModifier: 0 },
      { id: 'walnut-mix', name: 'Rich Smoked Walnut', priceModifier: 120 },
      { id: 'charcoal-mix', name: 'Matte Gallery Black', priceModifier: 0 },
      { id: 'studio-mix', name: 'Curated Warm Wood & Black Mix', priceModifier: 100 }
    ],
    collections: ['memory-wall', 'room-decor', 'couple-memories', 'travel-days'],
    bestSeller: true,
    rating: 5.0,
    reviewCount: 112
  }
];
