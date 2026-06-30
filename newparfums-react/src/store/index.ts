import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, AppState, Cart, User } from '@/types';

// Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      setUser: (user: User | null) => set({ user, isAuthenticated: !!user }),
      setToken: (token: string | null) => set({ token }),
      setLoading: (isLoading: boolean) => set({ isLoading }),
      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);

// App Store (Language, Currency)
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'en',
      currency: 'USD',
      direction: 'ltr',

      setLanguage: (language: 'en' | 'ar') => 
        set({ language, direction: language === 'ar' ? 'rtl' : 'ltr' }),

      setCurrency: (currency: 'USD' | 'SAR') => set({ currency }),
    }),
    {
      name: 'app-storage',
    }
  )
);

// Cart Store
interface CartState {
  cart: Cart | null;
  itemCount: number;
  setCart: (cart: Cart | null) => void;
  updateItemCount: () => void;
}

export const useCartStore = create<CartState>()((set) => ({
  cart: null,
  itemCount: 0,

  setCart: (cart) => set({ cart, itemCount: cart?.items?.length || 0 }),

  updateItemCount: () => {
    const cart = useCartStore.getState().cart;
    set({ itemCount: cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0 });
  },
}));