"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Product } from "@/lib/data";
import ProductVisual from "./ProductVisual";

export default function ProductGallery({ product }: { product: Product }) {
  const imgs = product.image ? [product.image, ...(product.gallery ?? [])] : [];
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden bg-cream">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#fffaf0,transparent_65%)]" />
        <div className="absolute inset-x-[22%] bottom-[8%] h-[7%] rounded-[50%] bg-charcoal/15 blur-lg" />
        {imgs.length ? (
          <AnimatePresence mode="wait">
            <motion.div key={imgs[active]} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-[10%]">
              <Image src={imgs[active]} alt={`${product.brand} ${product.name}${active ? " — alternate pack" : " pack"}`} fill priority sizes="(max-width:1024px) 90vw, 600px" className="pack-shadow object-contain" />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="absolute inset-[10%]"><ProductVisual product={product} priority sizes="600px" /></div>
        )}
      </div>
      {imgs.length > 1 && (
        <div className="mt-4 flex gap-3" role="tablist" aria-label="Product images">
          {imgs.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setActive(i)}
              className={`relative h-24 w-24 border bg-cream transition-colors ${i === active ? "border-forest" : "border-transparent hover:border-forest/30"}`}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
