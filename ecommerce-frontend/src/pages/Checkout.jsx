// src/pages/OrderTracking.jsx
import { useState, useEffect } from "react";
import { useUser } from "../context/UserContext";
import axios from "axios";
import { Link } from "react-router-dom";

export default function OrderTracking() {
  const { user } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/orders?userId=${user.id}`);
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto p-6 text-center">
        <p className="text-gray-700 text-lg">
          Please{" "}
          <Link to="/login" className="text-red-500 underline">
            login
          </Link>{" "}
          to track your orders.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-20 text-center text-gray-500">
        Loading your orders...
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-bold">No orders found </h2>
        <p className="mt-2">
          <Link to="/" className="text-red-500 underline">
            Start shopping
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-8 text-center">
        Order Tracking
      </h1>

      <div className="space-y-6">
        {orders.map((order) => {
          const subtotal = order.items.reduce(
            (acc, item) => acc + item.product.price * item.quantity,
            0
          );

          return (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-xl font-bold mb-2">Order #{order.id}</h2>
              <p className="text-sm text-gray-500 mb-4">
                Status: <span className="font-semibold">{order.status}</span>
              </p>

              <div className="space-y-2 max-h-64 overflow-auto mb-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm"
                  >
                    <span>
                      {item.product.name} × {item.quantity}
                    </span>
                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t my-2"></div>
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-red-600">${subtotal.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
