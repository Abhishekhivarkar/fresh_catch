
// import { useEffect, useState } from "react";
// import {
//   Plus,
//   Search,
//   Pencil,
//   Trash2,
//   X,
//   Save,
// } from "lucide-react";

// import AdminSidebar from "../../components/admin/AdminSidebar";
// import AdminHeader from "../../components/admin/AdminHeader";
// import {
//   getAllFish,
//   createFish,
//   updateFish,
//   deleteFish,
// } from "../../services/fishService";
// import {
//   getAllFishCategories,
//   createFishCategory,
// } from "../../services/fishCategoryService";
// const emptyForm = {
//   name: "",
//   subtitle: "",
//   localName: "",
//   category: "Sea Fish",
//   fishCategory: "",
//   pricePerKg: "",
//   emoji: "🐟",
//   tag: "Fresh Catch",
//   inStock: true,
// };

// function ManageFish() {
//   const [fishList, setFishList] = useState([]);
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState(emptyForm);
// const [fishCategories, setFishCategories] = useState([]);
// const [categoryLoading, setCategoryLoading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
// const [selectedImage, setSelectedImage] = useState(null);
// const [showCategoryForm, setShowCategoryForm] = useState(false);
// const [newCategoryName, setNewCategoryName] = useState("");
// const [newCategoryImage, setNewCategoryImage] = useState(null);
// const [categorySaving, setCategorySaving] = useState(false);
//   // Fetch fish from MongoDB
//   const fetchFish = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const data = await getAllFish();
//       setFishList(data);
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to load fish inventory."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };
// const fetchCategories = async () => {
//   try {
//     setCategoryLoading(true);

//     const data = await getAllFishCategories();

//     setFishCategories(data);
//   } catch (err) {
//     setError(
//       err.response?.data?.message ||
//       "Failed to load fish categories."
//     );
//   } finally {
//     setCategoryLoading(false);
//   }
// };


// const handleCreateCategory = async (e) => {
//   e.preventDefault();

//   if (!newCategoryName.trim() || !newCategoryImage) {
//     setError("Species name and image are required.");
//     return;
//   }

//   try {
//     setCategorySaving(true);
//     setError("");

//     const categoryData = new FormData();

//     categoryData.append("name", newCategoryName.trim());
//     categoryData.append("image", newCategoryImage);

//     const newCategory = await createFishCategory(categoryData);

//     // Refresh categories from MongoDB
//     await fetchCategories();

//     // Automatically select newly created species
//     setForm((prev) => ({
//       ...prev,
//       fishCategory: newCategory._id,
//     }));

//     setNewCategoryName("");
//     setNewCategoryImage(null);
//     setShowCategoryForm(false);
//   } catch (err) {
//     setError(
//       err.response?.data?.message ||
//       "Failed to create species category."
//     );
//   } finally {
//     setCategorySaving(false);
//   }
// };

// useEffect(() => {
//   fetchFish();
//   fetchCategories();
// }, []);

//   const filteredFish = fishList.filter((fish) =>
//     fish.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   // Add or update fish
 
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     setSaving(true);
//     setError("");

//     const formData = new FormData();

//     Object.entries(form).forEach(([key, value]) => {
//       if (value !== null && value !== undefined) {
//         formData.append(key, value);
//       }
//     });

//     if (selectedImage) {
//       formData.append("image", selectedImage);
//     }

//     if (editingId) {
//       await updateFish(editingId, formData);
//     } else {
//       await createFish(formData);
//     }

//     closeForm();
//     await fetchFish();
//   } catch (err) {
//     setError(
//       err.response?.data?.message || "Failed to save fish."
//     );
//   } finally {
//     setSaving(false);
//   }
// };


// const openAddForm = () => {
//   setEditingId(null);
//   setForm(emptyForm);
//   setSelectedImage(null);
//   setShowForm(true);
// };


// const openEditForm = (fish) => {
//   setEditingId(fish._id);

