import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../../context/product/productSlice";
import Sidebar from "../../components/dashboard/Sidebar";
import Header from "../../components/dashboard/Header";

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
    <>
        <Sidebar />
        <div className="dashboard">
            <Header />                
            <main className="product-main">
                <section className="product-list">
                    <div className="product-list-header">
                        <h2>Add Product</h2>
                    </div>
                    <div>
                        <form onSubmit={handleSubmit}>
                            <div>
                            <label>Product Name</label>
                            <br />

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                            </div>

                            <br />

                            <div>
                            <label>Category</label>
                            <br />

                            <input
                                type="text"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            />
                            </div>

                            <br />

                            <div>
                            <label>Price</label>
                            <br />

                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                            />
                            </div>

                            <br />

                            <div>
                            <label>Stock</label>
                            <br />

                            <input
                                type="number"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                required
                            />
                            </div>

                            <br />

                            <button type="submit">
                            Add Product
                            </button>

                            {" "}

                            <button
                            type="button"
                            onClick={() => navigate("/products")}
                            >
                            Cancel
                            </button>
                        </form>
                    </div>
                </section>
            </main>
        </div>
    </>
  );
}

export default AddProduct;