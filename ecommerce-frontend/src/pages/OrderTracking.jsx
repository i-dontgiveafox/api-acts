import { useState } from "react";

export default function OrderTracking() {
  // MOCK STATUS (later manggagaling sa DB)
  const [status] = useState("shipped"); 
  // options: placed | packed | shipped | delivered

  const steps = [
    { key: "placed", label: "Order Placed" },
    { key: "packed", label: "Packed" },
    { key: "shipped", label: "Shipped" },
    { key: "delivered", label: "Delivered" },
  ];

  const getStepIndex = (key) =>
    steps.findIndex((step) => step.key === key);

  const currentStep = getStepIndex(status);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-8">
        Order Tracking
      </h1>

      {/* TRACKING CARD */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-lg font-bold mb-4">
          Order #ORD-2026-001
        </h2>

        {/* PROGRESS BAR */}
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 rounded"></div>

          {steps.map((step, index) => {
            const isCompleted = index <= currentStep;

            return (
              <div
                key={step.key}
                className="relative z-10 flex flex-col items-center"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-all
                    ${
                      isCompleted
                        ? "bg-gradient-to-r from-red-500 via-black to-red-700"
                        : "bg-gray-300"
                    }`}
                >
                  {index + 1}
                </div>

                <p
                  className={`mt-2 text-sm font-medium ${
                    isCompleted ? "text-black" : "text-gray-400"
                  }`}
                >
                  {step.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ORDER DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* SHIPPING INFO */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="font-bold text-lg mb-4">
            Shipping Information
          </h3>

          <p className="text-sm text-gray-600 mb-2">
            <span className="font-semibold">Recipient:</span> Juan Dela Cruz
          </p>
          <p className="text-sm text-gray-600 mb-2">
            <span className="font-semibold">Address:</span> Cavite, Philippines
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Courier:</span> J&T Express
          </p>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="font-bold text-lg mb-4">
            Order Summary
          </h3>

          <div className="flex justify-between text-sm mb-2">
            <span>Plain White T-Shirt</span>
            <span>x2</span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>Black Hoodie</span>
            <span>x1</span>
          </div>

          <div className="border-t my-4"></div>

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-red-600">₱1,599.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