//   const oldPricePerKg =
//     fish.pricePerKg ??
//     (fish.unit === "500g"
//       ? fish.price * 2
//       : fish.price);

//   setForm({
//     ...fish,
//     pricePerKg: String(oldPricePerKg),
//     fishCategory: fish.fishCategory?._id || "",
//   });

//   setSelectedImage(null);
//   setShowForm(true);
// };


// const closeForm = () => {
//   setShowForm(false);
//   setEditingId(null);
//   setForm(emptyForm);
//   setSelectedImage(null);
// };

//   // Delete fish from MongoDB
//   const handleDeleteFish = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this fish?"
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       await deleteFish(id);

//       setFishList((prev) =>
//         prev.filter((fish) => fish._id !== id)
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to delete fish."
//       );
//     }
//   };

//   // Update stock status in MongoDB
//   const toggleStock = async (fish) => {
//     try {
//       setError("");

//       const updatedFish = await updateFish(fish._id, {
//         inStock: !fish.inStock,
//       });

//       setFishList((prev) =>
//         prev.map((item) =>
//           item._id === fish._id ? updatedFish : item
//         )
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to update stock."
//       );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-100 flex">
//       <AdminSidebar />

//       <div className="flex-1 min-w-0">
//         <AdminHeader />

//         <main className="p-4 sm:p-6">
//           <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
//             <div>
//               <h2 className="text-2xl font-bold text-[#082f49]">
//                 Manage Fish
//               </h2>

//               <p className="text-sm text-slate-500 mt-1">
//                 Add, edit and manage your fish inventory.
//               </p>
//             </div>

//             <button
//               onClick={openAddForm}
//               className="flex items-center gap-2 bg-[#082f49] hover:bg-teal-700 text-white px-4 py-3 rounded-xl text-sm font-semibold"
//             >
//               <Plus size={18} />
//               Add New Fish
//             </button>
//           </div>

//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-5 text-sm">
//               {error}
//             </div>
//           )}

//           {/* Search */}
//           <div className="bg-white border border-slate-200 rounded-xl p-4 mb-5">
//             <div className="relative">
//               <Search
//                 size={19}
//                 className="absolute left-3 top-3 text-slate-400"
//               />

//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search fish by name..."
//                 className="w-full border rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:border-teal-500"
//               />
//             </div>
//           </div>

//           {/* Fish table */}
//           <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
//             <div className="p-4 border-b">
//               <h3 className="font-bold text-[#082f49]">
//                 Fish Inventory ({filteredFish.length})
//               </h3>
//             </div>

//             <div className="overflow-x-auto">
//               <table className="w-full text-sm text-left">
//                 <thead className="bg-slate-50 text-slate-500">
//                   <tr>
//                     <th className="p-4">Fish</th>
//                     <th className="p-4">Category</th>
//                     <th className="p-4">Price</th>
//                     <th className="p-4">Stock</th>
//                     <th className="p-4">Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y">
//                   {loading ? (
//                     <tr>
//                       <td colSpan="5" className="text-center p-8 text-slate-500">
//                         Loading fish inventory...
//                       </td>
//                     </tr>
//                   ) : (
//                     <>
//                       {filteredFish.map((fish) => (
//                         <tr key={fish._id}>
//                           <td className="p-4">
//                             <div className="flex items-center gap-3">
//                           <div className="w-12 h-12 rounded-xl overflow-hidden bg-sky-100 flex items-center justify-center shrink-0">
//   {fish.imageUrl || fish.fishCategory?.imageUrl ? (
//     <img
//       src={fish.imageUrl || fish.fishCategory?.imageUrl}
//       alt={fish.name}
//       className="w-full h-full object-cover"
//       loading="lazy"
//     />
//   ) : (
//     <span className="text-3xl">
//       {fish.emoji || "🐟"}
//     </span>
//   )}
// </div>

//                               <div>
//                                 <p className="font-bold text-[#082f49]">
//                                   {fish.name}
//                                 </p>

