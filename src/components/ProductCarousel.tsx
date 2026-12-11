"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function ProductCarousel({ items, variant = "light" }: { items: Product[]; variant?: "light" | "cream" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > max - 8);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  const dark = variant === "dark";
  return (
    <div>
      <div
        ref={ref}
        onScroll={update}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto sm:gap-6 scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
        role="region"
        aria-label="Products carousel"
        tabIndex={0}
      >
        <ul className="flex gap-4 sm:gap-6">
          {items.map((p) => (
            <li key={p.slug} className="w-[62vw] max-w-[280px] shrink-0 snap-start sm:w-[44vw] sm:max-w-none md:w-[31vw] lg:w-[calc((1320px-96px-72px)/4)] lg:max-w-[300px]">
              <ProductCard product={p} variant={variant} />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex items-center gap-6 sm:mt-10">
        <div className={`h-px flex-1 ${dark ? "bg-ivory/15" : "bg-forest/15"}`}>
          <div className={`h-px transition-all duration-300 ${dark ? "bg-gold" : "bg-forest"}`} style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d as 1 | -1)}
              disabled={d === -1 ? atStart : atEnd}
              aria-label={d === -1 ? "Previous products" : "Next products"}
              className={`grid h-12 w-12 place-items-center rounded-full border transition-all disabled:opacity-30 ${
                dark ? "border-ivory/25 text-ivory hover:border-gold hover:bg-gold hover:text-deep" : "border-forest/25 text-forest hover:bg-forest hover:text-ivory"
              }`}
            >
              {d === -1 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
