import products from "../../mocks/products.json";

import type { Product } from "../../store/product/productSlice";

const productService = {
  getProducts: async (): Promise<Product[]> => {
    return products as Product[];
  },
};

export default productService;