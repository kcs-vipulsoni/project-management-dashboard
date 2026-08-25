import { createSlice } from "@reduxjs/toolkit";

import categories from "../../assets/data/categories.json";

const categorySlice = createSlice({
  name: "categories",

  initialState: categories,

  reducers: {
    addCategory: (state, action) => {
      state.push(action.payload);
    },

    updateCategory: (state, action) => {
      const category = state.find(
        (category) =>
          category.id === action.payload.id
      );

      if (category) {
        category.name = action.payload.name;
        category.description =
          action.payload.description;
        category.status = action.payload.status;
      }
    },

    deleteCategory: (state, action) => {
      return state.filter(
        (category) =>
          category.id !== action.payload
      );
    },
  },
});

export const {
  addCategory,
  updateCategory,
  deleteCategory,
} = categorySlice.actions;

export default categorySlice.reducer;