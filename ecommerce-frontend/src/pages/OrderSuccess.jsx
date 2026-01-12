import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center animate-fade-in">
        
        {/* CHECK ICON */}
        <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* TEXT */}
        <h1 className="text-2xl font-extrabold mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for shopping with <span className="font-semibold">Shopzy</span>.
          Your order is now being processed.
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/")}
            className="w-full py-3 rounded-xl text-white font-semibold transition-all bg-gradient-to-r from-red-500 via-black to-red-700 hover:scale-105 hover:shadow-lg"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/order-tracking")}
            className="w-full py-3 rounded-xl border border-gray-300 font-semibold hover:bg-gray-100 transition"
            >
            Track Order
        </button>
        </div>
      </div>
    </div>
  );
}
