import { X, ShoppingCart, Zap, CheckCircle2, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../api/client";
import { useCart } from "../context/CartContext";

export default function ProductModal({ product, onClose }) {
  const { addToCart, setIsDrawerOpen } = useCart();
  const navigate = useNavigate();

  if (!product) return null;

  const outOfStock = product.stock <= 0;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/90 p-2 text-slate-600 shadow-sm hover:bg-white hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-square bg-slate-100 md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {product.category}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-sm font-medium text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            {product.specs && product.specs.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {product.specs.map((spec, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {spec}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="flex items-center gap-1.5 text-emerald-700">
                <Truck className="h-4 w-4" /> Cash on Delivery Available
              </span>
              <span className={outOfStock ? "text-rose-600 font-bold" : "text-slate-500"}>
                {outOfStock ? "Out of stock" : `${product.stock} in stock`}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                disabled={outOfStock}
                onClick={() => {
                  addToCart(product, 1);
                  onClose();
                  setIsDrawerOpen(true);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-50"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>

              <button
                disabled={outOfStock}
                onClick={() => {
                  addToCart(product, 1);
                  onClose();
                  navigate("/checkout");
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                <Zap className="h-4 w-4" />
                Buy Now (COD)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
