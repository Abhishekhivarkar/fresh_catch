
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  const portionWeight = Number(item.portionWeightGrams || 0);
  const quantity = Number(item.quantity || 1);

  const totalWeight = portionWeight * quantity;

  const itemTotal =
    item.itemTotal != null
      ? Number(item.itemTotal)
      : (
          Number(item.pricePerKg || 0) *
          totalWeight
        ) / 1000;

  const formatWeight = (grams) => {
    return grams >= 1000
      ? `${(grams / 1000).toFixed(2)} kg`
      : `${grams} g`;
  };

  return (
    <div className="flex gap-4 p-4 bg-white border border-slate-200 rounded-xl">

      {/* Fish Image */}
      <div className="w-20 h-20 rounded-xl bg-sky-100 overflow-hidden flex items-center justify-center shrink-0">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-4xl">
            {item.emoji || "🐟"}
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">

        {/* Fish Details */}
        <div className="flex justify-between gap-2">
          <div>
            <h3 className="font-bold text-[#082f49]">
              {item.name}
            </h3>

            <p className="text-xs text-slate-500">
              {item.subtitle}
            </p>
          </div>

          <button
            onClick={() =>
              removeFromCart(
                item.fishId,
                item.cutStyle,
                item.portionWeightGrams
              )
            }
            className="text-red-500 hover:text-red-700"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 size={18} />
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-1">
          Cut: {item.cutStyle}
        </p>

        <p className="text-xs text-slate-500 mt-1">
          Weight per item: {formatWeight(portionWeight)}
        </p>

        {/* Quantity and Price */}
        <div className="flex justify-between items-center mt-3 gap-2">

          <div className="flex items-center gap-3 border rounded-lg px-2 py-1.5">

            <button
              disabled={quantity <= 1}
              onClick={() =>
                updateQuantity(
                  item.fishId,
                  item.cutStyle,
                  portionWeight,
                  quantity - 1
                )
              }
              className="disabled:opacity-30"
            >
              <Minus size={14} />
            </button>

            <span className="text-sm font-semibold">
              {quantity}
            </span>

            <button
              onClick={() =>
                updateQuantity(
                  item.fishId,
                  item.cutStyle,
                  portionWeight,
                  quantity + 1
                )
              }
            >
              <Plus size={14} />
            </button>

          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">
              {formatWeight(totalWeight)} total
            </p>

            <p className="font-bold text-teal-700">
              ₹{itemTotal.toFixed(2)}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CartItem;
