// src/context/CartContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useUser } from "./UserContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useUser();
  const [cartItems, setCartItems] = useState([]);

  // Load cart from backend when user logs in
  useEffect(() => {
    if (!user) {
      setCartItems([]); // Clear cart on logout
      return;
    }

    axios
      .get(`http://localhost:5000/cart?userId=${user.id}`)
      .then((res) => setCartItems(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  // Add item to cart (or update if it already exists)
  const addToCart = async (productId, quantity = 1) => {
    if (!user) return alert("Please login first");

    try {
      const res = await axios.post(`http://localhost:5000/cart/add`, {
        userId: user.id,
        productId,
        qty: quantity,
      });

      // Replace cart with backend response
      setCartItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
  if (!user) return;

  try {
    const res = await axios.patch(
      `http://localhost:5000/cart/item/${cartItemId}`,
      { qty: quantity }
    );

    // Backend now returns the full updated cart array
    setCartItems(res.data);
  } catch (err) {
    console.error(err);
  }
};


  // Remove specific cart item
  const removeFromCart = async (cartItemId) => {
    if (!user) return;

    try {
      await axios.delete(`http://localhost:5000/cart/item/${cartItemId}`);
      setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
    } catch (err) {
      console.error(err);
    }
  };

  // Clear entire cart (used on logout)
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook to use cart context
export const useCart = () => useContext(CartContext);
