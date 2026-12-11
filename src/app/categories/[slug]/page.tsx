import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { swipeItem, swipeRow } from "@/lib/swipe";
import Reveal from "@/components/Reveal";
import { categories, getCategory, productsIn } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return { title: c.name, description: c.description };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  const items = productsIn(c.slug);
  const others = categories.filter((x) => x.slug !== c.slug);
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/products", label: "Products" }, { label: c.name }]}
        eyebrow="Product Category"
        title={c.name}
        intro={c.description}
        image={c.pack ?? c.image}
        imageAlt={c.name}
      />
      <section className="container-lux py-12 sm:py-16 lg:py-24">
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-forest/10 pb-4 sm:mb-10 sm:pb-5">
          <h2 className="text-[1.5rem] text-forest sm:text-3xl">In this collection</h2>
          <p className="text-[12px] uppercase tracking-[0.18em] text-charcoal/55">{items.length} products</p>
        </div>
        <ul className={`grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4 ${swipeRow}`}>
          {items.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.06} className={swipeItem}><ProductCard product={p} variant="cream" /></Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-cream py-12 sm:py-16 lg:py-24">
        <div className="container-lux">
          <h2 className="text-3xl text-forest sm:text-4xl">Explore other collections</h2>
          <ul className="no-scrollbar -mx-5 mt-10 flex gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-8">
            {others.map((o) => (
              <li key={o.slug} className="w-36 shrink-0 sm:w-auto">
                <Link href={`/categories/${o.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: o.tone }}>
                    <Image src={o.image} alt="" fill sizes="160px" className="object-contain p-3 transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <p className="mt-3 font-serif text-lg leading-tight text-forest">{o.name}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/partnerships#enquiry" className="btn-forest mt-14">Enquire about bulk supply <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </>
  );
}
