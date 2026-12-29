import { useState } from "react";
import {
  Store,
  Phone,
  MapPin,
  Save,
  RotateCcw,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import defaultSettings from "../../data/defaultSettings";

function ShopSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const savedSettings = localStorage.getItem(
        "fresh-catch-settings"
      );

      return savedSettings
        ? { ...defaultSettings, ...JSON.parse(savedSettings) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!/^\d{10,15}$/.test(settings.whatsappNumber)) {
      setMessage("Enter a valid WhatsApp number with country code.");
      return;
    }

    localStorage.setItem(
      "fresh-catch-settings",
      JSON.stringify(settings)
    );

    setMessage("Shop settings saved successfully!");
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Reset all settings to default?"
    );

    if (!confirmed) return;

    setSettings(defaultSettings);

    localStorage.removeItem("fresh-catch-settings");

    setMessage("Settings reset to default.");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0">

        <AdminHeader />

        <main className="p-4 sm:p-6">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#082f49]">
              Shop Settings
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage your shop information.
            </p>
          </div>

          <div className="max-w-3xl bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">

            <form onSubmit={handleSave} className="space-y-6">

              {/* Shop Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Store size={17} />
                  Shop Name
                </label>

                <input
                  type="text"
                  name="shopName"
                  value={settings.shopName}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl p-3 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* Tagline */}
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Shop Tagline
                </label>

                <input
                  type="text"
                  name="tagline"
                  value={settings.tagline}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* WhatsApp */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Phone size={17} />
                  WhatsApp Number
                </label>

                <input
                  type="tel"
                  name="whatsappNumber"
                  value={settings.whatsappNumber}
                  onChange={handleChange}
                  placeholder="919XXXXXXXXX"
                  required
                  className="w-full border rounded-xl p-3 mt-2 outline-none focus:border-teal-500"
                />

                <p className="text-xs text-slate-400 mt-1">
                  Include country code. Example: 919284857711
                </p>
              </div>

              {/* Location */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <MapPin size={17} />
                  Shop Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={settings.location}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl p-3 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* Message */}
              {message && (
                <div className="bg-teal-50 text-teal-700 p-3 rounded-lg text-sm">
                  {message}
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 pt-3">

                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#082f49] hover:bg-teal-700 text-white rounded-xl py-3 font-semibold"
                >
                  <Save size={18} />
                  Save Settings
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 border border-slate-300 rounded-xl px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw size={17} />
                  Reset
                </button>

              </div>

            </form>
          </div>

        </main>
      </div>
    </div>
  );
}

export default ShopSettings;