//                                 <p className="text-xs text-slate-500">
//                                   {fish.subtitle}
//                                 </p>
//                               </div>
//                             </div>
//                           </td>

//                           <td className="p-4 text-slate-600">
//                             {fish.category}
//                           </td>

//                          <td className="p-4 font-semibold">
//   ₹
//   {fish.pricePerKg ??
//     (fish.unit === "500g"
//       ? fish.price * 2
//       : fish.price)}
//   / kg
// </td>

//                           <td className="p-4">
//                             <button
//                               onClick={() => toggleStock(fish)}
//                               className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
//                                 fish.inStock
//                                   ? "bg-green-100 text-green-700"
//                                   : "bg-red-100 text-red-700"
//                               }`}
//                             >
//                               {fish.inStock ? "In Stock" : "Out of Stock"}
//                             </button>
//                           </td>

//                           <td className="p-4">
//                             <div className="flex items-center gap-3">
//                               <button
//                                 onClick={() => openEditForm(fish)}
//                                 className="text-blue-600 hover:text-blue-800"
//                                 aria-label={`Edit ${fish.name}`}
//                               >
//                                 <Pencil size={18} />
//                               </button>

//                               <button
//                                 onClick={() => handleDeleteFish(fish._id)}
//                                 className="text-red-500 hover:text-red-700"
//                                 aria-label={`Delete ${fish.name}`}
//                               >
//                                 <Trash2 size={18} />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}

//                       {filteredFish.length === 0 && (
//                         <tr>
//                           <td
//                             colSpan="5"
//                             className="text-center p-8 text-slate-500"
//                           >
//                             No fish found.
//                           </td>
//                         </tr>
//                       )}
//                     </>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Add/Edit Form */}
//           {showForm && (
//             <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//               <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center p-5 border-b">
//                   <h3 className="text-lg font-bold text-[#082f49]">
//                     {editingId ? "Edit Fish" : "Add New Fish"}
//                   </h3>

//                   <button onClick={closeForm}>
//                     <X size={22} />
//                   </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="p-5 space-y-4">
//                   {/* Fish Image Upload */}
// {/* <div>
//   <label className="text-sm font-semibold">
//     Fish Image
//   </label>

//   <div className="mt-2">
//     {(selectedImage || form.imageUrl) && (
//       <img
//         src={
//           selectedImage
//             ? URL.createObjectURL(selectedImage)
//             : form.imageUrl
//         }
//         alt="Fish preview"
//         className="w-full h-40 object-cover rounded-xl mb-3"
//       />
//     )}

//     <input
//       type="file"
//       accept="image/*"
//       onChange={(e) => {
//         const file = e.target.files[0];
//         if (file) {
//           setSelectedImage(file);
//         }
//       }}
//       className="w-full border rounded-lg p-3 text-sm"
//     />

//     <p className="text-xs text-slate-500 mt-1">
//       JPG, PNG or WEBP. Maximum size 5 MB.
//     </p>
//   </div>
// </div> */}
//                   <div>
//                     <label className="text-sm font-semibold">
//                       Fish Name
//                     </label>

//                     <input
//                       name="name"
//                       value={form.name}
//                       onChange={handleChange}
//                       required
//                       placeholder="Example: Surmai"
//                       className="w-full border rounded-lg p-3 mt-1"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm font-semibold">
//                       Subtitle
//                     </label>

//                     <input
//                       name="subtitle"
//                       value={form.subtitle}
//                       onChange={handleChange}
//                       placeholder="Example: Kingfish"
//                       className="w-full border rounded-lg p-3 mt-1"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm font-semibold">
//                       Local Name / Description
//                     </label>

//                     <input
//                       name="localName"
//                       value={form.localName}
//                       onChange={handleChange}
//                       className="w-full border rounded-lg p-3 mt-1"
//                     />
//                   </div>

//                   <div className="grid grid-cols-2 gap-3">
//                    <div>
//   <label className="text-sm font-semibold">
//     Price per KG (₹)
//   </label>

