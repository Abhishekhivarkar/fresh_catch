
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Fish, ShoppingCart, Pencil } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { getSettings } from "../../services/settingsService";
import defaultSettings from "../../data/defaultSettings";

function Navbar() {
  const { cartCount } = useCart();

  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (error) {
        console.error("Navbar settings fetch failed:", error);
      }
    };

    fetchSettings();
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#082f49] to-[#0d9488] flex items-center justify-center text-white shrink-0">
            <Fish size={24} />
          </div>

          <div className="min-w-0">
            <h1 className="font-bold text-[#082f49] text-base sm:text-lg leading-tight truncate">
              {settings.shopName}
            </h1>

            <p className="text-[11px] sm:text-xs text-slate-500 truncate">
              {settings.tagline}
            </p>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-[#082f49] border border-slate-200"
          >
            <Pencil size={16} />
            <span>Edit</span>
          </Link>

          <Link
            to="/order"
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#082f49] hover:bg-[#0c4a6e] text-white"
          >
            <ShoppingCart size={16} />

            <span className="hidden sm:inline">
              Order
            </span>

            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#14b8a6] text-white text-xs font-bold">
              {cartCount}
            </span>
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
