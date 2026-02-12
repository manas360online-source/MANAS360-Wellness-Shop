export type Category = 'Herbal Supplements' | 'Sound Therapy' | 'Wellness Merchandise';

export interface Spec {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: Category;
  shortDescription: string;
  fullDescription: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  images: string[];
  video?: string;
  specs: Spec[];
  rating: number;
  reviews: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  isActive: boolean;
  bulkDiscounts?: {
    qty2: number;
    qty3: number;
    qty4: number;
  };
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  city: string;
  pincode: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  paymentStatus: 'Paid' | 'Failed' | 'Pending';
  total: number;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  awb?: string;
  trackingLink?: string;
  trackingHistory?: { status: string; date: string }[];
}