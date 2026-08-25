import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../../context/product/productSlice";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";

function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
      id: Date.now(),
      name: name,
      category: category,
      price: Number(price),
      stock: Number(stock),
      status: Number(stock) > 0 ? "Active" : "Inactive",
    };

    dispatch(addProduct(product));

    navigate("/products");
  };

  return (
    <section className="addEditForm">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit}>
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
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Price</label>
                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Stock</label>
                <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                />
            </div>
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