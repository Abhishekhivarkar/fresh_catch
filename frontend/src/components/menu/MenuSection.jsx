
import { useEffect, useState } from "react";

import CategoryFilter from "./CategoryFilter";
import FishCard from "./FishCard";
import { getAllFish } from "../../services/fishService";

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [fishList, setFishList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch fish from backend
  useEffect(() => {
    const fetchFish = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllFish();

        // Map MongoDB _id to id for existing cart compatibility
        const formattedFish = data.map((fish) => ({
          ...fish,
          id: fish._id,
        }));

        setFishList(formattedFish);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load fish menu. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFish();
  }, []);

  const filteredFish =
    activeCategory === "All"
      ? fishList
      : fishList.filter(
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

      {/* Loading */}
      {loading && (
        <p className="text-center text-slate-500 py-10">
          Loading fish menu...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="text-center text-red-500 py-10">
          {error}
        </p>
      )}

      {/* Fish cards */}
      {!loading && !error && (
        <>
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
        </>
      )}

    </section>
  );
}

export default MenuSection;
