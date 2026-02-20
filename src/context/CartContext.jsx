import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  const [cartPopup, setCartPopup] = useState("");

  // Count of items
  const cartCount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Show popup function
  const showCartPopup = (message) => {
    setCartPopup(message);
    setTimeout(() => setCartPopup(""), 2000); // Hide after 2s
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        cartCount,
        cartPopup,
        showCartPopup,
        setCartPopup,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
