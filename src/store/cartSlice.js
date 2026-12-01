import { createSlice, createSelector } from "@reduxjs/toolkit";

// Savatcha tez-tez o'zgaradi (har "+" bosilganda) — shuning uchun Redux:
// faqat kerakli qismni o'qigan komponentlar qayta render bo'ladi, DevTools'da har amal ko'rinadi.
const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem(state, action) {
      const taom = action.payload;
      const line = state.find((i) => i.id === taom.id);
      if (line) line.soni += 1;
      else state.push({ id: taom.id, nom: taom.nom, narx: taom.narx, soni: 1 });
    },
    removeItem(state, action) {
      const line = state.find((i) => i.id === action.payload);
      if (!line) return;
      line.soni -= 1;
      if (line.soni <= 0) return state.filter((i) => i.id !== action.payload);
    },
    clear() {
      return [];
    },
  },
});

export const { addItem, removeItem, clear } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCart = (state) => state.cart;
export const selectCount = createSelector(selectCart, (cart) => cart.reduce((s, i) => s + i.soni, 0));
export const selectTotal = createSelector(selectCart, (cart) =>
  cart.reduce((s, i) => s + i.narx * i.soni, 0)
);
