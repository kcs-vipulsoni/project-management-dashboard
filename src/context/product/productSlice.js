import { createSlice } from "@reduxjs/toolkit";

import products from "../../assets/data/products.json";

const productSlice = createSlice({
  name: "products",

  initialState: products,

  reducers: {
    addProduct: (state, action) => {
      state.push(action.payload);
    },

    updateProduct: (state, action) => {
      const product = state.find(
        (product) => product.id === action.payload.id
      );

      if (product) {
        product.name = action.payload.name;
        product.category = action.payload.category;
        product.price = action.payload.price;
        product.stock = action.payload.stock;
        product.status = action.payload.status;
      }
    },

    deleteProduct: (state, action) => {
      return state.filter(
        (product) => product.id !== action.payload
      );
    },
  },
});

export const {
  addProduct,
  updateProduct,
   deleteProduct,
} = productSlice.actions;

export default productSlice.reducer;