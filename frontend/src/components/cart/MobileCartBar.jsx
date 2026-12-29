import { Link } from "react-router-dom";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";

function MobileCartBar() {
  const { cartCount, cartTotal } = useCart();

  if (cartCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-3">

      <Link
        to="/order"
        className="flex items-center justify-between bg-[#082f49] text-white rounded-xl px-4 py-3"
      >

        <div className="flex items-center gap-3">

          <div className="relative">
            <ShoppingCart size={23} />

            <span className="absolute -top-2 -right-2 bg-teal-400 text-white text-[10px] font-bold rounded-full min-w-4 h-4 flex items-center justify-center px-1">
              {cartCount}
            </span>
          </div>

          <div>
            <p className="text-sm font-bold">
              View Cart
            </p>

            <p className="text-xs text-sky-200">
              {cartCount} items added
            </p>
          </div>

        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold">
            ₹{cartTotal}
          </span>

          <ArrowRight size={18} />
        </div>

      </Link>
    </div>
  );
}

export default MobileCartBar;