import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0f2341] text-blue-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-[#f97316] text-white font-black text-sm px-2.5 py-1 rounded-lg">MP</div>
            <span className="text-white font-extrabold text-lg">Cart</span>
          </div>
          <p className="text-sm text-blue-400 leading-relaxed">
            Your one-stop shop for everything. Fast delivery, best prices, easy returns.
          </p>
          <div className="flex gap-3 mt-4">
            {["📘", "🐦", "📸"].map((icon, i) => (
              <button key={i} className="w-8 h-8 bg-[#1e3a5f] rounded-lg flex items-center justify-center hover:bg-[#f97316] transition-colors text-sm">
                {icon}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[["Home", "/"], ["Cart", "/cart"], ["My Orders", "/myorders"]].map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="hover:text-[#f97316] transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#f97316] rounded-full inline-block" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Support</h4>
          <ul className="space-y-2 text-sm">
            {["Help Center", "Returns Policy", "Track Order", "Contact Us"].map((item) => (
              <li key={item} className="hover:text-[#f97316] cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 bg-[#f97316] rounded-full inline-block" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1e3a5f] text-center py-4 text-xs text-blue-500">
        © 2025 MP Cart. All rights reserved. Built with ❤️
      </div>
    </footer>
  );
};

export default Footer;