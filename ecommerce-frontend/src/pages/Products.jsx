import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

// Map product names to placeholder images
const productImages = {
  "tshirt": "/images/tshirt.png",
  "jeans": "/images/jeans.png",
  "sneakers": "/images/sneakers.png",
  "hat": "/images/hat.png",
  "halter top": "/images/halter-top.png",
  "plain white t-shirt": "/images/plain-white-tshirt.png",
  "black hoodie": "/images/black-hoodie.png",
  "blue jeans": "/images/blue-jeans.png",
  "baseball cap": "/images/baseball-cap.png"
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const { user } = useUser();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    api.get("/product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

 const handleAddToCart = (product, event) => {
  if (!user) return alert("Please login first");

  const cartIcon = document.getElementById("cart-icon");
  if (cartIcon) {
    const img = document.createElement("div");
    img.className =
      "absolute w-12 h-12 bg-yellow-400 rounded-full shadow-lg animate-fly-to-cart z-50";
    img.style.top = `${event.clientY}px`;
    img.style.left = `${event.clientX}px`;
    document.body.appendChild(img);

    const cartRect = cartIcon.getBoundingClientRect();
    img.animate(
      [
        { transform: `translate(0, 0)` },
        {
          transform: `translate(${cartRect.left - event.clientX}px, ${
            cartRect.top - event.clientY
          }px) scale(0.1)`,
        },
      ],
      { duration: 800, easing: "ease-in-out" }
    ).onfinish = () => img.remove();
  }

  addToCart(product.id); // only call this, do NOT modify cartItems manually
};


  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-black">
        Shopzy Collections
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
            onClick={() => setQuickViewProduct(product)}
          >
            <div className="h-52 bg-gray-100 flex items-center justify-center">
              <img
                src={productImages[product.name.toLowerCase()] || "/images/placeholder.png"}
                alt={product.name}
                className="h-full object-contain"
              />
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-700 mt-1 font-bold">${product.price}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent opening quick view
                  handleAddToCart(product, e);
                }}
                className="mt-4 w-full bg-gradient-to-r from-red-500 via-black to-red-700 hover:scale-105 text-white font-semibold py-2 rounded-xl shadow-md transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-xl w-3/4 h-3/4 p-6 relative animate-fade-in overflow-auto">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-3 right-3 text-black font-bold text-3xl hover:text-red-500 transition"
            >
              &times;
            </button>

            <div className="flex flex-col sm:flex-row gap-8 h-full">
              <div className="bg-gray-100 flex items-center justify-center sm:w-1/2 h-96 rounded-lg">
                <img
                  src={productImages[quickViewProduct.name.toLowerCase()] || "/images/placeholder.png"}
                  alt={quickViewProduct.name}
                  className="h-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between sm:w-1/2 h-full">
                <div className="overflow-auto pr-2">
                  <h2 className="text-3xl font-bold mb-2 text-black">
                    {quickViewProduct.name}
                  </h2>

                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                    <span>
                      <strong className="text-black">{quickViewProduct.sold ?? 0}</strong> sold
                    </span>
                    <span>
                      <strong className="text-black">{quickViewProduct.stock}</strong> stock left
                    </span>
                  </div>

                  <p className="text-2xl font-semibold text-red-600 mb-4">
                    ${quickViewProduct.price}
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed">
                    {quickViewProduct.description}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    handleAddToCart(quickViewProduct, e);
                    setQuickViewProduct(null);
                  }}
                  className="mt-6 w-full py-3 rounded-xl font-semibold text-white shadow-md transition-all bg-gradient-to-r from-red-500 via-black to-red-700 hover:scale-105 hover:shadow-xl"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Icon */}
      <div
        id="cart-icon"
        className="fixed top-6 right-6 w-14 h-14 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center text-black font-bold text-lg"
      >
        🛒
      </div>
    </div>
  );
}
