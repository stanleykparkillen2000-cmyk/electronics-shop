import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Cart } from '@/types';

const TAX_RATE = 0.18; // Rwanda VAT rate
const FREE_SHIPPING_THRESHOLD = 100000; // RWF 100,000
const SHIPPING_COST = 5000; // RWF 5,000

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCart: () => Cart;
  getTotal: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getShipping: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item: CartItem) => {
        set((state) => {
          const existing = state.items.find((i) => i.product_id === item.product_id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product_id === item.product_id
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((i) => i.product_id !== productId),
        }));
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product_id === productId ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () =>
        get().items.reduce((total, item) => {
          const price = item.discount_price ?? item.price;
          return total + price * item.quantity;
        }, 0),

      getTax: () => Math.round(get().getSubtotal() * TAX_RATE * 100) / 100,

      getShipping: () => {
        const subtotal = get().getSubtotal();
        return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
      },

      getTotal: () => {
        const { getSubtotal, getTax, getShipping } = get();
        return Math.round((getSubtotal() + getTax() + getShipping()) * 100) / 100;
      },

      getItemCount: () =>
        get().items.reduce((count, item) => count + item.quantity, 0),

      getCart: () => ({
        items: get().items,
        subtotal: get().getSubtotal(),
        tax: get().getTax(),
        shipping: get().getShipping(),
        total: get().getTotal(),
      }),
    }),
    { name: 'cart-storage', version: 1 }
  )
);
