import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import products from "../../mocks/products.json";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Inactive";
}

interface ProductState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  items: products as Product[],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
    },

    updateProduct: (state, action: PayloadAction<Product>) => {
      const product = state.items.find(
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

    deleteProduct: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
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