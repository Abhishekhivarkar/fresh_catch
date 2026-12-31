import { useEffect, useState } from "react";
import {
  Fish,
  PackageCheck,
  PackageX,
  Tags,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import { getAllFish } from "../../services/fishService";

function Dashboard() {
  const [stats, setStats] = useState({
    totalFish: 0,
    availableStock: 0,
    outOfStock: 0,
    categories: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch live dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const fishList = await getAllFish();

        const availableStock = fishList.filter(
          (fish) => fish.inStock
        ).length;

        const outOfStock = fishList.filter(
          (fish) => !fish.inStock
        ).length;

        const uniqueCategories = new Set(
          fishList.map((fish) => fish.category)
        );

        setStats({
          totalFish: fishList.length,
          availableStock,
          outOfStock,
          categories: uniqueCategories.size,
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Each card gets its own gradient + icon color theme
  const statCards = [
    {
      title: "Total Fish",
      value: stats.totalFish,
      icon: Fish,
      gradient: "from-teal-500 to-cyan-500",
      glow: "shadow-teal-500/25",
      bg: "bg-teal-50",
      iconColor: "text-teal-600",
    },
    {
      title: "Available Stock",
      value: stats.availableStock,
      icon: PackageCheck,
      gradient: "from-emerald-500 to-green-500",
      glow: "shadow-emerald-500/25",
      bg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Out of Stock",
      value: stats.outOfStock,
      icon: PackageX,
      gradient: "from-rose-500 to-orange-500",
      glow: "shadow-rose-500/25",
      bg: "bg-rose-50",
      iconColor: "text-rose-600",
    },
    {
      title: "Menu Categories",
      value: stats.categories,
      icon: Tags,
      gradient: "from-violet-500 to-fuchsia-500",
      glow: "shadow-violet-500/25",
      bg: "bg-violet-50",
      iconColor: "text-violet-600",
    },
  ];

  // Stagger variants
  const gridContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const cardItem = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-teal-50/40 to-cyan-50/40 flex">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="relative p-6 overflow-hidden">

          {/* Subtle animated background blobs */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <motion.div
              animate={{ scale: [1, 1.2, 1], x: [0, 25, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-20 right-0 w-72 h-72 bg-teal-300/10 rounded-full blur-[90px]"
            />
            <motion.div
              animate={{ scale: [1, 1.25, 1], x: [0, -25, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 w-72 h-72 bg-violet-300/10 rounded-full blur-[90px]"
            />
          </div>

          {/* ---------- Heading ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7"
          >
            <h2 className="text-2xl font-extrabold text-[#082f49] relative inline-block">
              Dashboard Overview
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
                className="absolute left-0 -bottom-1 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"
              />
            </h2>

            <p className="text-sm text-slate-500 mt-2 flex items-center gap-1.5">
              <Sparkles size={14} className="text-amber-400" />
              Welcome to your shop management panel.
            </p>
          </motion.div>

          {/* ---------- Error ---------- */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3 mb-5 text-sm flex items-center gap-2"
              >
                <span className="text-lg">⚠️</span>
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ---------- Stat cards ---------- */}
          <motion.div
            variants={gridContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
          >
            {statCards.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.title}
                  variants={cardItem}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className={`group relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:${stat.glow} transition-shadow duration-500 overflow-hidden`}
                >
                  {/* Gradient top accent bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient}`}
                  />

                  {/* Shine sweep on hover */}
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

                  <div className="relative flex justify-between items-center">
                    <div>
                      <p className="text-sm text-slate-500 font-medium">
                        {stat.title}
                      </p>

                      <h3 className="text-3xl font-extrabold text-[#082f49] mt-2">
                        {loading ? (
                          <motion.span
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{
                              duration: 1.2,
                              repeat: Infinity,
                              delay: index * 0.15,
                            }}
                            className="inline-block"
                          >
                            ...
                          </motion.span>
                        ) : (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 18,
                              delay: 0.15 + index * 0.08,
                            }}
                            className="inline-block"
                          >
                            {stat.value}
                          </motion.span>
                        )}
                      </h3>
                    </div>

                    {/* Icon with gradient bg + hover rotate */}
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.12 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center shadow-lg ${stat.glow}`}
                    >
                      <Icon size={24} />
                    </motion.div>
                  </div>

                  {/* Bottom subtle progress bar (decorative) */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
                    className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${stat.gradient} opacity-40`}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* ---------- Welcome card ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-gradient-to-br from-[#031827] via-[#082f49] to-[#115e59] text-white rounded-2xl p-6 mt-7 overflow-hidden shadow-xl shadow-teal-900/20"
          >
            {/* Animated glow */}
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-16 -right-16 w-64 h-64 bg-teal-400/20 rounded-full blur-[80px]"
            />

            <div className="relative flex items-start gap-4">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0"
              >
                <TrendingUp size={22} className="text-teal-300" />
              </motion.div>

              <div>
                <h3 className="text-lg font-bold">
                  Welcome to Admin Panel
                </h3>

                <p className="text-sm text-teal-100/90 mt-2 leading-relaxed">
                  From here you will be able to manage fish,
                  update prices, control stock and modify shop settings.
                </p>
              </div>
            </div>
          </motion.div>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;