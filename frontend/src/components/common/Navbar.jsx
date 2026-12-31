import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Fish, ShoppingCart, Pencil } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useCart } from "../../context/CartContext";
import { getSettings } from "../../services/settingsService";
import defaultSettings from "../../data/defaultSettings";

function Navbar() {
  const { cartCount } = useCart();

  const [settings, setSettings] = useState(defaultSettings);
  const [scrolled, setScrolled] = useState(false);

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

  // Scroll shadow effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-30 backdrop-blur-xl border-b transition-all duration-500 ${
        scrolled
          ? "bg-white/80 border-teal-200 shadow-lg shadow-teal-500/5"
          : "bg-white/95 border-slate-200 shadow-sm"
      }`}
    >
      {/* Shimmering top accent line */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[linear-gradient(90deg,transparent,#14b8a6,transparent,#22d3ee,transparent)] bg-[length:200%_100%]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

        {/* ---------- Brand ---------- */}
        <Link to="/" className="flex items-center gap-2.5 min-w-0 group">
          <motion.div
            whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
            transition={{ duration: 0.5 }}
            className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#082f49] via-teal-700 to-[#0d9488] flex items-center justify-center text-white shrink-0 shadow-lg shadow-teal-500/25"
          >
            {/* Glow pulse */}
            <motion.span
              animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.15, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-xl bg-teal-400/30 blur-md"
            />
            <Fish size={24} className="relative z-10" />
          </motion.div>

          <div className="min-w-0">
            <h1 className="font-bold text-[#082f49] text-base sm:text-lg leading-tight truncate group-hover:text-teal-700 transition-colors">
              {settings.shopName}
            </h1>

            <p className="text-[11px] sm:text-xs text-slate-500 truncate">
              {settings.tagline}
            </p>
          </div>
        </Link>

        {/* ---------- Right Actions ---------- */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">

          {/* Edit button */}
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-slate-100 to-slate-50 hover:from-teal-50 hover:to-cyan-50 text-[#082f49] border border-slate-200 hover:border-teal-300 transition-colors shadow-sm"
            >
              <Pencil size={16} />
              <span>Edit</span>
            </Link>
          </motion.div>

          {/* Order button */}
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/order"
              className="group relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#082f49] to-teal-700 hover:from-teal-700 hover:to-cyan-600 text-white shadow-lg shadow-teal-500/20 transition-all overflow-hidden"
            >
              {/* Shine sweep */}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

              <ShoppingCart size={16} className="relative z-10" />

              <span className="hidden sm:inline relative z-10">Order</span>

              {/* Cart count badge with pop animation */}
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="relative z-10 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold shadow-md shadow-orange-500/30"
                >
                  {cartCount}
                </motion.span>
              </AnimatePresence>
            </Link>
          </motion.div>
        </div>

      </div>
    </motion.header>
  );
}

export default Navbar;