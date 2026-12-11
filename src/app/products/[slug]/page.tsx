import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
import { getCategory, getProduct, products, site } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: p.image ? { images: [p.image] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const fill = related.length < 4 ? products.filter((x) => x.brand === p.brand && x.category !== p.category && x.image).slice(0, 4 - related.length) : [];
  const waText = encodeURIComponent(`Hello Amarlal Masala, I would like to enquire about ${p.name}.`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    brand: { "@type": "Brand", name: p.brand },
    category: cat.name,
    description: p.description,
    ...(p.image ? { image: p.image } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-ivory">
        <div className="container-lux pt-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal/50">
            <Link href="/" className="hover:text-forest">Home</Link><ChevronRight size={12} />
            <Link href="/products" className="hover:text-forest">Products</Link><ChevronRight size={12} />
            <Link href={`/categories/${cat.slug}`} className="hover:text-forest">{cat.name}</Link><ChevronRight size={12} />
            <span className="text-forest">{p.name}</span>
          </nav>
        </div>
        <div className="container-lux grid gap-12 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-16">
          <ProductGallery product={p} />

          <div className="lg:pt-6">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <Link href={`/categories/${cat.slug}`} className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand hover:underline">{cat.name}</Link>
                {p.brand !== "Amarlal" && (
                  <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] ${p.brand === "Varun" ? "bg-[#f4c21a] text-[#7a0f12]" : "bg-brand text-white"}`}>{p.brand}</span>
                )}
                {p.badge && <span className="bg-brand px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white">{p.badge}</span>}
              </div>
              <h1 className="mt-5 text-[clamp(2.2rem,10vw,2.8rem)] leading-[1.02] text-forest sm:text-6xl">{p.name}</h1>
              {p.localName && <p className="mt-3 text-lg text-charcoal/60">{p.localName}</p>}
              <p className="mt-7 text-[15px] leading-[1.8] text-charcoal/75 sm:text-base">{p.description}</p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10 border-y border-forest/10 py-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/50">Available pack sizes</p>
              {p.sizes.length ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.sizes.map((s) => <li key={s} className="border border-forest/25 bg-cream/60 px-4 py-2 font-serif text-xl text-forest">{s}</li>)}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-charcoal/65">Pack sizes are not listed in our catalogue — please contact us for availability.</p>
              )}
              {p.notes && (
                <ul className="mt-6 space-y-2">
                  {p.notes.map((n) => (
                    <li key={n} className="flex gap-3 text-[14px] text-charcoal/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{n}</li>
                  ))}
                </ul>
              )}
            </Reveal>

            <Reveal delay={0.12} className="mt-9">
              <div className="bg-forest p-7 text-ivory">
                <p className="font-serif text-2xl">Buying for your business?</p>
                <p className="mt-2 text-sm text-ivory/70">Distributors, retailers and institutions — enquire about supply and institutional packs.</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link href="/partnerships#enquiry" className="btn-ivory max-sm:min-h-[50px]">Business Enquiry <ArrowUpRight size={15} /></Link>
                  <a href={`${site.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn-outline-light max-sm:min-h-[50px]"><WhatsAppIcon size={15} /> WhatsApp</a>
                </div>
                <a href={site.phoneHref} className="mt-5 flex items-center gap-2 text-[13px] text-ivory/65 hover:text-gold"><Phone size={14} /> {site.phone}</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length + fill.length > 0 && (
        <section className="bg-cream py-14 sm:py-20 lg:py-28">
          <div className="container-lux">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-4xl text-forest sm:text-5xl">You may also like</h2>
              <Link href={`/categories/${cat.slug}`} className="link-arrow">View {cat.name} <ArrowUpRight size={14} /></Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
              {[...related, ...fill].map((r) => <li key={r.slug}><ProductCard product={r} /></li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
