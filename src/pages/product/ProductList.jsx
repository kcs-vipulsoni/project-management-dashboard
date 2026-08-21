import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Sidebar from "../../components/dashboard/Sidebar";
import Header from "../../components/dashboard/Header";

function ProductList() {
  const products = useSelector(
    (state) => state.products
);


  return (
        <>
            <Sidebar />
            <div className="dashboard">
                <Header />                
                <main className="product-main">
                    <section className="product-list">
                        <div className="product-list-header">
                            <h2>Products</h2>
                            <Link to="/products/add">
                                Add Product
                            </Link>
                        </div>
                        <table>
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th align="center">Price</th>
                                <th align="center">Stock</th>
                                <th align="center">Status</th>
                            </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        <td>{product.id}</td>
                                        <td>{product.name}</td>
                                        <td>{product.category}</td>
                                        <td align="center">₹{product.price}</td>
                                        <td align="center">{product.stock}</td>
                                        <td align="center">{product.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </main>
            </div>
        </>
  );
}

export default ProductList;