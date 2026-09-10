import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { updateProduct, type Product } from "@/store/product/productSlice";
import FormField from "@/components/common/FormField";

function EditProduct() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const product = useAppSelector((state) =>
    state.products.items.find(
      (product) => product.id === Number(id)
    )
  );

  const [name, setName] = useState(product?.name || "");
  const [category, setCategory] = useState(product?.category || "");
  const [price, setPrice] = useState(
    product?.price?.toString() || ""
  );
  const [stock, setStock] = useState(
    product?.stock?.toString() || ""
  );
  const [error, setError] = useState("");

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("Product name is required.");
      return;
    }

    if (!category.trim()) {
      setError("Category is required.");
      return;
    }

    if (!price || Number(price) <= 0) {
      setError("Price must be greater than 0.");
      return;
    }

    if (!stock || Number(stock) < 0) {
      setError("Stock cannot be negative.");
      return;
    }

    setError("");

    const updatedProduct: Product = {
      id: product.id,
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      stock: Number(stock),
      status: Number(stock) > 0 ? "Active" : "Inactive",
    };

    dispatch(updateProduct(updatedProduct));

    navigate("/products");
  };

  return (
    <section className="add-edit-form">
      <h2>Edit Product</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <FormField label="Product Name">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormField>

        <FormField label="Category">
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </FormField>

        <FormField label="Price">
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </FormField>

        <FormField label="Stock">
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </FormField>

        {error && (
          <p className="form-error">
            {error}
          </p>
        )}

        <div className="form-buttons">
          <button type="submit">
            Update Product
          </button>

          <button
            type="button"
            onClick={() => navigate("/products")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditProduct;