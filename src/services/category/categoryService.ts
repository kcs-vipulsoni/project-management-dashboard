import categories from "../../mocks/categories.json";
import type { Category } from "../../store/category/categorySlice";

const categoryService = {
  getCategories: async (): Promise<Category[]> => {
    return categories as Category[];
  },
};

export default categoryService;