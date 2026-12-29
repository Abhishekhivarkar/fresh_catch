import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  // Load cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("fresh-catch-cart");

      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading failed:", error);
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "fresh-catch-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add item
  const addToCart = (fish, quantity, cutStyle) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) =>
          item.id === fish.id &&
          item.cutStyle === cutStyle
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === fish.id && item.cutStyle === cutStyle
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prevItems,
        { ...fish, quantity, cutStyle },
      ];
    });
  };

  // Remove item
  const removeFromCart = (id, cutStyle) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(item.id === id && item.cutStyle === cutStyle)
      )
    );
  };

  // Update quantity
  const updateQuantity = (id, cutStyle, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.cutStyle === cutStyle
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}