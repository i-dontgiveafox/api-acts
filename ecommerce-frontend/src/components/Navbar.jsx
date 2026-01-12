// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useState } from "react";

export default function Navbar() {
  const { cartItems, clearCart, updateQuantity, removeFromCart } = useCart();
  const totalItems = cartItems.length; // Count unique products
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const { user, logout } = useUser();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const handleLogout = () => {
    logout();
    clearCart(); // Clear cart on logout
    navigate("/");
  };

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="text-3xl font-bold hover:text-red-500 transition">
        Shopzy
      </Link>

      {/* Links */}
      <div className="flex items-center space-x-6 font-medium text-white relative">
        <Link to="/" className="hover:text-red-500 transition-colors duration-300">
          Products
        </Link>

        {user && (
          <Link
            to="/track-order"
            className="hover:text-red-500 transition-colors duration-300"
          >
            Track Order
          </Link>
        )}

        {user ? (
          <div className="flex items-center space-x-4">
            <span className="text-white font-semibold">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
          >
            Login / Register
          </Link>
        )}

        {/* Cart */}
        <div
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <Link
            to="/cart"
            id="cart-icon"
            className="flex items-center hover:text-red-500 transition-colors duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m5-9v9m4-9v9m4-9l2 9"
              />
            </svg>
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mini Cart Dropdown */}
          {hovered && (
            <div className="absolute right-0 mt-2 w-64 bg-white text-black rounded-lg shadow-lg z-50 p-4">
              {user ? (
                <>
                  <h4 className="font-bold mb-2 text-red-500">Cart Items</h4>
                  {cartItems.length > 0 ? (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center border-b py-1"
                        >
                          <span>{item.product.name}</span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, Math.max(1, item.quantity - 1))
                              }
                              className="w-6 h-6 border rounded hover:bg-gray-100 text-sm font-bold"
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="w-6 h-6 border rounded hover:bg-gray-100 text-sm font-bold"
                            >
                              +
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-500 text-xs ml-2 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center">Your cart is empty</p>
                  )}
                  <div className="mt-2 font-bold">Total: ${totalPrice.toFixed(2)}</div>
                  <Link
                    to="/cart"
                    className="block mt-2 w-full text-center bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                  >
                    Go to Cart
                  </Link>
                </>
              ) : (
                <div className="text-center">
                  <p className="text-gray-700 mb-2">
                    Please{" "}
                    <Link to="/login" className="text-red-500 underline">
                      login
                    </Link>{" "}
                    to view your cart
                  </p>
                  <Link
                    to="/login"
                    className="block w-full text-center bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                  >
                    Login / Register
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
