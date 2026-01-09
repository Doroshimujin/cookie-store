"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "./types";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  unitPrice: number;
  qty: number;
  image?: string;
  selectedOptions: { optionId: string; optionName: string; valueId: string; valueLabel: string; priceDelta: number }[];
};

function uuid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

type CartState = {
  items: CartItem[];
  addItem: (p: Product, qty: number, selected: CartItem["selectedOptions"]) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  subtotal: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (p, qty, selected) => {
        const unitPrice = p.basePrice + selected.reduce((s, v) => s + v.priceDelta, 0);
        const item: CartItem = {
          id: uuid(),
          slug: p.slug,
          name: p.name,
          unitPrice,
          qty,
          image: p.images?.[0],
          selectedOptions: selected,
        };
        set({ items: [...get().items, item] });
      },
      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      setQty: (id, qty) => set({ items: get().items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)) }),
      clear: () => set({ items: [] }),
      subtotal: () => get().items.reduce((s, i) => s + i.unitPrice * i.qty, 0),
    }),
    { name: "cookie-mallow-cart-v1" }
  )
);
