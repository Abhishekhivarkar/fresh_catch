import {
  Fish,
  PackageCheck,
  PackageX,
  IndianRupee,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";

function Dashboard() {
  const stats = [
    {
      title: "Total Fish",
      value: "7",
      icon: Fish,
    },
    {
      title: "Available Stock",
      value: "6",
      icon: PackageCheck,
    },
    {
      title: "Out of Stock",
      value: "1",
      icon: PackageX,
    },
    {
      title: "Menu Categories",
      value: "3",
      icon: IndianRupee,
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

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {stats.map((stat) => {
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
                        {stat.value}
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