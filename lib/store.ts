import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./products";

export type CartLine = {
  product: Product;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  add: (product: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: () => number;
  total: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (product) => {
        const lines = get().lines;
        const existing = lines.find((l) => l.product.id === product.id);
        if (existing) {
          set({
            lines: lines.map((l) =>
              l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l
            ),
          });
        } else {
          set({ lines: [...lines, { product, qty: 1 }] });
        }
      },
      remove: (id) =>
        set({ lines: get().lines.filter((l) => l.product.id !== id) }),
      setQty: (id, qty) => {
        if (qty <= 0) {
          get().remove(id);
          return;
        }
        set({
          lines: get().lines.map((l) =>
            l.product.id === id ? { ...l, qty } : l
          ),
        });
      },
      clear: () => set({ lines: [] }),
      count: () => get().lines.reduce((n, l) => n + l.qty, 0),
      total: () =>
        get().lines.reduce((n, l) => n + l.product.price * l.qty, 0),
    }),
    { name: "mini-shop-cart" }
  )
);
