// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'admin' | 'superadmin';
  addresses: Address[];
  wishlist: string[];
  createdAt: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  isDefault: boolean;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  category: 'essential-oils' | 'custom-blends' | 'home-fragrances' | 'bulk-orders';
  subCategory?: string;
  brand: string;
  sku: string;
  grade: 'therapeutic' | 'premium' | 'rare' | 'royal';
  price: number;
  comparePrice?: number;
  images: string[];
  stock: number;
  unit: 'ml' | 'kg' | 'piece';
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  tags: string[];
  createdAt: string;
}

// Cart Types
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  total: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  shippingAddress: Address;
  shippingMethod: ShippingMethod;
  subtotal: number;
  shippingCost: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  total: number;
}

// Shipping Types
export interface ShippingMethod {
  id: string;
  name: string;
  nameAr?: string;
  carrier: string;
  baseRate: number;
  estimatedDays: string;
  estimatedDaysAr?: string;
  maxWeight: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Language Types
export type Language = 'en' | 'ar';
export type Currency = 'USD' | 'SAR';

export interface AppState {
  language: Language;
  currency: Currency;
  direction: 'ltr' | 'rtl';
}