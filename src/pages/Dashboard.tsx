import { useAppSelector } from "../hooks/redux";
import StatsCard from "../components/dashboard/StatsCard";

function Dashboard() {
  const products = useAppSelector((state) => state.products.items);
  const categories = useAppSelector((state) => state.categories.items);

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
        <StatsCard
          title="Total Products"
          value={products.length}
        />

        <StatsCard
          title="Total Categories"
          value={categories.length}
        />

        <StatsCard
          title="Active Products"
          value={activeProducts}
        />

        <StatsCard
          title="Inactive Products"
          value={inactiveProducts}
        />
      </div>
    </section>
  );
}

export default Dashboard;