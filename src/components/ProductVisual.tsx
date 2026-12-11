import Image from "next/image";
import type { Product } from "@/lib/data";

/** Shows real packaging. Where the catalogue has no pack photo, shows an
 * ingredient image clearly marked as illustrative, or a typographic panel. */
export default function ProductVisual({ product, sizes = "(max-width: 768px) 50vw, 25vw", priority = false, className = "" }: {
  product: Product; sizes?: string; priority?: boolean; className?: string;
}) {
  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={`${product.brand} ${product.name} pack`}
        fill
        sizes={sizes}
        priority={priority}
        className={`pack-shadow-soft object-contain ${className}`}
      />
    );
  }
  if (product.illustrative) {
    return (
      <>
        <Image src={product.illustrative} alt="" fill sizes={sizes} className={`object-contain opacity-90 ${className}`} />
        <span className="absolute bottom-0 left-0 bg-ivory/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
          Illustrative image
        </span>
      </>
    );
  }
  return (
    <div className="absolute inset-[8%] flex flex-col items-center justify-center border border-gold/40 bg-forest p-4 text-center text-ivory">
      <span className="text-[9px] uppercase tracking-[0.24em] text-gold">Amarlal</span>
      <span className="mt-2 font-serif text-2xl leading-tight">{product.name}</span>
      {product.localName && <span className="mt-1 text-[11px] text-ivory/60">{product.localName}</span>}
    </div>
  );
}
