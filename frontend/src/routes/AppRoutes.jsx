import { Routes, Route } from "react-router-dom";
import Order from "../pages/Order";
import Home from "../pages/Home";
import Menu from "../pages/Menu";
import AdminLogin from "../pages/admin/AdminLogin";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/order" element={<Order />} />
      <Route path="/admin/login" element={<AdminLogin />} />
    </Routes>
  );
}

export default AppRoutes;