import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ProductBrowser from "@/components/ProductBrowser";

export const metadata: Metadata = {
  title: "Products — Spices, Papad, Flours & Mixes",
  description: "Browse the complete Amarlal Masala range: grounded and blended spices, powdered spices, papad, instant flours, instant mixes, Varun and SoyaKesar products.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Products" }]}
        eyebrow="The Amarlal Range"
        title={<>Our Product <span className="italic text-gold-soft">Catalogue</span></>}
        intro="Spices, blends, papad, flours and instant mixes from Amarlal — along with our Varun and SoyaKesar brands. Filter by category or brand, or search for a product."
        image="/images/products/blended-spices/garam-masala.webp"
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <ProductBrowser />
      </Suspense>
    </>
  );
}
