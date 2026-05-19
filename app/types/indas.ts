// app/types/index.ts

// Product Type
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  tags: string[];
  image: string;
  description: string;
  inStock: boolean;
  deliveryDays: number;
  discount?: number;
}

// Cart Item Type
export interface CartItem {
  product: Product;
  quantity: number;
}

// Order Type
export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  customerInfo: CustomerInfo;
}

// Customer Info Type
export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
  notes?: string;
}

// Theme Type
export type Theme = 'day' | 'night';

// Category Type
export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
}

// Review Type
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

// Address Type
export interface Address {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

// Payment Method Type
export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  isActive: boolean;
}

// Filter Options Type
export interface FilterOptions {
  category: string;
  priceRange: {
    min: number;
    max: number;
  };
  sortBy: 'popularity' | 'price-low' | 'price-high' | 'name';
  inStockOnly: boolean;
}

// API Response Type
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

// Pagination Type
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Wishlist Type
export interface WishlistItem {
  id: string;
  productId: string;
  userId: string;
  addedAt: string;
}

// Notification Type
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  isRead: boolean;
  createdAt: string;
}