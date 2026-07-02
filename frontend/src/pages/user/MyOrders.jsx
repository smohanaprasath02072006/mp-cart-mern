import { useEffect, useState } from "react";
import { getMyOrders } from "../../api/orderApi";
import { Link } from "react-router-dom";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then((data) => { setOrders(Array.isArray(data) ? data : []); setLoading(false); });
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-10 h-10 border-4 border-[#f97316] border-t-transparent rounded-full animate-spin" />
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-black text-[#1e3a5f] mb-6">My Orders</h2>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm p-16 text-center border border-gray-100">
            <div className="text-7xl mb-4">📦</div>
            <h3 className="text-xl font-black text-[#1e3a5f] mb-2">No orders yet</h3>
            <p className="text-gray-400 text-sm mb-6">Your order history will appear here</p>
            <Link to="/" className="bg-[#f97316] hover:bg-orange-500 text-white font-black px-8 py-3 rounded-xl inline-block transition-colors shadow-lg">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <div key={order._id} className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Order ID</p>
                    <p className="font-mono text-sm font-bold text-[#1e3a5f]">{order._id}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                      order.isPaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                    }`}>
                      {order.isPaid ? "✓ Paid" : "✗ Unpaid"}
                    </span>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                      order.isDelivered ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-600"
                    }`}>
                      {order.isDelivered ? "🚚 Delivered" : "⏳ Pending"}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-gray-400 text-xs font-semibold">Items</p>
                    <p className="font-bold text-[#1e3a5f]">{order.orderItems?.length || 0} products</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-semibold">Total Paid</p>
                    <p className="font-black text-[#f97316]">₹{order.totalPrice?.toLocaleString() || "—"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-semibold">Order #</p>
                    <p className="font-bold text-[#1e3a5f]">{orders.length - i}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;