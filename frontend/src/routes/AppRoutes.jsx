import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Menu from "../pages/Menu";
import Order from "../pages/Order";
import AdminRegister from "../pages/admin/AdminRegister";
import AdminLogin from "../pages/admin/AdminLogin";
import Dashboard from "../pages/admin/Dashboard";
import ManageFish from "../pages/admin/ManageFish";
import ShopSettings from "../pages/admin/ShopSettings";

import ProtectedRoute from "../components/admin/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      {/* Public customer routes */}
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/order" element={<Order />} />

      {/* Public admin login */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/register" element={<AdminRegister />} />
      {/* Protected admin routes */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/admin"
          element={<Navigate to="/admin/dashboard" replace />}
        />

        <Route
          path="/admin/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/admin/fish"
          element={<ManageFish />}
        />

        <Route
          path="/admin/settings"
          element={<ShopSettings />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;