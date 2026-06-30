import axios from 'axios';
import { ApiResponse, LoginCredentials, RegisterData, User, Product, Cart, Order, ShippingMethod } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: LoginCredentials) => 
    api.post<ApiResponse<{ token: string; user: User }>>('/auth/login', credentials),

  register: (data: RegisterData) => 
    api.post<ApiResponse<{ token: string; user: User }>>('/auth/register', data),

  getMe: () => api.get<ApiResponse<User>>('/auth/me'),

  updateProfile: (data: Partial<User>) => 
    api.put<ApiResponse<User>>('/auth/profile', data),
};

// Products API
export const productsAPI = {
  getAll: (params?: Record<string, string>) => 
    api.get<ApiResponse<{ products: Product[]; totalPages: number; currentPage: number }>>('/products', { params }),

  getById: (id: string) => 
    api.get<ApiResponse<Product>>(`/products/${id}`),

  create: (data: Partial<Product>) => 
    api.post<ApiResponse<Product>>('/products', data),

  update: (id: string, data: Partial<Product>) => 
    api.put<ApiResponse<Product>>(`/products/${id}`, data),

  delete: (id: string) => 
    api.delete<ApiResponse<void>>(`/products/${id}`),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get<ApiResponse<Cart>>('/cart'),

  addItem: (productId: string, quantity: number = 1) => 
    api.post<ApiResponse<Cart>>('/cart/add', { productId, quantity }),

  updateQuantity: (itemId: string, quantity: number) => 
    api.put<ApiResponse<Cart>>(`/cart/update/${itemId}`, { quantity }),

  removeItem: (itemId: string) => 
    api.delete<ApiResponse<Cart>>(`/cart/remove/${itemId}`),

  clearCart: () => api.delete<ApiResponse<void>>('/cart/clear'),
};

// Orders API
export const ordersAPI = {
  create: (data: Partial<Order>) => 
    api.post<ApiResponse<Order>>('/orders', data),

  getMyOrders: () => api.get<ApiResponse<Order[]>>('/orders'),

  getById: (id: string) => api.get<ApiResponse<Order>>(`/orders/${id}`),
};

// Shipping API
export const shippingAPI = {
  getMethods: () => api.get<ApiResponse<{ methods: ShippingMethod[] }>>('/shipping/methods'),

  calculate: (methodId: string, weight: number, country: string, cartTotal: number) => 
    api.post<ApiResponse<{ shipping: { cost: number; estimatedDays: string } }>>('/shipping/calculate', {
      methodId, weight, country, cartTotal
    }),
};

// Payment API
export const paymentAPI = {
  initiate: (orderId: string) => 
    api.post<ApiResponse<{ paymentUrl: string; paymentId: string }>>('/payment/initiate', { orderId }),

  checkStatus: (paymentId: string) => 
    api.get<ApiResponse<{ status: string }>>(`/payment/status/${paymentId}`),
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get<ApiResponse<any>>('/admin/dashboard'),
  getUsers: () => api.get<ApiResponse<User[]>>('/admin/users'),
  getInventory: () => api.get<ApiResponse<any>>('/admin/inventory'),
};

export default api;