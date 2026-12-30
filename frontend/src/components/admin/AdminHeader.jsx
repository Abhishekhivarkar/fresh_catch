import { UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AdminHeader() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate("/admin/login", { replace: true });
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">

      <div>
        <h1 className="font-bold text-[#082f49]">
          Admin Dashboard
        </h1>

        <p className="text-xs text-slate-500">
          Manage your fish shop
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="hidden sm:flex items-center gap-2">
          <UserCircle size={27} className="text-teal-700" />

          <span className="text-sm font-semibold text-slate-700">
            {admin?.email}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm font-semibold"
        >
          <LogOut size={17} />
          Logout
        </button>

      </div>

    </header>
  );
}

export default AdminHeader;