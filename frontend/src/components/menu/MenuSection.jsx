import { useState } from "react";
import defaultMenu from "../../data/defaultMenu";
import CategoryFilter from "./CategoryFilter";
import FishCard from "./FishCard";

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredFish =
    activeCategory === "All"
      ? defaultMenu
      : defaultMenu.filter(
          (fish) => fish.category === activeCategory
        );

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

      {/* Heading */}
      <div className="mb-7">
        <p className="text-sm font-semibold text-teal-600 mb-2">
          FRESH FROM THE MARKET
        </p>

        <h2 className="text-3xl font-extrabold text-[#082f49]">
          Today's Fish Menu
        </h2>

        <p className="text-slate-500 mt-2 text-sm">
          Choose your favourite fish and customize your cut.
        </p>
      </div>

      {/* Category filter */}
      <div className="mb-7">
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* Fish cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {filteredFish.map((fish) => (
          <FishCard
            key={fish.id}
            fish={fish}
          />
        ))}

      </div>

      {filteredFish.length === 0 && (
        <p className="text-center text-slate-500 py-10">
          No fish available in this category.
        </p>
      )}

    </section>
  );
}

export default MenuSection;