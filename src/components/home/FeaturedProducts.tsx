import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bySlugs, featuredSlugs } from "@/lib/data";
import ProductCarousel from "../ProductCarousel";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function FeaturedProducts() {
  return (
    <section className="bg-cream py-16 sm:py-24 lg:py-32" aria-labelledby="featured-title">
      <div className="container-lux">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 / Signature Range"
            title={<span id="featured-title">Discover Our Signature Products</span>}
            subtitle="Crafted to bring authentic Indian flavour into every kitchen."
          />
          <Reveal><Link href="/products" className="link-arrow shrink-0">Shop the full range <ArrowUpRight size={14} /></Link></Reveal>
        </div>
        <Reveal><ProductCarousel items={bySlugs(featuredSlugs)} /></Reveal>
      </div>
    </section>
  );
}
