import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addToCart } from "../api/cartApi";
import { useAuth } from "../context/AuthContext";

const ProductCard = ({ product }) => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);   
  const [added, setAdded] = useState(false);      
  const [particles, setParticles] = useState([]); 

  const isOutOfStock = product.countInStock === 0;
  const isLowStock = product.countInStock > 0 && product.countInStock <= 5;

  const handleAddToCart = async (e) => {
    e.preventDefault(); 
    if (!userInfo) { navigate("/login"); return; }
    if (isOutOfStock || adding) return;

    setAdding(true);

    const id = Date.now();
    setParticles((p) => [...p, id]);
    setTimeout(() => setParticles((p) => p.filter((x) => x !== id)), 800);

    try {
      await addToCart({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: 1,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {particles.map((id) => (
        <span
          key={id}
          className="pointer-events-none absolute right-4 top-12 z-30 text-[#4f46e5] font-black text-lg animate-[floatUp_0.8s_ease-out_forwards]"
        >
          +1
        </span>
      ))}

      <Link to={`/product/${product._id}`} className="block relative overflow-hidden">
        <div className="h-52 bg-gray-50 overflow-hidden">
          <img
            src={`http://localhost:5000/uploads/${product.image}`}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => (e.target.src = "https://via.placeholder.com/300x200")}
          />
        </div>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {isOutOfStock && (
            <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
              Out of Stock
            </span>
          )}
          {isLowStock && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow animate-pulse">
              Only {product.countInStock} left!
            </span>
          )}
        </div>

        <div className="absolute inset-0 bg-[#1e3a5f]/0 group-hover:bg-[#1e3a5f]/10 transition-all duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white text-[#1e3a5f] text-xs font-black px-4 py-2 rounded-full shadow-lg">
            View Details
          </span>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        {product.category && (
          <span className="text-[10px] font-black text-[#4f46e5] uppercase tracking-wider mb-1">
            {product.category}
          </span>
        )}

        <Link to={`/product/${product._id}`}>
          <h3 className="font-bold text-[#1e3a5f] text-sm leading-snug mb-2 hover:text-[#4f46e5] transition-colors line-clamp-2 capitalize">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-gray-50">
          <div>
            <p className="text-lg font-black text-[#1e3a5f]">
              ₹{product.price?.toLocaleString()}
            </p>
            {product.price && (
              <p className="text-xs text-gray-300 line-through">
                ₹{Math.round(product.price * 1.18).toLocaleString()}
              </p>
            )}
          </div>


          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
            className={`
              relative flex items-center justify-center gap-1.5
              px-3 py-2 rounded-xl text-xs font-black transition-all duration-300
              ${isOutOfStock
                ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                : added
                  ? "bg-green-500 text-white scale-105 shadow-lg shadow-green-200"
                  : "bg-[#4f46e5] hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 hover:scale-105 active:scale-95"
              }
            `}
          >
            {adding ? (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Adding
              </span>
            ) : added ? (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Added!
              </span>
            ) : isOutOfStock ? (
              "Sold Out"
            ) : (
              <span className="flex items-center gap-1">
                🛒 Add
              </span>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes floatUp {
          0%   { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-40px) scale(1.4); }
        }
      `}</style>
    </div>
  );
};

export default ProductCard;