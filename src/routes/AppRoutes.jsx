import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import Login from "../pages/auth/Login";
import Dashboard from "../pages/Dashboard";
import ProductList from "../pages/product/ProductList";
import AddProduct from "../pages/product/AddProduct";
import EditProduct from "../pages/product/EditProduct";
import DashboardLayout from "../components/layout/DashboardLayout";
import CategoryList from "../pages/category/CategoryList";
import AddCategory from "../pages/category/AddCategory";
import EditCategory from "../pages/category/EditCategory";

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Protected */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/products"
              element={<ProductList />}
            />

            <Route
              path="/products/add"
              element={<AddProduct />}
            />

            <Route
              path="/products/edit/:id"
              element={<EditProduct />}
            />

            <Route
              path="/categories"
              element={<CategoryList />}
            />

            <Route
              path="/categories/add"
              element={<AddCategory />}
            />

            <Route
              path="/categories/edit/:id"
              element={<EditCategory />}
            />

        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;