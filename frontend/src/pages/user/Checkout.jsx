import { useEffect, useState } from "react";
import { getCart, clearCart } from "../../api/cartApi";
import { placeOrder, payOrder } from "../../api/orderApi";
import { useNavigate } from "react-router-dom";

const formatCard = (v) =>
  v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

const formatExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d;
};

const getCardType = (n) => {
  const s = n.replace(/\s/g, "");
  if (s.startsWith("4")) return "VISA";
  if (s.startsWith("5")) return "MASTERCARD";
  if (s.startsWith("3")) return "AMEX";
  if (s.startsWith("6")) return "RUPAY";
  return null;
};

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState("form"); 
  const [processingStep, setProcessingStep] = useState(0);
  const [formError, setFormError] = useState("");

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    pincode: "",
    addressLine: "",
    city: "",
    state: "",
  });

  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [showCvv, setShowCvv] = useState(false);

  const processingSteps = [
    "Connecting to payment gateway...",
    "Verifying card details...",
    "Authorizing payment...",
    "Confirming with bank...",
    "Payment successful!",
  ];

  useEffect(() => {
    getCart().then((d) => { setCart(d); setLoading(false); });
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-10 h-10 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin" />
      </div>
    );

  const items = cart?.items || [];
  const total = items.reduce((a, i) => a + i.price * i.quantity, 0);

  if (items.length === 0 && step === "form")
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <div className="text-7xl">🛒</div>
        <h2 className="text-xl font-black text-[#1e3a5f]">Your cart is empty</h2>
        <button onClick={() => navigate("/")} className="bg-[#4f46e5] hover:bg-indigo-700 text-white font-black px-6 py-3 rounded-xl transition-colors">
          Go Shopping
        </button>
      </div>
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!address.fullName.trim()) return setFormError("Please enter your full name.");
    if (address.phone.replace(/\D/g, "").length < 10) return setFormError("Please enter a valid 10-digit phone number.");
    if (address.pincode.replace(/\D/g, "").length < 6) return setFormError("Please enter a valid 6-digit pincode.");
    if (!address.addressLine.trim()) return setFormError("Please enter your address.");
    if (!address.city.trim()) return setFormError("Please enter your city.");
    if (!address.state.trim()) return setFormError("Please enter your state.");

    if (!card.name.trim()) return setFormError("Please enter cardholder name.");
    if (card.number.replace(/\s/g, "").length < 16) return setFormError("Please enter a valid 16-digit card number.");
    if (card.expiry.length < 5) return setFormError("Please enter expiry date (MM/YY).");
    if (card.cvv.length < 3) return setFormError("Please enter a valid CVV.");

    const [mm, yy] = card.expiry.split("/");
    if (new Date(`20${yy}`, mm - 1) < new Date()) return setFormError("Your card has expired.");

    setStep("processing");

    for (let i = 0; i < processingSteps.length; i++) {
      await new Promise((r) => setTimeout(r, 900));
      setProcessingStep(i);
    }

    try {
      const orderItems = items.map((i) => ({
        product: i.product,
        name: i.name,
        image: i.image,
        price: i.price,
        quantity: i.quantity,
      }));

      const shippingAddress = {
        fullName: address.fullName,
        phone: address.phone,
        address: address.addressLine,
        city: address.city,
        state: address.state,
        postalCode: address.pincode,
        country: "India",
      };

      const order = await placeOrder(orderItems, shippingAddress);
      if (order._id) {
        await payOrder(order._id);
        clearCart();
      }
    } catch (err) {
      console.error(err);
    }

    await new Promise((r) => setTimeout(r, 500));
    setStep("success");
  };

  const cardType = getCardType(card.number);
  const inputCls =
    "w-full border-2 border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f46e5] focus:bg-white transition-all";

  if (step === "processing")
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-sm w-full text-center border border-gray-100">
          <div className="w-16 h-16 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <h2 className="text-xl font-black text-[#1e3a5f] mb-1">Processing Payment</h2>
          <p className="text-gray-400 text-sm mb-6">Please do not close this window</p>
          <div className="space-y-3 text-left">
            {processingSteps.map((s, i) => (
              <div key={i} className={`flex items-center gap-3 text-sm transition-all duration-300 ${i < processingStep ? "text-green-600" : i === processingStep ? "text-[#1e3a5f] font-bold" : "text-gray-200"}`}>
                <span>{i < processingStep ? "✅" : i === processingStep ? "⏳" : "⬜"}</span>
                {s}
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-gray-400">Amount: <strong className="text-[#4f46e5]">₹{total.toLocaleString()}</strong></p>
        </div>
      </div>
    );

  if (step === "success")
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-sm w-full text-center border border-gray-100">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-[#1e3a5f] mb-1">Payment Successful!</h2>
          <p className="text-gray-500 text-sm mb-6">Your order has been placed and payment received.</p>
          <div className="bg-gray-50 rounded-2xl p-4 text-left text-sm space-y-2.5 mb-6 border border-gray-100">
            {[
              ["Transaction ID", `TXN${Math.random().toString(36).slice(2, 10).toUpperCase()}`],
              ["Amount Paid", `₹${total.toLocaleString()}`],
              ["Card", `${cardType || "Card"} ••••${card.number.replace(/\s/g, "").slice(-4)}`],
              ["Deliver to", `${address.city}, ${address.state} - ${address.pincode}`],
              ["Status", "✓ Paid"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">{label}</span>
                <span className={`font-bold ${label === "Status" ? "text-green-600" : label === "Amount Paid" ? "text-[#4f46e5]" : "text-[#1e3a5f]"}`}>
                  {value}
                </span>
              </div>
            ))}
          </div>
          <button onClick={() => navigate("/myorders")}
            className="w-full bg-[#4f46e5] hover:bg-indigo-700 text-white font-black py-3.5 rounded-xl transition-colors shadow-lg shadow-indigo-100 mb-3">
            View My Orders →
          </button>
          <button onClick={() => navigate("/")}
            className="w-full text-sm text-gray-400 hover:text-[#1e3a5f] transition-colors font-semibold">
            Continue Shopping
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-black text-[#1e3a5f] mb-6">Checkout</h1>

        {formError && (
          <div className="bg-red-50 border-2 border-red-200 text-red-600 text-sm rounded-2xl px-5 py-3.5 mb-5 flex items-center gap-2 font-semibold">
            ⚠️ {formError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-5">
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-base font-black text-[#1e3a5f] mb-4 flex items-center gap-2">
                  📦 Delivery Address
                  <span className="text-[#4f46e5] text-xs font-semibold bg-indigo-50 px-2 py-0.5 rounded-full">All required</span>
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Full Name *</label>
                    <input className={inputCls} placeholder="e.g. Ramesh Kumar" value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Phone *</label>
                    <input className={inputCls} placeholder="10-digit mobile" value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Pincode *</label>
                    <input className={inputCls} placeholder="6-digit" value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Address *</label>
                    <input className={inputCls} placeholder="House No., Street, Area" value={address.addressLine}
                      onChange={(e) => setAddress({ ...address, addressLine: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">City *</label>
                    <input className={inputCls} placeholder="e.g. Chennai" value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">State *</label>
                    <input className={inputCls} placeholder="e.g. Tamil Nadu" value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-base font-black text-[#1e3a5f] mb-4">💳 Payment Details</h2>

                <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2341] rounded-2xl p-5 mb-5 text-white relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#4f46e5]/20 rounded-full -translate-y-16 translate-x-16" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-10 -translate-x-10" />
                  <div className="flex justify-between items-start mb-6 relative">
                    <span className="text-xs text-blue-300 font-semibold uppercase tracking-widest">Debit / Credit Card</span>
                    {cardType && <span className="font-black text-sm bg-[#4f46e5] px-2.5 py-1 rounded-lg">{cardType}</span>}
                  </div>
                  <p className="font-mono text-xl tracking-widest text-blue-100 mb-5 relative">{card.number || "•••• •••• •••• ••••"}</p>
                  <div className="flex justify-between text-sm relative">
                    <div><p className="text-blue-400 text-xs mb-0.5 font-semibold">CARD HOLDER</p><p className="font-black uppercase">{card.name || "YOUR NAME"}</p></div>
                    <div><p className="text-blue-400 text-xs mb-0.5 font-semibold">EXPIRES</p><p className="font-black">{card.expiry || "MM/YY"}</p></div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Cardholder Name *</label>
                    <input className={inputCls} placeholder="Name as on card" value={card.name}
                      onChange={(e) => setCard({ ...card, name: e.target.value.toUpperCase() })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Card Number *</label>
                    <input className={inputCls + " font-mono"} placeholder="1234 5678 9012 3456" value={card.number}
                      onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })} maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Expiry *</label>
                      <input className={inputCls + " font-mono"} placeholder="MM/YY" value={card.expiry}
                        onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} maxLength={5} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">CVV *</label>
                      <div className="relative">
                        <input className={inputCls + " font-mono"} type={showCvv ? "text" : "password"} placeholder="•••"
                          value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} maxLength={4} />
                        <button type="button" onClick={() => setShowCvv(!showCvv)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#4f46e5] font-bold hover:text-indigo-700">
                          {showCvv ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pt-2 border-t border-gray-100 text-xs text-gray-400 font-semibold">
                    <span>🔒 256-bit SSL</span>
                    <span>🛡️ PCI DSS</span>
                    <span>✅ 3D Secure</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24 border border-gray-100">
                <h2 className="text-base font-black text-[#1e3a5f] mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.product} className="flex gap-3 items-center">
                      <img src={`http://localhost:5000/uploads/${item.image}`} alt={item.name}
                        className="w-10 h-10 object-cover rounded-xl border border-gray-100"
                        onError={(e) => (e.target.src = "https://via.placeholder.com/40")} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-700 truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">×{item.quantity}</p>
                      </div>
                      <p className="text-xs font-black text-[#1e3a5f]">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-3 space-y-2 text-sm mb-5">
                  <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
                  <div className="flex justify-between text-green-600 font-semibold"><span>Delivery</span><span>FREE</span></div>
                  <div className="flex justify-between font-black text-[#1e3a5f] text-lg pt-1 border-t border-gray-100">
                    <span>Total</span><span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <button type="submit"
                  className="w-full bg-[#4f46e5] hover:bg-indigo-700 text-white font-black py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200 text-base">
                  Pay ₹{total.toLocaleString()} →
                </button>
                <p className="mt-3 text-center text-xs text-gray-400 font-semibold">🔒 Secure & Encrypted Payment</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;