
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Fish,
  Settings,
  Store,
  LogOut,
  Menu,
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

function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-[60] bg-[#082f49] text-white p-2.5 rounded-lg shadow-lg"
        aria-label="Open sidebar"
      >
        <Menu size={23} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="md:hidden fixed inset-0 bg-black/50 z-[60]"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-[70]
          h-screen w-72 md:w-64 shrink-0
          bg-[#082f49] text-white
          flex flex-col p-5
          transition-transform duration-300 ease-in-out
          md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* Logo and Close Button */}
        <div className="flex items-center justify-between gap-3 mb-10">

          <div className="flex items-center gap-3">
            <Store size={28} className="text-teal-300" />

            <div>
              <h2 className="font-bold text-lg">
                Fresh Catch
              </h2>

              <p className="text-xs text-sky-200">
                Admin Panel
              </p>
            </div>
          </div>

          <button
            onClick={closeSidebar}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            aria-label="Close sidebar"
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
                onClick={closeSidebar}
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

        {/* Back to Website */}
        <div className="border-t border-white/20 mt-10 pt-5">

          <NavLink
            to="/"
            onClick={closeSidebar}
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
