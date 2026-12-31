
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("fresh-catch-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading failed:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("fresh-catch-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (fish, portionWeightGrams, cutStyle, quantity = 1) => {
    const fishId = fish._id || fish.id;

    const pricePerKg =
      Number(fish.pricePerKg) ||
      (fish.unit === "500g"
        ? Number(fish.price) * 2
        : Number(fish.price));

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) =>
          item.fishId === fishId &&
          item.cutStyle === cutStyle &&
          item.portionWeightGrams === portionWeightGrams
      );

      if (existingItem) {
        return prevItems.map((item) => {
          if (
            item.fishId === fishId &&
            item.cutStyle === cutStyle &&
            item.portionWeightGrams === portionWeightGrams
          ) {
            const newQuantity = item.quantity + quantity;

            return {
              ...item,
              quantity: newQuantity,
              quantityGrams: portionWeightGrams * newQuantity,
              itemTotal:
                (pricePerKg * portionWeightGrams * newQuantity) / 1000,
            };
          }

          return item;
        });
      }

      return [
        ...prevItems,
        {
          fishId,
          name: fish.name,
          subtitle: fish.subtitle,
          emoji: fish.emoji,
          imageUrl: fish.imageUrl || fish.fishCategory?.imageUrl,
          pricePerKg,
          portionWeightGrams,
          quantity,
          quantityGrams: portionWeightGrams * quantity,
          itemTotal:
            (pricePerKg * portionWeightGrams * quantity) / 1000,
          cutStyle,
        },
      ];
    });
  };

  const removeFromCart = (fishId, cutStyle, portionWeightGrams) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.fishId === fishId &&
            item.cutStyle === cutStyle &&
            item.portionWeightGrams === portionWeightGrams
          )
      )
    );
  };

  const updateQuantity = (
    fishId,
    cutStyle,
    portionWeightGrams,
    newQuantity
  ) => {
    if (newQuantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) => {
        if (
          item.fishId === fishId &&
          item.cutStyle === cutStyle &&
          item.portionWeightGrams === portionWeightGrams
        ) {
          return {
            ...item,
            quantity: newQuantity,
            quantityGrams: portionWeightGrams * newQuantity,
            itemTotal:
              (item.pricePerKg * portionWeightGrams * newQuantity) / 1000,
          };
        }

        return item;
      })
    );
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.itemTotal,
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
