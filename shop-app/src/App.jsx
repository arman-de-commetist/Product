import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useStore } from "./store";
import { useState, useEffect } from "react";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";


function Navbar() {
  const { cart } = useStore();
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (cart.length > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 400);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        {/* Логотип */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-teal-600 hover:text-teal-500 transition-colors"
        >
          🍴 FoodStore
        </Link>

        {/* Навигация */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-gray-700 hover:text-teal-600 text-lg font-medium transition-colors"
          >
            Products
          </Link>

          <Link
            to="/login"
            className="text-gray-700 hover:text-teal-600 text-lg font-medium transition-colors"
          >
            Login
          </Link>

          {/* Кнопка корзины */}
          <button
            onClick={() => navigate("/cart")}
            className={`relative flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-5 py-2 rounded-full shadow-md transition-all duration-300 ${
              animate ? "scale-110" : "scale-100"
            }`}
          >
            🛒 Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow-md">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </Router>
  );
}


