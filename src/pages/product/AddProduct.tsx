import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/hooks/redux";
import { addProduct, type Product } from "@/store/product/productSlice";
import FormField from "@/components/common/FormField";

function AddProduct() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [error, setError] = useState("");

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

    const product: Product = {
      id: Date.now(),
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      stock: Number(stock),
      status: Number(stock) > 0 ? "Active" : "Inactive",
    };

    dispatch(addProduct(product));

    navigate("/products");
  };

  return (
    <section className="add-edit-form">
      <h2>Add Product</h2>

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
            Add Product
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

export default AddProduct;