import { create } from "zustand";

export const useStore = create((set) => ({
  cart: [],
  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.find((item) => item.idCategory === product.idCategory);
      if (exists) return state; // не дублируем
      return { cart: [...state.cart, product] };
    }),
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.idCategory !== id),
    })),
  clearCart: () => set({ cart: [] }),
}));
