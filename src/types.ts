export interface Product {
  id: string;
  slug?: string;
  name: string;
  subtitle: string;
  category: string;
  tag: string;
  price: number; // in IDR Rp
  originalPrice?: number;
  image: string;
  badgeBg?: string;
  badgeTextColor?: string;
  description: string;
  condition?: string;
  sizes: string[];
  specs?: string[];
  inStock: boolean;
  images?: string[];
  collection?: string;
  gender?: "Men" | "Women" | "Unisex";
  color?: string;
  stock?: Record<string, number>;
  measurements?: string[];
  care?: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface MockOrder {
  id: string;
  date: string;
  status:
    "Pending Payment" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  total: number;
  items: number;
  customer: string;
  channel: string;
}
