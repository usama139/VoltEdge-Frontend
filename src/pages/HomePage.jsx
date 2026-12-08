import { useEffect, useState } from "react";
import { Search, Sparkles, Truck, ShieldCheck, Headphones, AlertTriangle } from "lucide-react";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

const CATEGORIES = [
  "All",
  "Smartwatches",
  "Audio & Earbuds",
  "Smart Home",
  "Wearables & Health",
  "Accessories",
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    const timer = setTimeout(() => {
      api
        .getProducts({ category, search })
        .then((data) => {
          if (active) setProducts(data);
        })
        .catch((err) => {
          if (active) setError(err.message);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-bold text-indigo-200 ring-1 ring-indigo-400/30">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Next-Gen Smart Gadgets</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Upgrade Your Daily Tech With Smart Gadgets
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Explore curated smartwatches, ANC earbuds, smart home devices, and fast chargers.
            Order in seconds and pay with <strong>Cash on Delivery</strong> right at your doorstep.
          </p>

          <div className="mt-7 flex flex-wrap gap-4 text-xs font-semibold text-slate-200">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 backdrop-blur-xs">
              <Truck className="h-4 w-4 text-emerald-400" />
              <span>Cash on Delivery</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 backdrop-blur-xs">
              <ShieldCheck className="h-4 w-4 text-indigo-300" />
              <span>7-Day Replacement Warranty</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 backdrop-blur-xs">
              <Headphones className="h-4 w-4 text-amber-300" />
              <span>24/7 Customer Support</span>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
      </section>

      {/* Search & Category Filter */}
      <section className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                category === cat
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search smart gadgets..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </section>

      {/* Error State */}
      {error && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-sm">
            <p className="font-bold">Could not load products</p>
            <p className="mt-0.5 text-amber-800">{error}</p>
          </div>
        </div>
      )}

      {/* Product Grid */}
      <section className="mt-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="h-44 rounded-xl bg-slate-200" />
                <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
                <div className="mt-2 h-3 w-full rounded bg-slate-100" />
                <div className="mt-6 h-8 w-1/2 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : products.length === 0 && !error ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <p className="text-base font-bold text-slate-800">No smart gadgets found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search keyword or category filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
