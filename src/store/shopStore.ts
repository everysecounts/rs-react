import { create } from 'zustand';
import { products } from './products';
import type { CartItem, Product } from '@/types';

interface ShopState {
  products: Product[];
  cartItems: CartItem[];
  addToCart: (productId: Product['id']) => void;
  removeFromCart: (productId: Product['id']) => void;
  updateQuantity: (productId: Product['id'], quantity: number) => void;
  clearCart: () => void;
}

const useShopStore = create<ShopState>((set) => ({
  products,
  cartItems: [],
  addToCart: (productId) =>
    set((state) => {
      if (!state.products.some((product) => product.id === productId)) {
        return state;
      }

      const existingItem = state.cartItems.find((item) => item.productId === productId);

      if (existingItem) {
        return {
          cartItems: state.cartItems.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }

      return { cartItems: [...state.cartItems, { productId, quantity: 1 }] };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.productId !== productId),
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cartItems:
        quantity <= 0
          ? state.cartItems.filter((item) => item.productId !== productId)
          : state.cartItems.map((item) =>
              item.productId === productId ? { ...item, quantity } : item,
            ),
    })),
  clearCart: () => set({ cartItems: [] }),
}));

export { useShopStore };
