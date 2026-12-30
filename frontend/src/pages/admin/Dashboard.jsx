
import { useEffect, useState } from "react";
import {
  Fish,
  PackageCheck,
  PackageX,
  Tags,
} from "lucide-react";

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

  const statCards = [
    {
      title: "Total Fish",
      value: stats.totalFish,
      icon: Fish,
    },
    {
      title: "Available Stock",
      value: stats.availableStock,
      icon: PackageCheck,
    },
    {
      title: "Out of Stock",
      value: stats.outOfStock,
      icon: PackageX,
    },
    {
      title: "Menu Categories",
      value: stats.categories,
      icon: Tags,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-6">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#082f49]">
              Dashboard Overview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Welcome to your shop management panel.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-5 text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-white rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="text-3xl font-extrabold text-[#082f49] mt-2">
                        {loading ? "..." : stat.value}
                      </h3>
                    </div>

                    <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 mt-7">
            <h3 className="text-lg font-bold text-[#082f49]">
              Welcome to Admin Panel
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              From here you will be able to manage fish,
              update prices, control stock and modify shop settings.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
