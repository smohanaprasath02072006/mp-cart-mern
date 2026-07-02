import { useState, useEffect } from "react";
import { loginUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { setUserInfo } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await loginUser(form);
      if (data.message) throw new Error(data.message);
      setUserInfo(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      if (data.isAdmin) navigate("/admin/products");
      else navigate("/");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex w-1/2 bg-[#1e3a5f] flex-col justify-center items-center p-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#f97316]/10 rounded-full -translate-x-32 -translate-y-32" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-20 translate-y-20" />

        <div className="relative text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="bg-[#f97316] text-white font-black text-3xl px-4 py-2 rounded-2xl">MP</div>
            <span className="text-white font-black text-4xl">Cart</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-4 leading-tight">
            India's Favourite<br />Online Store
          </h2>
          <p className="text-blue-200 text-base mb-10">
            Shop from thousands of products with fast delivery and secure payments.
          </p>

          {[
            ["🚚", "Free delivery above ₹499"],
            ["🔒", "100% Secure Payments"],
            ["🔄", "Easy 7-day Returns"],
            ["💳", "All Cards Accepted"],
          ].map(([icon, text]) => (
            <div key={text} className="flex items-center gap-3 text-blue-200 text-sm mb-3">
              <span className="text-lg">{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6 py-12">
        <div className={`w-full max-w-md transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>

          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="bg-[#f97316] text-white font-black text-lg px-3 py-1 rounded-xl">MP</div>
            <span className="text-[#1e3a5f] font-black text-2xl">Cart</span>
          </div>

          <h1 className="text-3xl font-black text-[#1e3a5f] mb-1">Welcome back!</h1>
          <p className="text-gray-400 text-sm mb-8">Sign in to your MP Cart account</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-5 flex items-center gap-2">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border-2 border-gray-200 bg-white px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-all"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border-2 border-gray-200 bg-white px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-all"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#f97316] hover:bg-orange-500 disabled:opacity-60 text-white font-black py-4 rounded-xl transition-all text-base shadow-lg shadow-orange-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : "Sign In →"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link to="/register" className="text-[#f97316] font-black hover:underline">
                Create free account
              </Link>
            </p>
          </div>

          <p className="text-center text-gray-400 text-xs mt-4">🔒 256-bit SSL encrypted connection</p>
        </div>
      </div>
    </div>
  );
};

export default Login;