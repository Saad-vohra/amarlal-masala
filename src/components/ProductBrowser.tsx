"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, getCategory, products, type Brand } from "@/lib/data";
import ProductCard from "./ProductCard";

const brands: ("All" | Brand)[] = ["All", "Amarlal", "Varun", "SoyaKesar"];

export default function ProductBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const [cat, setCat] = useState(params.get("category") ?? "all");
  const [brand, setBrand] = useState<"All" | Brand>((params.get("brand") as Brand) ?? "All");
  const [q, setQ] = useState(params.get("q") ?? "");

  useEffect(() => {
    const sp = new URLSearchParams();
    if (cat !== "all") sp.set("category", cat);
    if (brand !== "All") sp.set("brand", brand);
    if (q.trim()) sp.set("q", q.trim());
    const s = sp.toString();
    router.replace(s ? `/products?${s}` : "/products", { scroll: false });
  }, [cat, brand, q, router]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (brand === "All" || p.brand === brand) &&
        (!s || [p.name, p.localName, p.brand, getCategory(p.category)?.name, p.description].join(" ").toLowerCase().includes(s))
    );
  }, [cat, brand, q]);

  const count = (slug: string) => products.filter((p) => (slug === "all" || p.category === slug) && (brand === "All" || p.brand === brand)).length;

  return (
    <div className="container-lux py-14 lg:py-20">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 sm:gap-12 lg:grid-cols-[250px_1fr]">
        {/* Filters */}
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <div className="flex items-center gap-3 border-b border-forest/30 pb-2">
            <Search size={17} className="text-forest/60" />
            <input id="product-search" value={q} onChange={(e) => setQ(e.target.value)} type="search" enterKeyHint="search" placeholder="Search products" className="w-full min-w-0 bg-transparent py-1.5 text-base [&::-webkit-search-cancel-button]:hidden sm:text-[15px] outline-none placeholder:text-charcoal/40" />
            {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-charcoal/50 hover:text-brand"><X size={16} /></button>}
          </div>

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/50">Categories</p>
          <ul className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:block lg:space-y-0.5 lg:px-0">
            {[{ slug: "all", name: "All Products" }, ...categories].map((c) => (
              <li key={c.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setCat(c.slug)}
                  aria-pressed={cat === c.slug}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-4 whitespace-nowrap border px-4 py-2 text-left text-[13px] transition-colors lg:border-0 lg:border-l-2 lg:px-4 lg:py-2.5 ${
                    cat === c.slug ? "border-forest bg-forest text-ivory lg:bg-cream lg:text-forest" : "border-forest/15 text-charcoal/70 hover:text-forest lg:border-transparent"
                  }`}
                >
                  {c.name}
                  <span className="hidden text-[11px] opacity-60 lg:inline">{count(c.slug)}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/50">Brand</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {brands.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrand(b)}
                aria-pressed={brand === b}
                className={`min-h-[44px] border px-3.5 py-2 text-[12px] font-semibold transition-colors ${brand === b ? "border-forest bg-forest text-ivory" : "border-forest/20 text-forest hover:border-forest"}`}
              >
                {b}
              </button>
            ))}
          </div>
        </aside>

        {/* Grid */}
        <div>
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-forest/10 pb-5">
            <h2 className="text-3xl text-forest">{cat === "all" ? "All Products" : getCategory(cat)?.name}</h2>
            <p className="text-[12px] uppercase tracking-[0.18em] text-charcoal/55" aria-live="polite">{list.length} {list.length === 1 ? "product" : "products"}</p>
          </div>
          {list.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-3xl text-forest">No products found</p>
              <p className="mt-3 text-sm text-charcoal/60">Try a different search term or category.</p>
              <button type="button" onClick={() => { setQ(""); setCat("all"); setBrand("All"); }} className="btn-outline-dark mt-8">Reset filters</button>
            </div>
          ) : (
            <motion.ul layout className="grid grid-cols-2 gap-x-3.5 gap-y-10 min-[400px]:gap-x-5 sm:gap-y-12 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {list.map((p) => (
                  <motion.li key={p.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                    <ProductCard product={p} variant="cream" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>
    </div>
  );
}
