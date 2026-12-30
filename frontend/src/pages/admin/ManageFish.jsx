
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import {
  getAllFish,
  createFish,
  updateFish,
  deleteFish,
} from "../../services/fishService";

const emptyForm = {
  name: "",
  subtitle: "",
  localName: "",
  category: "Sea Fish",
  price: "",
  unit: "500g",
  emoji: "🐟",
  tag: "Fresh Catch",
  inStock: true,
};

function ManageFish() {
  const [fishList, setFishList] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch fish from MongoDB
  const fetchFish = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllFish();
      setFishList(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load fish inventory."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFish();
  }, []);

  const filteredFish = fishList.filter((fish) =>
    fish.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add or update fish
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const fishData = {
        ...form,
        price: Number(form.price),
      };

      if (editingId) {
        await updateFish(editingId, fishData);
      } else {
        await createFish(fishData);
      }

      closeForm();
      await fetchFish();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save fish."
      );
    } finally {
      setSaving(false);
    }
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (fish) => {
    setEditingId(fish._id);

    setForm({
      ...fish,
      price: String(fish.price),
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  // Delete fish from MongoDB
  const handleDeleteFish = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this fish?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteFish(id);

      setFishList((prev) =>
        prev.filter((fish) => fish._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete fish."
      );
    }
  };

  // Update stock status in MongoDB
  const toggleStock = async (fish) => {
    try {
      setError("");

      const updatedFish = await updateFish(fish._id, {
        inStock: !fish.inStock,
      });

      setFishList((prev) =>
        prev.map((item) =>
          item._id === fish._id ? updatedFish : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update stock."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-4 sm:p-6">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#082f49]">
                Manage Fish
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Add, edit and manage your fish inventory.
              </p>
            </div>

            <button
              onClick={openAddForm}
              className="flex items-center gap-2 bg-[#082f49] hover:bg-teal-700 text-white px-4 py-3 rounded-xl text-sm font-semibold"
            >
              <Plus size={18} />
              Add New Fish
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-5 text-sm">
              {error}
            </div>
          )}

          {/* Search */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 mb-5">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fish by name..."
                className="w-full border rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:border-teal-500"
              />
            </div>
          </div>

          {/* Fish table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-4 border-b">
              <h3 className="font-bold text-[#082f49]">
                Fish Inventory ({filteredFish.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-4">Fish</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center p-8 text-slate-500">
                        Loading fish inventory...
                      </td>
                    </tr>
                  ) : (
                    <>
                      {filteredFish.map((fish) => (
                        <tr key={fish._id}>
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <span className="text-3xl">
                                {fish.emoji}
                              </span>

                              <div>
                                <p className="font-bold text-[#082f49]">
                                  {fish.name}
                                </p>

                                <p className="text-xs text-slate-500">
                                  {fish.subtitle}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="p-4 text-slate-600">
                            {fish.category}
                          </td>

                          <td className="p-4 font-semibold">
                            ₹{fish.price} / {fish.unit}
                          </td>

                          <td className="p-4">
                            <button
                              onClick={() => toggleStock(fish)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                                fish.inStock
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {fish.inStock ? "In Stock" : "Out of Stock"}
                            </button>
                          </td>

                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => openEditForm(fish)}
                                className="text-blue-600 hover:text-blue-800"
                                aria-label={`Edit ${fish.name}`}
                              >
                                <Pencil size={18} />
                              </button>

                              <button
                                onClick={() => handleDeleteFish(fish._id)}
                                className="text-red-500 hover:text-red-700"
                                aria-label={`Delete ${fish.name}`}
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filteredFish.length === 0 && (
                        <tr>
                          <td
                            colSpan="5"
                            className="text-center p-8 text-slate-500"
                          >
                            No fish found.
                          </td>
                        </tr>
                      )}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center p-5 border-b">
                  <h3 className="text-lg font-bold text-[#082f49]">
                    {editingId ? "Edit Fish" : "Add New Fish"}
                  </h3>

                  <button onClick={closeForm}>
                    <X size={22} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                  <div>
                    <label className="text-sm font-semibold">
                      Fish Name
                    </label>

                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Example: Surmai"
                      className="w-full border rounded-lg p-3 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold">
                      Subtitle
                    </label>

                    <input
                      name="subtitle"
                      value={form.subtitle}
                      onChange={handleChange}
                      placeholder="Example: Kingfish"
                      className="w-full border rounded-lg p-3 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold">
                      Local Name / Description
                    </label>

                    <input
                      name="localName"
                      value={form.localName}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold">
                        Price (₹)
                      </label>

                      <input
                        name="price"
                        type="number"
                        min="1"
                        value={form.price}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3 mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold">
                        Unit
                      </label>

                      <select
                        name="unit"
                        value={form.unit}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3 mt-1"
                      >
                        <option value="500g">500g</option>
                        <option value="1kg">1kg</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold">
                      Category
                    </label>

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 mt-1"
                    >
                      <option value="Sea Fish">Sea Fish</option>
                      <option value="Freshwater">Freshwater</option>
                      <option value="Shellfish">Shellfish</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold">
                        Emoji
                      </label>

                      <input
                        name="emoji"
                        value={form.emoji}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3 mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold">
                        Tag
                      </label>

                      <input
                        name="tag"
                        value={form.tag}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3 mt-1"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      name="inStock"
                      checked={form.inStock}
                      onChange={handleChange}
                    />
                    Available in stock
                  </label>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={closeForm}
                      className="flex-1 border rounded-lg py-3 font-semibold"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 bg-[#082f49] disabled:opacity-60 text-white rounded-lg py-3 font-semibold flex items-center justify-center gap-2"
                    >
                      <Save size={17} />
                      {saving ? "Saving..." : "Save Fish"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ManageFish;
