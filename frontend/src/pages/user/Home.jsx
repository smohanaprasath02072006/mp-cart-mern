import { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getProducts } from "../../api/productApi";
import ProductCard from "../../components/ProductCard";

const Home = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const urlSearch = searchParams.get("search") || "";
  const productsRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  useEffect(() => {
    setSearchInput(urlSearch);
    setLoading(true);
    getProducts(urlSearch).then((data) => {
      setProducts(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, [urlSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    navigate(q ? `/?search=${encodeURIComponent(q)}` : "/");
    setTimeout(() => productsRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const clearSearch = () => { setSearchInput(""); navigate("/"); };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-[#1e3a5f] text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#f97316]/10 rounded-full translate-x-60 -translate-y-60" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full -translate-x-40 translate-y-40" />
        <div className="absolute top-1/2 right-20 w-20 h-20 bg-[#f97316]/20 rounded-full" />

        <div className={`max-w-7xl mx-auto flex flex-col items-center text-center gap-5 relative transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

          <div className="inline-flex items-center gap-2 bg-[#f97316]/20 border border-[#f97316]/40 px-4 py-1.5 rounded-full text-orange-300 text-sm font-medium">
            🛍️ India's Favourite Online Store
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Shop Smarter.<br />
            <span className="text-[#f97316]">Save More.</span>
          </h1>

          <p className="text-blue-200 text-lg max-w-lg">
            Discover top products at unbeatable prices. Fast delivery, easy returns, 100% secure payments.
          </p>

          <form onSubmit={handleSearch} className="flex w-full max-w-2xl mt-2 shadow-2xl rounded-2xl overflow-hidden">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search for products, brands and more..."
              className="flex-1 px-6 py-4 text-gray-900 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-[#f97316] hover:bg-orange-400 text-white font-bold px-8 py-4 transition-colors text-sm whitespace-nowrap"
            >
              🔍 Search
            </button>
          </form>
          <div className="flex gap-10 mt-4 pt-4 border-t border-white/10 w-full max-w-md justify-center">
            {[["500+", "Products"], ["10K+", "Customers"], ["Free", "Delivery"]].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-black text-[#f97316]">{val}</p>
                <p className="text-xs text-blue-300 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-100 py-3 px-6 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-2 justify-center">
          {["All", "Electronics", "Clothing", "Books", "Home", "Sports", "Beauty"].map((cat) => (
            <button key={cat}
              className="flex-shrink-0 px-4 py-1.5 rounded-full border border-gray-200 text-sm font-medium hover:bg-[#1e3a5f] hover:text-white hover:border-[#1e3a5f] transition-all text-gray-600"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div ref={productsRef} className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1e3a5f]">
              {urlSearch ? `Results for "${urlSearch}"` : "Latest Products"}
            </h2>
            {!loading && <p className="text-sm text-gray-400 mt-1">{products.length} products found</p>}
          </div>
          {urlSearch && (
            <button onClick={clearSearch}
              className="text-sm text-red-500 hover:text-red-700 font-semibold border border-red-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              ✕ Clear Search
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                <div className="h-56 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-1/4" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3" />
                  <div className="h-8 bg-gray-200 rounded-xl animate-pulse mt-3" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-7xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-400 text-sm mb-5">Try searching with a different term</p>
            <button onClick={clearSearch}
              className="bg-[#f97316] hover:bg-orange-500 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <div key={product._id}
                className="opacity-0 animate-[fadeInUp_0.4s_ease_forwards]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="bg-[#1e3a5f] mb-12 rounded-3xl p-10 text-center text-white max-w-7xl mx-auto px-6">
        <h3 className="text-2xl font-black mb-2">Can't find what you're looking for?</h3>
        <p className="text-blue-200 text-sm mb-5">Use our search to find exactly what you need</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-[#f97316] hover:bg-orange-400 text-white font-bold px-8 py-3 rounded-xl transition-colors"
        >
          Search Products ↑
        </button>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Home;