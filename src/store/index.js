import { configureStore } from "@reduxjs/toolkit";
import cart from "./cartSlice";
import orders from "./ordersSlice";

const KEY = "restoran-store";

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.cart) && Array.isArray(saved.orders) ? saved : undefined;
  } catch {
    return undefined; // buzilgan JSON — bo'sh holatdan boshlaymiz
  }
};

export const store = configureStore({ reducer: { cart, orders }, preloadedState: load() });

// savatcha va buyurtmalar F5 dan keyin ham qolsin
store.subscribe(() => {
  try {
    const { cart, orders } = store.getState();
    localStorage.setItem(KEY, JSON.stringify({ cart, orders }));
  } catch {
    // xotira to'lgan — state baribir ishlaydi
  }
});
