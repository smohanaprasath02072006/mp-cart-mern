import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const cartFromStorage = localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [];

  const [cartItems, setCartItems] = useState(cartFromStorage);

  const addToCart = (item) => {
    const exist = cartItems.find((x) => x.product === item.product);

    if (exist) {
      const updated = cartItems.map((x) =>
        x.product === item.product ? item : x
      );
      setCartItems(updated);
      localStorage.setItem("cartItems", JSON.stringify(updated));
    } else {
      const updated = [...cartItems, item];
      setCartItems(updated);
      localStorage.setItem("cartItems", JSON.stringify(updated));
    }
  };

  const removeFromCart = (id) => {
    const updated = cartItems.filter((item) => item.product !== id);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);