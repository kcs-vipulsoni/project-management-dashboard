import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import categories from "../../mocks/categories.json";

export interface Category {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
}

interface CategoryState {
  items: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  items: categories as Category[],
  loading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "categories",
  initialState,

  reducers: {
    addCategory: (state, action: PayloadAction<Category>) => {
      state.items.push(action.payload);
    },

    updateCategory: (state, action: PayloadAction<Category>) => {
      const category = state.items.find(
        (category) => category.id === action.payload.id
      );

      if (category) {
        category.name = action.payload.name;
        category.description = action.payload.description;
        category.status = action.payload.status;
      }
    },

    deleteCategory: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (category) => category.id !== action.payload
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