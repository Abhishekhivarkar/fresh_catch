
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Fish,
  Settings,
  Store,
  LogOut,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Manage Fish",
    path: "/admin/fish",
    icon: Fish,
  },
  {
    name: "Shop Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          w-64 h-screen flex-shrink-0
          bg-[#082f49] text-white p-5
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <Store size={28} className="text-teal-300" />

            <div>
              <h2 className="font-bold text-lg">Fresh Catch</h2>
              <p className="text-xs text-sky-200">Admin Panel</p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl text-sm transition ${
                    isActive
                      ? "bg-teal-600 text-white"
                      : "text-sky-100 hover:bg-white/10"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="border-t border-white/20 mt-10 pt-5">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 p-3 text-sm text-sky-100 hover:bg-white/10 rounded-xl"
          >
            <LogOut size={19} />
            Back to Website
          </NavLink>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
