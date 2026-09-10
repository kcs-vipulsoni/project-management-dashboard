import { useAppSelector } from "@/hooks/redux";
import StatsCard from "@/components/dashboard/StatsCard";

function Dashboard() {
  const products = useAppSelector(
    (state) => state.products.items
  );

  const categories = useAppSelector(
    (state) => state.categories.items
  );

  const productsLoading = useAppSelector(
    (state) => state.products.loading
  );

  const categoriesLoading = useAppSelector(
    (state) => state.categories.loading
  );

  const productsError = useAppSelector(
    (state) => state.products.error
  );

  const categoriesError = useAppSelector(
    (state) => state.categories.error
  );

  const activeProducts = products.filter(
    (product) => product.status === "Active"
  ).length;

  const inactiveProducts = products.filter(
    (product) => product.status === "Inactive"
  ).length;

  const loading =
    productsLoading || categoriesLoading;

  const error =
    productsError || categoriesError;

  if (loading) {
    return (
      <section className="section-wrap">
        <div className="section-wrap-header">
          <h2>Dashboard</h2>
        </div>

        <p>Loading dashboard...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-wrap">
        <div className="section-wrap-header">
          <h2>Dashboard</h2>
        </div>

        <div className="error-state">
          <h3>Something went wrong</h3>

          <p>{error}</p>

          <p>
            Please go to the Products or Categories
            page and try loading the data again.
          </p>
        </div>
      </section>
    );
  }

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