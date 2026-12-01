import { createSlice } from "@reduxjs/toolkit";

// Buyurtmalar: ofitsiant yuboradi, oshpaz "tayyor" qiladi — bir nechta ekran bitta ro'yxatni o'zgartiradi.
const ordersSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    placeOrder: {
      reducer(state, action) {
        state.unshift(action.payload);
      },
      prepare(items, total) {
        return { payload: { id: Date.now(), items, total, status: "yangi", time: new Date().toISOString() } };
      },
    },
    markReady(state, action) {
      const order = state.find((o) => o.id === action.payload);
      if (order) order.status = "tayyor";
    },
  },
});

export const { placeOrder, markReady } = ordersSlice.actions;
export default ordersSlice.reducer;
export const selectOrders = (state) => state.orders;
