import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import HomePage from "./pages/HomePage";
import CheckoutPage from "./pages/CheckoutPage";
import OwnerPortalPage from "./pages/OwnerPortalPage";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-slate-50">
          <Navbar />
          <CartDrawer />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/owner" element={<OwnerPortalPage />} />
            </Routes>
          </main>
          <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} VoltEdge Smart Gadgets Store. Cash on Delivery Available.
          </footer>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
