import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { updateProduct, type Product } from "../../store/product/productSlice";

function EditProduct() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const product = useAppSelector((state) =>
    state.products.items.find(
      (product) => product.id === Number(id)
    )
  );

  const [name, setName] = useState(
    product?.name || ""
  );

  const [category, setCategory] = useState(
    product?.category || ""
  );

  const [price, setPrice] = useState(
    product?.price?.toString() || ""
  );

  const [stock, setStock] = useState(
    product?.stock?.toString() || ""
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <section className="addEditForm">
      <h2>Edit Product</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          const updatedProduct: Product = {
            id: product.id,
            name,
            category,
            price: Number(price),
            stock: Number(stock),
            status:
              Number(stock) > 0
                ? "Active"
                : "Inactive",
          };

          dispatch(updateProduct(updatedProduct));

          navigate("/products");
        }}
      >
        <div>
          <label>Product Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Category</label>

          <input
            type="text"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label>Price</label>

          <input
            type="number"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label>Stock</label>

          <input
            type="number"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value)
            }
            required
          />
        </div>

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