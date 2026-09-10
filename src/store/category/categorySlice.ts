import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import categories from "../../mocks/categories.json";
import categoryService from "../../services/category/categoryService";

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

// Fetch categories
export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const data = await categoryService.getCategories();

      return data;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to fetch categories.");
    }
  }
);

const categorySlice = createSlice({
  name: "categories",
  initialState,

  reducers: {
    addCategory: (
      state,
      action: PayloadAction<Category>
    ) => {
      state.items.push(action.payload);
    },

    updateCategory: (
      state,
      action: PayloadAction<Category>
    ) => {
      const category = state.items.find(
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

    deleteCategory: (
      state,
      action: PayloadAction<number>
    ) => {
      state.items = state.items.filter(
        (category) =>
          category.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        fetchCategories.fulfilled,
        (state, action) => {
          state.loading = false;
          state.items = action.payload;
          state.error = null;
        }
      )

      .addCase(
        fetchCategories.rejected,
        (state, action) => {
          state.loading = false;
          state.error =
            (action.payload as string) ||
            "Failed to fetch categories.";
        }
      );
  },
});

export const {
  addCategory,
  updateCategory,
  deleteCategory,
} = categorySlice.actions;

export default categorySlice.reducer;