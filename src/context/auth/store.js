import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import productsReducer from "../product/productSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer
  },
});