import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"; // your cart slice

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
