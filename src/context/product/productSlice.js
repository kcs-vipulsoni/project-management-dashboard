import { createSlice } from "@reduxjs/toolkit";

import products from "../../assets/data/products.json";

const productSlice = createSlice({
  name: "products",

  initialState: products,

  reducers: {
    addProduct: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addProduct } = productSlice.actions;

export default productSlice.reducer;