//   <input
//     name="pricePerKg"
//     type="number"
//     min="1"
//     step="0.01"
//     value={form.pricePerKg}
//     onChange={handleChange}
//     required
//     placeholder="Example: 500"
//     className="w-full border rounded-lg p-3 mt-1"
//   />

//   <p className="text-xs text-slate-500 mt-1">
//     Customer quantity ke according price automatically calculate hogi.
//   </p>
// </div>

//                     <div>
//                       <label className="text-sm font-semibold">
//                         Unit
//                       </label>

//                       <select
//                         name="unit"
//                         value={form.unit}
//                         onChange={handleChange}
//                         className="w-full border rounded-lg p-3 mt-1"
//                       >
//                         <option value="500g">500g</option>
//                         <option value="1kg">1kg</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div>
//                     <label className="text-sm font-semibold">
//                       Category
//                     </label>

//                     <select
//                       name="category"
//                       value={form.category}
//                       onChange={handleChange}
//                       className="w-full border rounded-lg p-3 mt-1"
//                     >
//                       <option value="Sea Fish">Sea Fish</option>
//                       <option value="Freshwater">Freshwater</option>
//                       <option value="Shellfish">Shellfish</option>
//                     </select>
//                   </div>

// {/* Fish Species Category */}
// <div>
//   <label className="text-sm font-semibold">
//     Fish Species
//   </label>

//   <select
//     name="fishCategory"
//     value={form.fishCategory || ""}
//     onChange={handleChange}
//     disabled={categoryLoading}
//     className="w-full border rounded-lg p-3 mt-1 disabled:bg-slate-100"
//   >
//     <option value="">
//       {categoryLoading
//         ? "Loading species..."
//         : "Select Fish Species"}
//     </option>

//     {fishCategories.map((item) => (
//       <option key={item._id} value={item._id}>
//         {item.name}
//       </option>
//     ))}
//   </select>

//   {fishCategories.length === 0 && !categoryLoading && (
//     <p className="text-xs text-slate-500 mt-1">
//       No species found. Add a new species below.
//     </p>
//   )}
// </div>


// <button
//   type="button"
//   onClick={() => setShowCategoryForm(true)}
//   className="mt-2 flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
// >
//   <Plus size={16} />
//   Add New Species
// </button>


//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <label className="text-sm font-semibold">
//                         Emoji
//                       </label>

//                       <input
//                         name="emoji"
//                         value={form.emoji}
//                         onChange={handleChange}
//                         className="w-full border rounded-lg p-3 mt-1"
//                       />
//                     </div>

//                     <div>
//                       <label className="text-sm font-semibold">
//                         Tag
//                       </label>

//                       <input
//                         name="tag"
//                         value={form.tag}
//                         onChange={handleChange}
//                         className="w-full border rounded-lg p-3 mt-1"
//                       />
//                     </div>
//                   </div>

//                   <label className="flex items-center gap-2 text-sm font-medium">
//                     <input
//                       type="checkbox"
//                       name="inStock"
//                       checked={form.inStock}
//                       onChange={handleChange}
//                     />
//                     Available in stock
//                   </label>

//                   <div className="flex gap-3 pt-2">
//                     <button
//                       type="button"
//                       onClick={closeForm}
//                       className="flex-1 border rounded-lg py-3 font-semibold"
//                     >
//                       Cancel
//                     </button>

//                     <button
//                       type="submit"
//                       disabled={saving}
//                       className="flex-1 bg-[#082f49] disabled:opacity-60 text-white rounded-lg py-3 font-semibold flex items-center justify-center gap-2"
//                     >
//                       <Save size={17} />
//                       {saving ? "Saving..." : "Save Fish"}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           )}

// {showCategoryForm && (
//   <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
//     <div className="bg-white rounded-2xl w-full max-w-md p-5">

//       <div className="flex justify-between items-center mb-5">
//         <h3 className="text-lg font-bold text-[#082f49]">
//           Add New Species
//         </h3>

