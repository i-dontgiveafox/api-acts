// src/pages/TrackOrder.jsx
import { useUser } from "../context/UserContext";
import { useEffect, useState } from "react";
import { api } from "../services/api"; // assuming you have axios setup
import { useNavigate } from "react-router-dom";

export default function TrackOrder() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      // Redirect if not logged in
      navigate("/auth");
      return;
    }

    // Fetch orders for logged-in user
    api.get(`/orders?email=${user.email}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (!user) return null; // user redirected

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Orders</h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-500">You have no orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">Order #{order.id}</h3>
                <p className="text-gray-600 text-sm">
                  Placed on: {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <p className="text-gray-700 mt-2">
                  Status:{" "}
                  <span className={
                    order.status === "delivered"
                      ? "text-green-600 font-bold"
                      : order.status === "shipped"
                      ? "text-yellow-500 font-bold"
                      : "text-red-500 font-bold"
                  }>
                    {order.status}
                  </span>
                </p>

                <div className="mt-2">
                  <p className="font-semibold">Items:</p>
                  <ul className="list-disc ml-5 text-gray-700">
                    {order.items.map((item) => (
                      <li key={item.id}>
                        {item.name} x {item.quantity}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-lg">
                  Total: ${order.total.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
