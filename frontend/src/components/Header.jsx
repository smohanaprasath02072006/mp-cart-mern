import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-[#1e3a5f] text-white shadow-xl sticky top-0 z-50">
      {/* Promo strip */}
      <div className="bg-[#f97316] text-white text-xs text-center py-1.5 font-semibold tracking-wide">
        🚚 Free delivery on orders above ₹499 &nbsp;|&nbsp; Use code <strong>MPCART10</strong> for 10% off
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
          <div className="bg-[#f97316] text-white font-black text-base px-3 py-1 rounded-lg group-hover:bg-orange-400 transition-colors">
            MP
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">Cart</span>
        </Link>

        {/* Nav links */}
        <div className="ml-6 flex items-center gap-5">
          {userInfo && !userInfo.isAdmin && (
            <>
              <Link to="/" className="text-blue-200 hover:text-white transition-colors text-sm font-medium">Home</Link>
              <Link to="/cart" className="text-blue-200 hover:text-white transition-colors text-sm font-medium flex items-center gap-1">🛒 Cart</Link>
              <Link to="/myorders" className="text-blue-200 hover:text-white transition-colors text-sm font-medium">My Orders</Link>
            </>
          )}
          {userInfo && userInfo.isAdmin && (
            <>
              <Link to="/admin/products" className="text-blue-200 hover:text-white transition-colors text-sm font-medium">Products</Link>
              <Link to="/admin/orders" className="text-blue-200 hover:text-white transition-colors text-sm font-medium">Orders</Link>
              <span className="bg-[#f97316] text-white text-xs font-bold px-2.5 py-1 rounded-full">ADMIN</span>
            </>
          )}
          {!userInfo && (
            <Link to="/" className="text-blue-200 hover:text-white transition-colors text-sm font-medium">Home</Link>
          )}
        </div>

        {/* Right */}
        <div className="ml-auto flex items-center gap-3">
          {userInfo ? (
            <>
              <span className="text-sm text-blue-200 hidden sm:block">
                👤 <span className="text-white font-semibold">{userInfo.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-[#f97316] hover:bg-orange-400 text-white px-5 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;