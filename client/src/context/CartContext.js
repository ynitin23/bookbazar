import { createContext, useState, useContext, useEffect } from "react";
import Swal from "sweetalert2";

const CartContext = createContext();

export function CartProvider({ children }) {

  // ⭐ Load cart from localStorage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // ⭐ Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


  // ===============================
  // ADD TO CART
  // ===============================
  const addToCart = (book) => {
    setCart(prev => {
      const exists = prev.find(item => item._id === book._id);

      if (exists) {
        Swal.fire("Added Again!", "Book quantity updated", "success");
        return prev.map(item =>
          item._id === book._id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        Swal.fire("Added!", "Book added to cart", "success");
        return [...prev, { ...book, qty: 1 }];
      }
    });
  };


  // ===============================
  // ⭐ UPDATE QUANTITY (+ / -)
  // ===============================
  const updateQty = (id, qty) => {
    setCart(prev =>
      prev.map(item =>
        item._id === id
          ? { ...item, qty: qty < 1 ? 1 : qty }
          : item
      )
    );
  };


  // ===============================
  // REMOVE ITEM
  // ===============================
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item._id !== id));
  };


  // ===============================
  // CLEAR CART AFTER PAYMENT
  // ===============================
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };


  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,   // ⭐ NEW
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);