//         <button
//           type="button"
//           onClick={() => setShowCategoryForm(false)}
//         >
//           <X size={22} />
//         </button>
//       </div>

//       <form onSubmit={handleCreateCategory} className="space-y-4">

//         <div>
//           <label className="text-sm font-semibold">
//             Species Name
//           </label>

//           <input
//             type="text"
//             value={newCategoryName}
//             onChange={(e) => setNewCategoryName(e.target.value)}
//             placeholder="Example: Salmon"
//             required
//             className="w-full border rounded-lg p-3 mt-1"
//           />
//         </div>

//       <div>
//   <label className="block text-sm font-medium mb-2">
//     Species Image
//   </label>

//   {newCategoryImage ? (
//     <div className="relative w-full max-w-xs">
//       <img
//         src={URL.createObjectURL(newCategoryImage)}
//         alt="Selected species"
//         className="w-full h-40 object-cover rounded-xl border"
//       />

//       <button
//         type="button"
//         onClick={() => setNewCategoryImage(null)}
//         className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
//       >
//         Remove
//       </button>
//     </div>
//   ) : (
//     <input
//       type="file"
//       accept="image/*"
//       onChange={(e) =>
//         setNewCategoryImage(e.target.files[0] || null)
//       }
//       className="w-full"
//     />
//   )}
// </div>

//         <div className="flex gap-3 pt-2">
//           <button
//             type="button"
//             onClick={() => setShowCategoryForm(false)}
//             className="flex-1 border rounded-lg py-3 font-semibold"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={categorySaving}
//             className="flex-1 bg-[#082f49] text-white rounded-lg py-3 font-semibold disabled:opacity-60"
//           >
//             {categorySaving ? "Saving..." : "Save Species"}
//           </button>
//         </div>

//       </form>
//     </div>
//   </div>
// )}

//         </main>
//       </div>
//     </div>
//   );
// }

// export default ManageFish;


import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Fish as FishIcon,
  ImagePlus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import {
  getAllFish,
  createFish,
  updateFish,
  deleteFish,
} from "../../services/fishService";
import {
  getAllFishCategories,
  createFishCategory,
} from "../../services/fishCategoryService";

