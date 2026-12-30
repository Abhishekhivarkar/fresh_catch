import { useState } from "react";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
const cutStyles = [
  "Curry Cut",
  "Fry Slices",
  "Whole Cleaned",
  "Boneless / Fillet",
];

function FishCard({ fish }) {
  const [quantity, setQuantity] = useState(1);
  const [cutStyle, setCutStyle] = useState("Curry Cut");
const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">

      {/* Fish image placeholder */}
      <div className="h-36 bg-gradient-to-br from-sky-100 to-teal-100 flex items-center justify-center relative">
        <span className="text-7xl">{fish.emoji}</span>

        <span className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold text-teal-700">
          {fish.tag}
        </span>
      </div>

      <div className="p-4 space-y-3">

        {/* Fish details */}
        <div>
          <h3 className="text-lg font-bold text-[#082f49]">
            {fish.name}
          </h3>

          <p className="text-sm text-slate-500">
            {fish.subtitle} • {fish.localName}
          </p>

          <p className="text-xs text-slate-400 mt-1">
            {fish.category}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-teal-700">
              ₹{fish.price}
            </p>
            <p className="text-xs text-slate-500">
              per {fish.unit}
            </p>
          </div>

          {!fish.inStock && (
            <span className="text-xs font-semibold text-red-500">
              Out of Stock
            </span>
          )}
        </div>

        {/* Cut style */}
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Select Cut Style
          </label>

          <select
  disabled={!fish.inStock}
  value={cutStyle}
  onChange={(e) => setCutStyle(e.target.value)}
  className="w-full mt-1 p-2 rounded-lg border border-slate-200 text-sm outline-none focus:border-teal-500 disabled:bg-slate-100 disabled:opacity-50"
>
            {cutStyles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity and Add button */}
  {/* Quantity and Add button */}
<div className="flex items-center justify-between gap-2 pt-2">

  {/* Quantity Controls */}
  <div
    className={`flex items-center gap-3 border border-slate-200 rounded-lg px-2 py-2 ${
      !fish.inStock ? "opacity-40" : ""
    }`}
  >

    <button
      disabled={!fish.inStock || quantity <= 1}
      onClick={() => setQuantity((q) => q - 1)}
      className="disabled:opacity-30"
    >
      <Minus size={16} />
    </button>

    <span className="font-semibold text-sm">
      {quantity}
    </span>

    <button
      disabled={!fish.inStock}
      onClick={() => setQuantity((q) => q + 1)}
      className="disabled:opacity-30"
    >
      <Plus size={16} />
    </button>

  </div>

  {/* Add to Cart */}
  <button
    disabled={!fish.inStock}
    onClick={() => {
      addToCart(fish, quantity, cutStyle);
      setQuantity(1);
    }}
    className="flex-1 flex items-center justify-center gap-2 bg-[#082f49] hover:bg-teal-700 disabled:bg-slate-300 text-white rounded-lg py-2.5 text-sm font-semibold"
  >
    <ShoppingCart size={16} />
    Add to Order
  </button>

</div>
      </div>
    </div>
  );
}

export default FishCard;