import { Routes, Route } from "react-router-dom";

import HomeRedirect from "./HomeRedirect";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/404";

import ProductList from "../pages/product/ProductList";
import AddProduct from "../pages/product/AddProduct";
import EditProduct from "../pages/product/EditProduct";

import CategoryList from "../pages/category/CategoryList";
import AddCategory from "../pages/category/AddCategory";
import EditCategory from "../pages/category/EditCategory";

import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute"


function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route path="/" element={<HomeRedirect />} />
      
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
      
      <Route path="*" element={<NotFound />} />
      
    </Routes>
  );
}

export default AppRoutes;