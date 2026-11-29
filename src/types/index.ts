export type ProductCategory = 
  | 'posters'
  | 'split-posters'
  | 'stickers'
  | 'retro-prints'
  | 'pocket-photos'
  | 'photobooth'
  | 'frames';

export type CollectionSlug = 
  | 'couples'
  | 'best-friends'
  | 'travel'
  | 'room-decor'
  | 'birthday'
  | 'retro-vibes'
  | 'memory-wall'
  | 'retro-summer'
  | 'best-friend-energy'
  | 'couple-memories'
  | 'travel-days'
  | 'everyday-moments';

export interface ProductOption {
  id: string;
  name: string;
  priceModifier?: number;
  description?: string;
  colorCode?: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  startingPrice: number;
  description: string;
  longDescription: string;
  images: string[];
  isCustomizable: boolean;
  customizerRoute?: string;
  badges?: string[];
  features: string[];
  sizes: ProductOption[];
  frames?: ProductOption[];
  finishes?: ProductOption[];
  collections: CollectionSlug[];
  bestSeller?: boolean;
  rating: number;
  reviewCount: number;
}

export interface CategoryInfo {
  id: ProductCategory;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  customizerRoute: string;
  tagline: string;
}

export interface CollectionInfo {
  id: CollectionSlug;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  accentColor?: string;
  productCount?: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  handle?: string;
  productTitle: string;
  rating: number;
  comment: string;
  image?: string;
  location?: string;
  date: string;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: number;
  selectedOptions?: {
    size?: string;
    frame?: string;
    finish?: string;
  };
}

export interface OrderBagItem {
  id: string;
  productId?: string;
  productName: string;
  category: string;
  thumbnail: string;
  uploadedImageUrl?: string;
  uploadedImageUrls?: string[];
  uploadedImageId?: string;
  previewUrl?: string;
  size?: string;
  frame?: string;
  paperFinish?: string;
  layout?: string;
  splitPanels?: number | string;
  stickerStyle?: string;
  caption?: string;
  dateStamp?: string;
  additionalNotes?: string;
  unitPrice: number;
  quantity: number;
  customizerRoute?: string;
  addedAt: number;
}
