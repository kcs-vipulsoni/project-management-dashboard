import { useSelector } from "react-redux";

function Dashboard() {
  const products = useSelector(
    (state) => state.products || []
  );

  const categories = useSelector(
    (state) => state.categories || []
  );

  const totalProducts = products.length;

  const totalCategories = categories.length;

  const activeProducts = products.filter(
    (product) => product.status === "Active"
  ).length;

  const inactiveProducts = products.filter(
    (product) => product.status === "Inactive"
  ).length;

  return (
    <section className="section-wrap">
        <div className="section-wrap-header">
            <h2>Dashboard</h2>
        </div>
        <div className="dashboard-cards">
            <div className="card">
                <h3>Total Products</h3>
                <div>{totalProducts}</div>
            </div>

            <div className="card">
                <h3>Total Categories</h3>
                <div>{totalCategories}</div>
            </div>

            <div className="card">
                <h3>Active Products</h3>
                <div>{activeProducts}</div>
            </div>

            <div className="card">
                <h3>Inactive Products</h3>
                <div>{inactiveProducts}</div>
            </div>
        </div>
    </section>
  );
}

export default Dashboard;