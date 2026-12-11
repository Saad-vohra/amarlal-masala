import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, homeCategorySlugs } from "@/lib/data";
import Reveal from "../Reveal";
import CategoryGrid from "./CategoryGrid";
import SectionHeading from "../SectionHeading";

export default function CategorySection() {
  const cats = homeCategorySlugs.map((s) => categories.find((c) => c.slug === s)!);
  return (
    <section className="py-16 sm:py-24 lg:py-32" aria-labelledby="cat-title">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="01 / Explore the Range"
            title={<span id="cat-title">Explore Our <em className="text-brand/90">Flavour</em> Collection</span>}
            subtitle="From everyday essentials to authentic traditional blends, discover the flavours that bring every meal to life."
          />
          <Reveal><Link href="/products" className="link-arrow shrink-0">View all products <ArrowUpRight size={14} /></Link></Reveal>
        </div>

        <CategoryGrid cats={cats.map(({ slug, name, short, image, tone, pack }) => ({ slug, name, short, image, tone, pack }))} />
      </div>
    </section>
  );
}
