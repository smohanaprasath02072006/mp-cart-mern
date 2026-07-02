import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById } from "../../api/productApi";
import { addToCart } from "../../api/cartApi";
import { useAuth } from "../../context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => { getProductById(id).then(setProduct); }, [id]);

  if (!product)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-[#f97316] border-t-transparent rounded-full animate-spin" />
      </div>
    );

  const isAdmin = userInfo?.isAdmin;

  const handleAddToCart = async () => {
    if (!userInfo) { navigate("/login"); return; }
    await addToCart({ product: product._id, name: product.name, image: product.image, price: product.price, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto mb-4 text-sm text-gray-400">
        <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
        <span className="mx-2">/</span>
        {product.category && <><span className="hover:text-[#f97316] cursor-pointer">{product.category}</span><span className="mx-2">/</span></>}
        <span className="text-[#1e3a5f] font-semibold">{product.name}</span>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm overflow-hidden grid md:grid-cols-2 border border-gray-100">
        <div className="bg-gray-50 flex items-center justify-center p-10 min-h-96">
          <img
            src={`http://localhost:5000/uploads/${product.image}`}
            alt={product.name}
            className="max-h-[400px] w-full object-contain rounded-2xl"
            onError={(e) => (e.target.src = "https://via.placeholder.com/400")}
          />
        </div>

        <div className="p-8 flex flex-col">
          <div className="flex-1">
            {product.brand && (
              <span className="text-xs font-black text-[#f97316] bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
                {product.brand}
              </span>
            )}
            <h1 className="text-3xl font-black text-[#1e3a5f] mt-3 mb-2">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-[#f97316] text-base">★★★★☆</div>
              <span className="text-sm text-gray-400">(128 reviews)</span>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-4xl font-black text-[#1e3a5f]">₹{product.price?.toLocaleString()}</span>
              <span className="text-base text-gray-300 line-through">₹{Math.round(product.price * 1.2).toLocaleString()}</span>
              <span className="text-sm bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">17% OFF</span>
            </div>

            <div className="mb-6">
              {product.countInStock > 0 ? (
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block animate-pulse" />
                  <span className="text-green-600 font-bold text-sm">In Stock ({product.countInStock} available)</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                  <span className="text-red-500 font-bold text-sm">Out of Stock</span>
                </div>
              )}
            </div>

            {!isAdmin && (
              <div className="bg-blue-50 rounded-2xl p-4 mb-6 text-sm text-gray-600 space-y-1.5 border border-blue-100">
                <p>🚚 <strong>Free Delivery</strong> on orders above ₹499</p>
                <p>🔄 <strong>Easy Returns</strong> within 7 days</p>
                <p>✅ <strong>Secure Payment</strong> — all cards accepted</p>
              </div>
            )}

            {!userInfo && product.countInStock > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 mb-4 text-sm text-orange-700">
                👋 <Link to="/login" className="font-black underline">Login</Link> to add this to your cart
              </div>
            )}

            {isAdmin && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
                👁️ Viewing as <strong>Admin</strong> —{" "}
                <Link to="/admin/products" className="underline font-bold">Manage Products</Link>
              </div>
            )}
          </div>

          {!isAdmin && product.countInStock > 0 && (
            <div className="flex flex-col gap-3 mt-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold text-gray-700">Quantity:</label>
                <select
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="border-2 border-gray-200 px-4 py-2 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-all"
                >
                  {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-2xl font-black text-base transition-all duration-300 shadow-lg ${
                  added ? "bg-green-500 text-white shadow-green-200" : "bg-[#f97316] hover:bg-orange-500 text-white shadow-orange-200"
                }`}
              >
                {added ? "✓ Added to Cart!" : "Add to Cart 🛒"}
              </button>

              <button
                onClick={() => { if (!userInfo) { navigate("/login"); return; } navigate("/cart"); }}
                className="w-full py-4 rounded-2xl font-black text-base bg-[#1e3a5f] hover:bg-[#162d4a] text-white transition-colors shadow-lg"
              >
                Buy Now
              </button>
            </div>
          )}

          {!isAdmin && product.countInStock === 0 && (
            <button disabled className="w-full mt-4 py-4 rounded-2xl font-black bg-gray-100 text-gray-400 cursor-not-allowed">
              Out of Stock
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;