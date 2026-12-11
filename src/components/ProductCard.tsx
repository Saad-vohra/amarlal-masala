import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCategory, type Product } from "@/lib/data";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product, variant = "light" }: { product: Product; variant?: "light" | "cream" | "dark" }) {
  const cat = getCategory(product.category);
  const bg = variant === "dark" ? "bg-deep" : variant === "cream" ? "bg-cream" : "bg-ivory";
  const dark = variant === "dark";
  return (
    <article className="group relative flex h-full flex-col">
      <Link href={`/products/${product.slug}`} className="flex h-full flex-col" aria-label={`View ${product.name}`}>
        <div className={`relative aspect-[4/5] overflow-hidden ${bg}`}>
          <div className="absolute inset-x-[18%] bottom-[9%] h-[10%] rounded-[50%] bg-charcoal/10 blur-md transition-all duration-700 group-hover:bg-charcoal/15" />
          <div className="absolute inset-[10%] transition-transform sm:inset-[12%] duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.03]">
            <ProductVisual product={product} />
          </div>
          {product.brand !== "Amarlal" && (
            <span className={`absolute left-3 top-3 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] ${product.brand === "Varun" ? "bg-[#f4c21a] text-[#7a0f12]" : "bg-brand text-white"}`}>
              {product.brand}
            </span>
          )}
          {product.badge && (
            <span className="absolute right-3 top-3 bg-brand px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white">{product.badge}</span>
          )}
        </div>
        <div className="flex flex-1 flex-col pt-5">
          <p className={`truncate text-[9px] font-semibold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em] ${dark ? "text-gold" : "text-brand/85"}`}>{cat?.name}</p>
          <h3 className={`mt-2 text-[1.25rem] leading-[1.12] min-[400px]:text-[1.4rem] sm:text-[1.55rem] sm:leading-[1.1] ${dark ? "text-ivory" : "text-forest"}`}>{product.name}</h3>
          {product.sizes.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Pack sizes">
              {product.sizes.map((s) => (
                <li key={s} className={`border px-2 py-0.5 text-[11px] ${dark ? "border-ivory/20 text-ivory/70" : "border-forest/15 text-charcoal/70"}`}>{s}</li>
              ))}
            </ul>
          ) : (
            <p className={`mt-3 text-[12px] ${dark ? "text-ivory/50" : "text-charcoal/50"}`}>Sizes on enquiry</p>
          )}
          <span className={`mt-auto inline-flex min-h-[44px] items-end gap-2 pt-4 sm:items-center text-[10px] sm:min-h-0 sm:pt-5 sm:text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${dark ? "text-ivory group-hover:text-gold" : "text-forest group-hover:text-brand"}`}>
            View Product <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
