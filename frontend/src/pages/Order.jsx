import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ShoppingBag } from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import CartItem from "../components/cart/CartItem";
import CustomerDetails from "../components/cart/CustomerDetails";
import { useCart } from "../context/CartContext";

function Order() {
  const { cartItems, cartCount, cartTotal } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    orderType: "Pickup",
    address: "",
    preferredTime: "",
  });

  const handleCheckout = () => {
    if (!customer.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (
      customer.orderType === "Delivery" &&
      !customer.address.trim()
    ) {
      alert("Please enter your delivery address.");
      return;
    }

    const itemsMessage = cartItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}\n` +
          `   Cut: ${item.cutStyle}\n` +
          `   Quantity: ${item.quantity} × ${item.unit}\n` +
          `   Price: ₹${item.price * item.quantity}`
      )
      .join("\n\n");

    const message = `
Hello Fresh Catch Fish Mart!

I would like to place an order.

Customer Name: ${customer.name}

ORDER DETAILS:
${itemsMessage}

Total Items: ${cartCount}
Estimated Total: ₹${cartTotal}

Order Type: ${customer.orderType}
${customer.orderType === "Delivery"
  ? `Address: ${customer.address}`
  : ""}

Preferred Time: ${customer.preferredTime || "To be discussed"}

Please confirm my order.
    `.trim();

    const whatsappNumber = "919284857711";

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

        <div className="mb-8">
          <p className="text-sm font-semibold text-teal-600">
            YOUR ORDER
          </p>

          <h2 className="text-3xl font-extrabold text-[#082f49] mt-1">
            Shopping Cart
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Review your fish selection and complete your order.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

            <ShoppingBag
              size={48}
              className="mx-auto text-slate-300"
            />

            <h3 className="text-xl font-bold text-[#082f49] mt-4">
              Your cart is empty
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              Add some fresh fish to get started.
            </p>

            <Link
              to="/menu"
              className="inline-block mt-5 bg-[#082f49] text-white px-6 py-3 rounded-xl font-semibold"
            >
              Browse Fish Menu
            </Link>

          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Cart items */}
            <div className="lg:col-span-7 space-y-4">

              <h3 className="font-bold text-lg text-[#082f49]">
                Cart Items ({cartCount})
              </h3>

              {cartItems.map((item) => (
                <CartItem
                  key={`${item.id}-${item.cutStyle}`}
                  item={item}
                />
              ))}

              <Link
                to="/menu"
                className="inline-block text-sm font-semibold text-teal-700 hover:underline"
              >
                + Add more fish
              </Link>

            </div>

            {/* Customer and checkout */}
            <div className="lg:col-span-5 space-y-5">

              <CustomerDetails
                onDetailsChange={setCustomer}
              />

              <div className="bg-white border border-slate-200 rounded-xl p-5">

                <h3 className="font-bold text-lg text-[#082f49]">
                  Order Summary
                </h3>

                <div className="flex justify-between text-sm mt-4">
                  <span className="text-slate-500">
                    Total Items
                  </span>

                  <span className="font-semibold">
                    {cartCount}
                  </span>
                </div>

                <div className="flex justify-between mt-3">
                  <span className="text-slate-500">
                    Estimated Total
                  </span>

                  <span className="text-xl font-extrabold text-teal-700">
                    ₹{cartTotal}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mt-3">
                  Final price and availability will be confirmed by the shop.
                </p>

                <button
                  onClick={handleCheckout}
                  className="w-full mt-5 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition"
                >
                  <MessageCircle size={20} />
                  Order on WhatsApp
                </button>

              </div>
            </div>

          </div>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Order;