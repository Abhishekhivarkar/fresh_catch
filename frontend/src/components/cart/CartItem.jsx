import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 p-4 bg-white border border-slate-200 rounded-xl">

      <div className="w-20 h-20 rounded-xl bg-sky-100 flex items-center justify-center text-4xl shrink-0">
        {item.emoji}
      </div>

      <div className="flex-1 min-w-0">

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
              removeFromCart(item.id, item.cutStyle)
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

        <div className="flex justify-between items-center mt-3 gap-2">

          <div className="flex items-center gap-3 border rounded-lg px-2 py-1.5">
            <button
              disabled={item.quantity <= 1}
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.cutStyle,
                  item.quantity - 1
                )
              }
              className="disabled:opacity-30"
            >
              <Minus size={14} />
            </button>

            <span className="text-sm font-semibold">
              {item.quantity}
            </span>

            <button
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.cutStyle,
                  item.quantity + 1
                )
              }
            >
              <Plus size={14} />
            </button>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">
              ₹{item.price} × {item.quantity}
            </p>

            <p className="font-bold text-teal-700">
              ₹{item.price * item.quantity}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CartItem;