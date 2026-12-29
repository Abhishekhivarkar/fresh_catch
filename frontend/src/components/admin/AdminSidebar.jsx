import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Fish,
  Settings,
  Store,
  LogOut,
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

function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#082f49] text-white p-5">

      <div className="flex items-center gap-3 mb-10">
        <Store size={28} className="text-teal-300" />

        <div>
          <h2 className="font-bold">Fresh Catch</h2>
          <p className="text-xs text-sky-200">Admin Panel</p>
        </div>
      </div>

      <nav className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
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

      <div className="border-t border-white/20 mt-10 pt-5">
        <NavLink
          to="/"
          className="flex items-center gap-3 p-3 text-sm text-sky-100 hover:bg-white/10 rounded-xl"
        >
          <LogOut size={19} />
          Back to Website
        </NavLink>
      </div>

    </aside>
  );
}

export default AdminSidebar;