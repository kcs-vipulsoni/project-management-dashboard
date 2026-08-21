import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import ProductList from "../pages/product/ProductList";
import AddProduct from "../pages/product/AddProduct";

function AppRoutes() {
  return (
    <Routes>
        <Route
            path="/login"
            element={<Login />}
        />

        <Route
            path="/dashboard"
            element={
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute>
            }
        />

        <Route
            path="*"
            element={<Navigate to="/login" />}
        />

        <Route 
            path = "/products"
            element = {
                <ProtectedRoute>
                    <ProductList />
                </ProtectedRoute>
            }        
        />
        <Route
            path="/products/add"
            element={
                <ProtectedRoute>
                    <AddProduct />
                </ProtectedRoute>
            }
        />

    </Routes>
  );
}

export default AppRoutes;