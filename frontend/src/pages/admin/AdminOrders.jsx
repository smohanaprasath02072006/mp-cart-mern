import { useEffect, useState } from "react";
import { getAllOrders, deliverOrder } from "../../api/orderApi";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllOrders().then((data) => { setOrders(Array.isArray(data) ? data : []); setLoading(false); });
  }, []);

  const handleDeliver = async (id) => {
    await deliverOrder(id);
    setOrders(orders.map((o) => o._id === id ? { ...o, isDelivered: true } : o));
  };

  const totalRevenue = orders.filter((o) => o.isPaid).reduce((acc, o) => acc + (o.totalPrice || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Orders", value: orders.length, icon: "📦", bg: "bg-blue-50", text: "text-blue-700" },
            { label: "Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: "💰", bg: "bg-green-50", text: "text-green-700" },
            { label: "Paid", value: orders.filter((o) => o.isPaid).length, icon: "✅", bg: "bg-orange-50", text: "text-[#f97316]" },
            { label: "Delivered", value: orders.filter((o) => o.isDelivered).length, icon: "🚚", bg: "bg-purple-50", text: "text-purple-700" },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-2xl p-5 border border-white shadow-sm`}>
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className={`text-2xl font-black ${stat.text}`}>{stat.value}</div>
              <div className="text-xs font-semibold text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h1 className="text-lg font-black text-[#1e3a5f]">All Orders</h1>
            <span className="text-xs text-gray-400 font-semibold">{orders.length} total</span>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-400">Loading orders...</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1e3a5f] text-white text-left">
                  {["Order ID", "User", "Items", "Total", "Payment", "Delivery", "Action"].map((h) => (
                    <th key={h} className="px-5 py-4 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((o) => (
                  <tr key={o._id} className="hover:bg-orange-50/30 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs text-gray-500 font-bold">
                      {o._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white text-xs font-black">
                          {(o.user?.name || "U")[0].toUpperCase()}
                        </div>
                        <span className="font-semibold text-gray-800 text-xs">{o.user?.name || "Unknown"}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-gray-600 font-semibold">{o.orderItems?.length || 0}</td>
                    <td className="px-5 py-4 font-black text-[#f97316]">₹{o.totalPrice?.toLocaleString() || "—"}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${o.isPaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                        {o.isPaid ? "✓ Paid" : "✗ Unpaid"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${o.isDelivered ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
                        {o.isDelivered ? "🚚 Delivered" : "⏳ Pending"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {!o.isDelivered ? (
                        <button onClick={() => handleDeliver(o._id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">
                          Mark Delivered
                        </button>
                      ) : (
                        <span className="text-gray-300 text-xs font-semibold">Done ✓</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;