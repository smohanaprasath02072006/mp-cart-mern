import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../../api/cartApi";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    getCart().then((data) => { setCart(data); setLoading(false); });
  }, []);

  const removeItem = async (productId) => {
    setRemovingId(productId);
    const updated = await removeFromCart(productId);
    setCart(updated);
    setRemovingId(null);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-10 h-10 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (!cart || cart.items?.length === 0)
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <div className="text-8xl">🛒</div>
        <h2 className="text-2xl font-black text-[#1e3a5f]">Your cart is empty</h2>
        <p className="text-gray-400 text-sm">Add products to get started</p>
        <Link to="/" className="bg-[#4f46e5] hover:bg-indigo-700 text-white font-black px-8 py-3 rounded-xl transition-colors shadow-lg">
          Continue Shopping
        </Link>
      </div>
    );

  const total = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const itemCount = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-black text-[#1e3a5f] mb-6">
          Shopping Cart <span className="text-gray-400 font-normal text-base">({itemCount} items)</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div
                key={item.product}
                className={`bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition-all ${removingId === item.product ? "opacity-40 scale-95" : "opacity-100 scale-100"}`}
              >
                <Link to={`/product/${item.product}`}>
                  <img
                    src={`http://localhost:5000/uploads/${item.image}`}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl border border-gray-100"
                    onError={(e) => (e.target.src = "https://via.placeholder.com/96")}
                  />
                </Link>
                <div className="flex-1">
                  <Link to={`/product/${item.product}`}>
                    <h2 className="font-bold text-[#1e3a5f] hover:text-[#4f46e5] transition-colors capitalize">{item.name}</h2>
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                  <p className="text-lg font-black text-[#1e3a5f] mt-1">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <p className="text-xs text-gray-400">₹{item.price?.toLocaleString()} each</p>
                </div>
                <button
                  onClick={() => removeItem(item.product)}
                  disabled={removingId === item.product}
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2.5 rounded-xl transition-all text-lg disabled:opacity-40"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 sticky top-24 h-fit">
            <h2 className="text-lg font-black text-[#1e3a5f] mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm text-gray-600 mb-4">
              <div className="flex justify-between"><span>Subtotal ({itemCount} items)</span><span>₹{total.toLocaleString()}</span></div>
              <div className="flex justify-between text-green-600 font-semibold"><span>Delivery</span><span>FREE</span></div>
              <div className="flex justify-between text-green-600 font-semibold"><span>Discount</span><span>₹0</span></div>
            </div>
            <div className="border-t border-gray-100 pt-4 mb-5">
              <div className="flex justify-between font-black text-[#1e3a5f] text-lg">
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
              <p className="text-xs text-green-600 mt-1 font-medium">You save with free delivery!</p>
            </div>
            <Link to="/checkout"
              className="block w-full bg-[#4f46e5] hover:bg-indigo-700 text-white font-black py-4 rounded-xl text-center transition-colors shadow-lg shadow-indigo-100 text-base">
              Proceed to Checkout →
            </Link>
            <Link to="/" className="block w-full text-center text-sm text-gray-400 hover:text-gray-600 mt-3 transition-colors">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;