const categories = [
  "All",
  "Sea Fish",
  "Freshwater",
  "Shellfish",
];

function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
            activeCategory === category
              ? "bg-[#082f49] text-white border-[#082f49]"
              : "bg-white text-slate-600 border-slate-200 hover:border-teal-500"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;