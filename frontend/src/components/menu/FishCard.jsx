import { useState } from "react";
import { Plus, Minus, ShoppingCart, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";

const cutStyles = [
  "Curry Cut",
  "Fry Slices",
  "Whole Cleaned",
  "Boneless / Fillet",
];

function FishCard({ fish }) {
  console.log("Fish:", fish.name);
console.log("Individual Image:", fish.imageUrl);
console.log("Category:", fish.fishCategory);
console.log("Category Image:", fish.fishCategory?.imageUrl);
  const [weight, setWeight] = useState("200");
  const [unit, setUnit] = useState("g");
  const [quantity, setQuantity] = useState(1);
  const [cutStyle, setCutStyle] = useState("Curry Cut");
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  const pricePerKg =
    Number(fish.pricePerKg) ||
    (fish.unit === "500g"
      ? Number(fish.price) * 2
      : Number(fish.price));

  const weightInGrams = Number(weight) * (unit === "kg" ? 1000 : 1);

  const totalWeight = weightInGrams * quantity;

  const singleItemPrice = (pricePerKg * weightInGrams) / 1000;
  const totalPrice = singleItemPrice * quantity;

  const isValid =
    Number(weight) > 0 &&
    totalWeight <= 100000 &&
    Number.isFinite(totalPrice);

  const handleAddToCart = () => {
    if (!isValid) return;

    addToCart(fish, weightInGrams, cutStyle, quantity);

    setQuantity(1);

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl border border-teal-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-teal-500/15 hover:border-teal-300 transition-all duration-500"
    >

      {/* ---------- Fish Image ---------- */}
      <div className="h-48 bg-gradient-to-br from-cyan-200 via-teal-300 to-emerald-200 relative overflow-hidden">

        {fish.imageUrl || fish.fishCategory?.imageUrl ? (
          <motion.img
            src={fish.imageUrl || fish.fishCategory?.imageUrl}
            alt={fish.name}
            loading="lazy"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ) : (
          <motion.div
            className="w-full h-full flex items-center justify-center"
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <span className="text-7xl drop-shadow-lg">
              {fish.emoji || "🐟"}
            </span>
          </motion.div>
        )}

        {/* Shine sweep on hover */}
        <motion.div
          initial={{ x: "-100%" }}
          whileHover={{ x: "200%" }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
        />

        {/* Tag badge — warm coral/amber */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg shadow-orange-500/30"
        >
          {fish.tag}
        </motion.span>

        {/* Out of stock overlay */}
        <AnimatePresence>
          {!fish.inStock && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-rose-900/60 backdrop-blur-[2px] flex items-center justify-center text-white font-bold text-lg"
            >
              Out of Stock
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 space-y-4">

        {/* ---------- Fish Details ---------- */}
        <div>
          <h3 className="text-lg font-bold text-[#082f49] group-hover:text-teal-600 transition-colors">
            {fish.name}
          </h3>

          <p className="text-sm text-slate-500">
            {fish.subtitle} • {fish.localName}
          </p>

          <p className="text-xs text-teal-600/80 font-medium mt-1">
            {fish.category}
          </p>
        </div>

        {/* ---------- Price ---------- */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          <p className="text-xl font-extrabold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            ₹{pricePerKg} / kg
          </p>
        </motion.div>

        {/* ---------- Cut Style ---------- */}
        <div>
          <label className="text-xs font-semibold text-teal-700">
            Select Cut Style
          </label>

          <select
            disabled={!fish.inStock}
            value={cutStyle}
            onChange={(e) => setCutStyle(e.target.value)}
            className="w-full mt-1 p-3 rounded-xl border border-teal-100 bg-teal-50/40 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition disabled:bg-slate-100"
          >
            {cutStyles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        {/* ---------- Weight Selection ---------- */}
        <div>
          <label className="text-xs font-semibold text-teal-700">
            Select Weight
          </label>

          <div className="flex gap-2 mt-1">
            <input
              type="number"
              min="1"
              step="1"
              disabled={!fish.inStock}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full min-w-0 p-3 rounded-xl border border-teal-100 bg-teal-50/40 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition disabled:bg-slate-100"
            />

            <select
              disabled={!fish.inStock}
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="p-3 rounded-xl border border-teal-100 bg-teal-50/40 outline-none focus:border-teal-500 focus:ring-2 focus:ring-cyan-200 transition disabled:bg-slate-100"
            >
              <option value="g">Grams</option>
              <option value="kg">KG</option>
            </select>
          </div>
        </div>

        {/* ---------- Quantity ---------- */}
        <div>
          <label className="text-xs font-semibold text-teal-700">
            Quantity
          </label>

          <div className="flex items-center gap-4 mt-1">
            <div className="flex items-center gap-5 border border-teal-200 bg-teal-50/50 rounded-xl px-4 py-3">
              <motion.button
                whileTap={{ scale: 0.85 }}
                disabled={!fish.inStock || quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-teal-700 disabled:opacity-30"
              >
                <Minus size={18} />
              </motion.button>

              <AnimatePresence mode="popLayout">
                <motion.span
                  key={quantity}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="font-bold text-sm min-w-4 text-center text-[#082f49]"
                >
                  {quantity}
                </motion.span>
              </AnimatePresence>

              <motion.button
                whileTap={{ scale: 0.85 }}
                disabled={!fish.inStock}
                onClick={() => setQuantity((q) => q + 1)}
                className="text-teal-700"
              >
                <Plus size={18} />
              </motion.button>
            </div>

            <span className="text-xs text-slate-500">
              {totalWeight >= 1000
                ? `${(totalWeight / 1000).toFixed(2)} kg`
                : `${totalWeight} g`}{" "}
              total
            </span>
          </div>
        </div>

        {/* ---------- Total Price ---------- */}
        <motion.div
          layout
          className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-xl p-4 flex items-center justify-between"
        >
          <span className="text-sm text-teal-700 font-medium">
            Total Price
          </span>

          <AnimatePresence mode="popLayout">
            <motion.span
              key={totalPrice.toFixed(2)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-extrabold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent"
            >
              ₹{totalPrice.toFixed(2)}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* ---------- Add to Cart ---------- */}
        <motion.button
          disabled={!fish.inStock || !isValid}
          onClick={handleAddToCart}
          whileHover={fish.inStock && isValid ? { scale: 1.03, y: -2 } : {}}
          whileTap={fish.inStock && isValid ? { scale: 0.97 } : {}}
          className={`relative w-full flex items-center justify-center gap-2 rounded-xl py-3 font-semibold transition overflow-hidden ${
            added
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
              : "bg-gradient-to-r from-[#082f49] to-teal-700 hover:from-teal-700 hover:to-cyan-600 disabled:from-slate-300 disabled:to-slate-300 text-white"
          }`}
        >
          {/* Shine sweep */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

          <AnimatePresence mode="wait">
            {added ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="flex items-center gap-2"
              >
                <Check size={18} />
                Added!
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <ShoppingCart size={18} />
                Add to Order
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

      </div>
    </motion.div>
  );
}

export default FishCard;