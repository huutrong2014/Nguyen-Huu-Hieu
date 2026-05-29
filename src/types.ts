export type Language = 'vi' | 'en' | 'zh';

export interface Product {
  id: string;
  slug: string;
  category: string;
  type: string; // e.g., 'fermented', 'green', 'black', 'white'
  fermentationGroup?: 'raw' | 'ripe' | 'none';
  form: 'cake' | 'loose' | 'box' | 'combo';
  name: {
    vi: string;
    en: string;
    zh: string;
  };
  shortDescription: {
    vi: string;
    en: string;
    zh: string;
  };
  price: number;
  oldPrice?: number;
  unit: string;
  weight: number; // in grams
  origin: string;
  harvestYear?: number;
  pressingYear?: number;
  flavorNotes: {
    vi: string[];
    en: string[];
    zh: string[];
  };
  brewingGuide: {
    vi: string;
    en: string;
    zh: string;
  };
  storageGuide: {
    vi: string;
    en: string;
    zh: string;
  };
  images: string[];
  tags: string[];
  isFeatured: boolean;
  isWholesaleAvailable: boolean;
  isExportAvailable: boolean;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  note: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  content: Record<Language, string>;
  image: string;
  publishedAt: string;
  isPublished: boolean;
}

