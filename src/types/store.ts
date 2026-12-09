export type Language = 'ar' | 'en';

export type CategoryId = 'all' | 'outerwear' | 'tops' | 'trousers' | 'accessories';

export type SortOption = 'featured' | 'price_asc' | 'price_desc';

export interface ProductColor {
  id: string;
  hex: string;
  name: Record<Language, string>;
}

export interface Product {
  id: string;
  sku: string;
  category: Exclude<CategoryId, 'all'>;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  composition: Record<Language, string>;
  care: Record<Language, string>;
  availability: Record<Language, string>;
  priceEgp: number;
  image?: string;
  isTextileArt?: boolean;
  sizes: string[];
  colors: ProductColor[];
}

export interface CartItem {
  productId: string;
  size: string;
  colorId: string;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'cod' | 'card';
  items: Array<{
    name: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}