const emptyForm = {
  name: "",
  subtitle: "",
  localName: "",
  category: "Sea Fish",
  fishCategory: "",
  pricePerKg: "",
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
  const [fishCategories, setFishCategories] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryImage, setNewCategoryImage] = useState(null);
  const [categorySaving, setCategorySaving] = useState(false);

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

  const fetchCategories = async () => {
    try {
      setCategoryLoading(true);

      const data = await getAllFishCategories();

      setFishCategories(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load fish categories."
      );
    } finally {
      setCategoryLoading(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();

    if (!newCategoryName.trim() || !newCategoryImage) {
      setError("Species name and image are required.");
      return;
    }

    try {
      setCategorySaving(true);
      setError("");

      const categoryData = new FormData();

      categoryData.append("name", newCategoryName.trim());
      categoryData.append("image", newCategoryImage);

      const newCategory = await createFishCategory(categoryData);

      // Refresh categories from MongoDB
      await fetchCategories();

      // Automatically select newly created species
      setForm((prev) => ({
        ...prev,
        fishCategory: newCategory._id,
      }));

      setNewCategoryName("");
      setNewCategoryImage(null);
      setShowCategoryForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create species category."
      );
    } finally {
      setCategorySaving(false);
    }
  };

  useEffect(() => {
    fetchFish();
    fetchCategories();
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

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });

      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      if (editingId) {
        await updateFish(editingId, formData);
      } else {
        await createFish(formData);
      }

      closeForm();
      await fetchFish();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save fish.");
    } finally {
      setSaving(false);
    }
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setSelectedImage(null);
    setShowForm(true);
  };

  const openEditForm = (fish) => {
    setEditingId(fish._id);

    const oldPricePerKg =
      fish.pricePerKg ??
      (fish.unit === "500g" ? fish.price * 2 : fish.price);

    setForm({
      ...fish,
      pricePerKg: String(oldPricePerKg),
      fishCategory: fish.fishCategory?._id || "",
    });

    setSelectedImage(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setSelectedImage(null);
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

      setFishList((prev) => prev.filter((fish) => fish._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete fish.");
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
      setError(err.response?.data?.message || "Failed to update stock.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-teal-50/40 to-cyan-50/40 flex">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="relative p-4 sm:p-6 overflow-hidden">

          {/* Animated background blobs */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <motion.div
              animate={{ scale: [1, 1.2, 1], x: [0, 25, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-20 right-0 w-72 h-72 bg-teal-300/10 rounded-full blur-[90px]"
            />
            <motion.div
              animate={{ scale: [1, 1.25, 1], x: [0, -25, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-300/10 rounded-full blur-[90px]"
            />
          </div>

          {/* ---------- Header row ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-between items-center gap-3 mb-6"
          >
            <div>
              <h2 className="text-2xl font-extrabold text-[#082f49] relative inline-block">
                Manage Fish
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
                  className="absolute left-0 -bottom-1 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"
                />
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Add, edit and manage your fish inventory.
              </p>
            </div>

            <motion.button
              onClick={openAddForm}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center gap-2 bg-gradient-to-r from-[#082f49] to-teal-700 hover:from-teal-700 hover:to-cyan-600 text-white px-4 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-teal-500/20 overflow-hidden group"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
              <Plus size={18} className="relative z-10" />
              <span className="relative z-10">Add New Fish</span>
            </motion.button>
          </motion.div>

          {/* ---------- Error ---------- */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3 mb-5 text-sm flex items-center gap-2"
              >
                <span className="text-lg">⚠️</span>
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ---------- Search ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="bg-white/80 backdrop-blur-md border border-teal-100 rounded-2xl p-4 mb-5 shadow-sm"
          >
            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-3.5 text-teal-500"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fish by name..."
                className="w-full border border-teal-100 bg-teal-50/30 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
              />
            </div>
          </motion.div>

          {/* ---------- Fish table ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="bg-white border border-teal-100 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="p-4 border-b border-teal-100 bg-gradient-to-r from-teal-50/60 to-cyan-50/60">
              <h3 className="font-bold text-[#082f49] flex items-center gap-2">
                <FishIcon size={18} className="text-teal-600" />
                Fish Inventory ({filteredFish.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-4 w-[35%]">Fish</th>
                    <th className="p-4 w-[18%]">Category</th>
                    <th className="p-4 w-[17%] text-right">Price</th>
                    <th className="p-4 w-[15%] text-center">Stock</th>
                    <th className="p-4 w-[15%] text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center p-8">
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                          className="inline-flex items-center gap-2 text-teal-600"
                        >
                          <FishIcon size={18} />
                          Loading fish inventory...
                        </motion.div>
                      </td>
                    </tr>
                  ) : (
                    <>
                      {filteredFish.map((fish, index) => (
                        <motion.tr
                          key={fish._id}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: index * 0.05,
                            duration: 0.4,
                            ease: "easeOut",
                          }}
                          className="hover:bg-teal-50/40 transition-colors"
                        >
                          {/* Fish */}
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center shrink-0 shadow-sm">
                                {fish.imageUrl ||
                                fish.fishCategory?.imageUrl ? (
                                  <img
                                    src={
                                      fish.imageUrl ||
                                      fish.fishCategory?.imageUrl
                                    }
                                    alt={fish.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                  />
                                ) : (
                                  <span className="text-3xl">
                                    {fish.emoji || "🐟"}
                                  </span>
                                )}
                              </div>

                              <div className="min-w-0">
                                <p className="font-bold text-[#082f49] truncate">
                                  {fish.name}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {fish.subtitle}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold whitespace-nowrap">
                              {fish.category}
                            </span>
                          </td>

                          {/* Price */}
                          <td className="p-4 text-right font-bold">
                            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent whitespace-nowrap">
                              ₹
                              {fish.pricePerKg ??
                                (fish.unit === "500g"
                                  ? fish.price * 2
                                  : fish.price)}
                              / kg
                            </span>
                          </td>

                          {/* Stock */}
                          <td className="p-4 text-center">
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => toggleStock(fish)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                                fish.inStock
                                  ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                                  : "bg-rose-100 text-rose-700 hover:bg-rose-200"
                              }`}
                            >
                              {fish.inStock
                                ? "In Stock"
                                : "Out of Stock"}
                            </motion.button>
                          </td>

                          {/* Actions */}
                          <td className="p-4">
                            <div className="flex items-center justify-center gap-3">
                              <motion.button
                                whileHover={{ scale: 1.2, rotate: -8 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => openEditForm(fish)}
                                className="text-blue-600 hover:text-blue-800"
                                aria-label={`Edit ${fish.name}`}
                              >
                                <Pencil size={18} />
                              </motion.button>

                              <motion.button
                                whileHover={{ scale: 1.2, rotate: 8 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleDeleteFish(fish._id)}
                                className="text-rose-500 hover:text-rose-700"
                                aria-label={`Delete ${fish.name}`}
                              >
                                <Trash2 size={18} />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}

                      {filteredFish.length === 0 && (
                        <tr>
                          <td
                            colSpan="5"
                            className="text-center p-8 text-slate-500"
                          >
                            <motion.div
                              animate={{ y: [0, -5, 0] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="inline-block text-4xl mb-2"
                            >
                              🐟
                            </motion.div>
                            <p>No fish found.</p>
                          </td>
                        </tr>
                      )}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* ---------- Add/Edit Form Modal ---------- */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, y: 30, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 30, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
                >
                  <div className="flex justify-between items-center p-5 border-b border-teal-100 bg-gradient-to-r from-teal-50/60 to-cyan-50/60 sticky top-0 backdrop-blur-md">
                    <h3 className="text-lg font-bold text-[#082f49]">
                      {editingId ? "Edit Fish" : "Add New Fish"}
                    </h3>

                    <motion.button
                      whileHover={{ rotate: 90, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={closeForm}
                      className="text-slate-500 hover:text-rose-500"
                    >
                      <X size={22} />
                    </motion.button>
                  </div>

                  <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-teal-700">
                        Fish Name
                      </label>

                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Example: Surmai"
                        className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-teal-700">
                        Subtitle
                      </label>

                      <input
                        name="subtitle"
                        value={form.subtitle}
                        onChange={handleChange}
                        placeholder="Example: Kingfish"
                        className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-teal-700">
                        Local Name / Description
                      </label>

                      <input
                        name="localName"
                        value={form.localName}
                        onChange={handleChange}
                        className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold text-teal-700">
                          Price per KG (₹)
                        </label>

                        <input
                          name="pricePerKg"
                          type="number"
                          min="1"
                          step="0.01"
                          value={form.pricePerKg}
                          onChange={handleChange}
                          required
                          placeholder="Example: 500"
                          className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                        />

                        <p className="text-xs text-red-500 mt-1">
                          The price will be automatically calculated 
                          according to customer quantity.
                        </p>
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-teal-700">
                          Unit
                        </label>

                        <select
                          name="unit"
                          value={form.unit}
                          onChange={handleChange}
                          className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                        >
                          <option value="500g">Gram</option>
                          <option value="1kg">Kilogram</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-teal-700">
                        Category
                      </label>

                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                      >
                        <option value="Sea Fish">Sea Fish</option>
                        <option value="Freshwater">Freshwater</option>
                        <option value="Shellfish">Shellfish</option>
                      </select>
                    </div>

                    {/* Fish Species Category */}
                    <div>
                      <label className="text-sm font-semibold text-teal-700">
                        Fish Species
                      </label>

                      <select
                        name="fishCategory"
                        value={form.fishCategory || ""}
                        onChange={handleChange}
                        disabled={categoryLoading}
                        className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition disabled:bg-slate-100"
                      >
                        <option value="">
                          {categoryLoading
                            ? "Loading species..."
                            : "Select Fish Species"}
                        </option>

                        {fishCategories.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.name}
                          </option>
                        ))}
                      </select>

                      {fishCategories.length === 0 && !categoryLoading && (
                        <p className="text-xs text-slate-500 mt-1">
                          No species found. Add a new species below.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowCategoryForm(true)}
                      className="flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors"
                    >
                      <Plus size={16} />
                      Add New Species
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold text-teal-700">
                          Emoji
                        </label>

                        <input
                          name="emoji"
                          value={form.emoji}
                          onChange={handleChange}
                          className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-teal-700">
                          Tag
                        </label>

                        <input
                          name="tag"
                          value={form.tag}
                          onChange={handleChange}
                          className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-sm font-medium text-teal-700 cursor-pointer">
                      <input
                        type="checkbox"
                        name="inStock"
                        checked={form.inStock}
                        onChange={handleChange}
                        className="w-4 h-4 accent-teal-600"
                      />
                      Available in stock
                    </label>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={closeForm}
                        className="flex-1 border border-slate-200 rounded-xl py-3 font-semibold hover:bg-slate-50 transition"
                      >
                        Cancel
                      </button>

                      <motion.button
                        type="submit"
                        disabled={saving}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-gradient-to-r from-[#082f49] to-teal-700 hover:from-teal-700 hover:to-cyan-600 disabled:opacity-60 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition-all"
                      >
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Fish"}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ---------- Species Category Form Modal ---------- */}
          <AnimatePresence>
            {showCategoryForm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, y: 30, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 30, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="bg-white rounded-2xl w-full max-w-md p-5 shadow-2xl"
                >
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-lg font-bold text-[#082f49]">
                      Add New Species
                    </h3>

                    <motion.button
                      whileHover={{ rotate: 90, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      onClick={() => setShowCategoryForm(false)}
                      className="text-slate-500 hover:text-rose-500"
                    >
                      <X size={22} />
                    </motion.button>
                  </div>

                  <form onSubmit={handleCreateCategory} className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-teal-700">
                        Species Name
                      </label>

                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Example: Salmon"
                        required
                        className="w-full border border-teal-100 bg-teal-50/30 rounded-xl p-3 mt-1 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-teal-700 mb-2">
                        Species Image
                      </label>

                      {newCategoryImage ? (
                        <div className="relative w-full max-w-xs">
                          <motion.img
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            src={URL.createObjectURL(newCategoryImage)}
                            alt="Selected species"
                            className="w-full h-40 object-cover rounded-xl border border-teal-100 shadow-sm"
                          />

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => setNewCategoryImage(null)}
                            className="absolute top-2 right-2 bg-rose-600 text-white px-3 py-1 rounded-lg text-sm shadow-md"
                          >
                            Remove
                          </motion.button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-teal-200 rounded-xl bg-teal-50/30 cursor-pointer hover:bg-teal-50 transition-colors">
                          <ImagePlus size={28} className="text-teal-500 mb-2" />
                          <span className="text-xs text-slate-500">
                            Click to upload species image
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              setNewCategoryImage(e.target.files[0] || null)
                            }
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowCategoryForm(false)}
                        className="flex-1 border border-slate-200 rounded-xl py-3 font-semibold hover:bg-slate-50 transition"
                      >
                        Cancel
                      </button>

                      <motion.button
                        type="submit"
                        disabled={categorySaving}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-gradient-to-r from-[#082f49] to-teal-700 hover:from-teal-700 hover:to-cyan-600 text-white rounded-xl py-3 font-semibold disabled:opacity-60 shadow-lg shadow-teal-500/20 transition-all"
                      >
                        {categorySaving ? "Saving..." : "Save Species"}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </main>
      </div>
    </div>
  );
}

export default ManageFish;
