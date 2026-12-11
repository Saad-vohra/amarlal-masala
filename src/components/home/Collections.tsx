import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bySlugs, type Product } from "@/lib/data";
import Reveal from "../Reveal";
import { swipeItem, swipeRow } from "@/lib/swipe";

function Explore({ href, light = false, label = "Explore Collection" }: { href: string; light?: boolean; label?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2 border-b pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${light ? "border-gold/60 text-ivory hover:text-gold" : "border-forest/40 text-forest hover:border-brand hover:text-brand"}`}>
      {label} <ArrowUpRight size={14} />
    </Link>
  );
}

function PackLink({ p, className = "", sizes = "220px" }: { p: Product; className?: string; sizes?: string }) {
  return (
    <Link href={`/products/${p.slug}`} className={`group relative block ${className}`} aria-label={p.name}>
      <Image src={p.image!} alt={`${p.brand} ${p.name} pack`} fill sizes={sizes} className="pack-shadow object-contain transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3" />
    </Link>
  );
}

/* A — Grounded Spices: dark, image-led product shelf */
function Grounded() {
  const items = bySlugs(["premium-chilli-powder", "premium-kashmiri-chilli-powder", "premium-coriander-powder", "premium-turmeric-powder"]);
  return (
    <section className="relative overflow-hidden bg-deep py-12 text-ivory sm:py-24 lg:py-32" aria-labelledby="col-a">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <Image src="/images/ingredients/red-chilli-2.webp" alt="" width={428} height={464} className="pointer-events-none absolute -left-12 top-10 w-28 rotate-12 opacity-60 sm:-left-10 sm:top-16 sm:w-52 sm:opacity-80" />
      <div className="container-lux relative">
        <div className="grid gap-4 sm:gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal>
            <p className="eyebrow eyebrow-line text-gold">Collection A · Grounded Spices</p>
            <h2 id="col-a" className="mt-3 text-[1.65rem] leading-[1.05] sm:mt-6 sm:text-6xl sm:leading-[1] lg:text-7xl">
              The Everyday <span className="font-script text-[1.15em] text-gold">Essentials</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-3">
            <p className="max-w-md text-[13px] leading-relaxed text-ivory/70 sm:text-[15px]">
              Chilli, Kashmiri chilli, coriander and turmeric — the four pillars of the Indian spice box, in 500g, 200g and 100g packs.
            </p>
            <div className="mt-4 sm:mt-6"><Explore href="/categories/grounded-spices" light /></div>
          </Reveal>
        </div>

        <div className="relative mt-7 sm:mt-16">
          <div className="absolute inset-x-0 bottom-0 hidden h-[22%] bg-gradient-to-b from-[#1c4a39] to-[#123d2e] md:block" />
          <div className="absolute inset-x-0 bottom-[22%] hidden h-px bg-gold/40 md:block" />
          <ul className={`relative grid grid-cols-2 gap-x-4 gap-y-10 px-0 sm:gap-x-6 sm:gap-y-12 sm:px-2 md:grid-cols-4 ${swipeRow}`}>
            {items.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.08} className={`flex flex-col items-center max-sm:border max-sm:border-ivory/10 max-sm:bg-ivory/[0.04] max-sm:p-3 ${swipeItem}`}>
                <PackLink p={p} className="aspect-[3/4.4] w-full [&_img]:object-bottom" sizes="(max-width:768px) 45vw, 260px" />
                <div className="relative mt-4 text-center sm:mt-6">
                  <h3 className="text-lg leading-tight sm:text-2xl">{p.name.replace("Premium ", "")}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-gold sm:text-[11px] sm:tracking-[0.2em]">{p.sizes.join(" · ")}</p>
                  <Link href={`/products/${p.slug}`} className="mt-3 inline-flex min-h-[32px] items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory sm:hidden">View Product <ArrowUpRight size={12} /></Link>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* B — Blended Spices: asymmetric editorial feature */
function Blended() {
  const garam = bySlugs(["premium-garam-masala"])[0];
  const rest = bySlugs(["dhaniya-jeera-powder", "premium-chai-masala", "achaar-masala"]);
  const others = ["Premium Chicken Masala", "Premium Mutton Masala", "Shahi Garam Masala"];
  return (
    <section className="bg-ivory py-12 sm:py-24 lg:py-32" aria-labelledby="col-b">
      <div className="container-lux grid gap-8 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#3e4a1b]">
            <div className="grain absolute inset-0 opacity-[0.1] mix-blend-overlay" />
            <Image src="/images/ingredients/spice-platter-2.webp" alt="" width={1228} height={1210} className="absolute -right-[18%] -top-[14%] w-[70%] opacity-90" />
            <Image src="/images/ingredients/mortar-spices.webp" alt="" width={1322} height={1221} className="absolute -bottom-[6%] -left-[12%] w-[58%]" />
            <Link href={`/products/${garam.slug}`} className="group absolute inset-x-[22%] bottom-[12%] top-[14%]" aria-label={garam.name}>
              <Image src={garam.image!} alt="Amarlal Premium Garam Masala pack" fill sizes="(max-width:1024px) 60vw, 340px" className="pack-shadow object-contain transition-transform duration-700 group-hover:-translate-y-3" />
            </Link>
            <p className="absolute left-6 top-6 font-script text-4xl text-gold-soft">Garam Masala</p>
            <p className="absolute bottom-6 right-6 text-right text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/80">Premium authentic taste<br />500 · 200 · 100 · 50 g</p>
          </div>
        </Reveal>

        <div className="flex flex-col">
          <Reveal>
            <p className="eyebrow eyebrow-line text-brand">Collection B · Blended Spices</p>
            <h2 id="col-b" className="mt-3 text-[1.65rem] leading-[1.08] text-forest sm:mt-6 sm:text-6xl sm:leading-[1.02]">Blends Composed with Care</h2>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-charcoal/70 sm:mt-6 sm:text-[15px]">
              From the Gujarati staple Dhaniya-Jeera to fragrant Chai Masala and authentic Achaar Masala in Sweet and Spicy variants.
            </p>
          </Reveal>
          <ul className="mt-6 grid grid-cols-3 gap-2.5 sm:mt-10 sm:gap-4">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.06}>
                <Link href={`/products/${p.slug}`} className="group block">
                  <div className="relative aspect-[3/4] bg-cream">
                    <Image src={p.image!} alt={`${p.name} pack`} fill sizes="(max-width:1024px) 30vw, 160px" className="pack-shadow-soft object-contain p-3 transition-transform duration-500 group-hover:-translate-y-1.5" />
                  </div>
                  <p className="mt-3 font-serif text-base leading-tight text-forest sm:text-lg">{p.name.replace("Premium ", "")}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1} className="mt-6 border-t border-forest/15 pt-5 sm:mt-10 sm:pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/50">Other blends</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {others.map((o) => <li key={o} className="font-serif text-xl italic text-forest">{o}</li>)}
            </ul>
          </Reveal>
          <div className="mt-6 sm:mt-10"><Explore href="/categories/blended-spices" /></div>
        </div>
      </div>
    </section>
  );
}

/* C — Papad & Traditional: product grid with hero tile */
function Papad() {
  const [chorafali, ...rest] = bySlugs(["premium-chorafali", "premium-urad-papad", "rice-papad", "premium-mathiya", "varun-patla-mathiya"]);
  return (
    <section className="bg-cream py-12 sm:py-24 lg:py-32" aria-labelledby="col-c">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow eyebrow-line text-brand">Collection C · Papad &amp; Traditional</p>
            <h2 id="col-c" className="mt-3 max-w-xl text-[1.65rem] leading-[1.08] text-forest sm:mt-6 sm:text-6xl sm:leading-[1.02]">Crisp Gujarati Favourites</h2>
          </Reveal>
          <Reveal><Explore href="/categories/papad-products" /></Reveal>
        </div>
        <div className="mt-7 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-[1.2fr_2fr]">
          <Reveal className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#1d5a3a] p-5 text-ivory sm:min-h-[460px] sm:p-8">
            <div className="grain absolute inset-0 opacity-[0.08] mix-blend-overlay" />
            <div className="relative">
              <span className="bg-brand px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em]">Best Seller</span>
              <h3 className="mt-4 text-[1.75rem] sm:mt-5 sm:text-4xl">Premium Chorafali</h3>
              <p className="mt-2 text-sm text-ivory/70">500g · 200g · also in container pack</p>
            </div>
            <div className="relative mt-5 h-[190px] sm:mt-6 sm:h-[300px]">
              <Image src={chorafali.image!} alt="Amarlal Premium Chorafali pack" fill sizes="(max-width:1024px) 80vw, 420px" className="pack-shadow object-contain object-left" />
              <Image src="/images/products/papad/chorafali-container.webp" alt="Chorafali container pack" width={677} height={533} className="pack-shadow absolute -bottom-2 right-0 w-[45%]" />
            </div>
            <Link href={`/products/${chorafali.slug}`} className="relative mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">View Product <ArrowUpRight size={14} /></Link>
          </Reveal>
          <ul className={`grid gap-5 sm:grid-cols-2 ${swipeRow}`}>
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.06} className={swipeItem}>
                <Link href={`/products/${p.slug}`} className="group flex h-full items-center gap-4 bg-ivory p-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:border max-sm:border-forest/10 max-sm:p-3.5 sm:gap-5 sm:p-5 transition-colors duration-500 hover:bg-white">
                  <div className="relative aspect-square w-[44%] shrink-0 max-sm:w-full">
                    <Image src={p.image!} alt={`${p.brand} ${p.name} pack`} fill sizes="200px" className="pack-shadow-soft object-contain transition-transform duration-700 group-hover:-translate-y-1.5" />
                  </div>
                  <div className="min-w-0 max-sm:flex max-sm:flex-1 max-sm:flex-col max-sm:items-start">
                    {p.brand === "Varun" && <span className="mb-2 inline-block bg-[#f4c21a] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7a0f12]">Varun</span>}
                    {p.badge && <span className="mb-2 inline-block bg-brand px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white">{p.badge}</span>}
                    <h3 className="text-[1.2rem] leading-tight text-forest sm:text-2xl">{p.name.replace("Varun ", "")}</h3>
                    <p className="mt-1.5 text-[12px] text-charcoal/60 sm:mt-2">{p.sizes.join(" · ")}</p>
                    <span className="mt-4 max-sm:mt-auto max-sm:pt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest group-hover:text-brand">View Product <ArrowUpRight size={13} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* D — Instant Flours & Mixes: staggered composition over food photography */
function Instant() {
  const items = bySlugs(["bhajiya-flour", "gota-flour", "mathiya-flour-jada", "varun-mix-gota-flour", "khaman-instant-mix", "idli-instant-mix"]);
  return (
    <section className="relative overflow-hidden bg-forest py-12 text-ivory sm:py-24 lg:py-32" aria-labelledby="col-d">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <Image src="/images/food/bhajiya.webp" alt="" width={1400} height={1173} className="pointer-events-none absolute -right-20 -top-16 w-[230px] opacity-50 sm:-right-24 sm:-top-24 sm:w-[520px] sm:opacity-90" />
      <div className="container-lux relative">
        <Reveal className="max-w-xl">
          <p className="eyebrow eyebrow-line text-gold">Collection D · Instant Flours &amp; Mixes</p>
          <h2 id="col-d" className="mt-3 text-[1.65rem] leading-[1.08] sm:mt-6 sm:text-6xl sm:leading-[1.02]">Farsan, Made <span className="italic text-gold-soft">Effortless</span></h2>
          <p className="mt-3 text-[13px] leading-relaxed text-ivory/70 sm:mt-6 sm:text-[15px]">Ready flours for bhajiya, gota and mathiya, and instant mixes for khaman and idli — Gujarat&apos;s favourite snacks, simplified.</p>
        </Reveal>
        <ul className={`mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-6 ${swipeRow}`}>
          {items.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06} className={`${i % 2 ? "lg:mt-16" : ""} ${swipeItem}`}>
              <Link href={`/products/${p.slug}`} className="group block h-full max-sm:border max-sm:border-ivory/10 max-sm:bg-ivory/[0.04] max-sm:p-3">
                <div className="relative aspect-[3/4]">
                  <Image src={p.image!} alt={`${p.brand} ${p.name} pack`} fill sizes="(max-width:640px) 45vw, (max-width:1024px) 30vw, 190px" className="pack-shadow object-contain transition-transform duration-700 group-hover:-translate-y-2" />
                </div>
                <div className="mt-4 border-t border-ivory/15 pt-3 sm:mt-5 sm:pt-4">
                  {p.brand === "Varun" && <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-[#f4c21a]">Varun</span>}
                  <h3 className="text-lg leading-tight sm:text-xl">{p.name.replace("Varun ", "")}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-ivory/55">{p.sizes.join(" · ")}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory sm:hidden">View Product <ArrowUpRight size={12} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 sm:mt-14 sm:gap-8">
          <Explore href="/categories/instant-flours" light label="Explore Instant Flours" />
          <Explore href="/categories/instant-mixes" light label="Explore Instant Mixes" />
        </div>
      </div>
    </section>
  );
}

/* E — More From Amarlal: bento grid */
function More() {
  const [fenugreek, besan, soya] = bySlugs(["fenugreek-powder", "besan-gold", "soyakesar-soya-chunks-carton"]);
  return (
    <section className="bg-ivory py-12 sm:py-24 lg:py-32" aria-labelledby="col-e">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow eyebrow-line justify-center text-brand">Collection E</p>
          <h2 id="col-e" className="mt-3 text-[1.65rem] leading-[1.08] text-forest sm:mt-6 sm:text-6xl sm:leading-[1.02]">More From Amarlal</h2>
        </Reveal>
        <div className="mt-7 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-6 md:grid-rows-[auto_auto]">
          <Reveal className="md:col-span-3 md:row-span-2">
            <Link href={`/products/${besan.slug}`} className="group relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden bg-[#e9d27a] p-6 sm:min-h-[520px] sm:p-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-forest/70">Gram Flour · 500g</p>
                <h3 className="mt-3 text-5xl text-forest">Besan Gold</h3>
              </div>
              <Image src="/images/food/kadhi.webp" alt="" width={979} height={1400} className="absolute -right-16 bottom-0 w-[48%] opacity-95" />
              <div className="relative mr-auto h-[280px] w-[58%] sm:ml-0 sm:h-[340px] sm:w-[62%]">
                <Image src={besan.image!} alt="Amarlal Besan Gold pack" fill sizes="320px" className="pack-shadow object-contain transition-transform duration-700 group-hover:-translate-y-2" />
              </div>
              <span className="relative inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">View Product <ArrowUpRight size={14} /></span>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-3" delay={0.05}>
            <Link href={`/products/${fenugreek.slug}`} className="group relative flex h-full min-h-[220px] items-center gap-5 overflow-hidden bg-cream p-6 sm:min-h-[250px] sm:gap-6 sm:p-8">
              <div className="relative h-[170px] w-[38%] shrink-0 sm:h-[200px]">
                <Image src={fenugreek.image!} alt="Amarlal Fenugreek Powder pack" fill sizes="200px" className="pack-shadow-soft object-contain transition-transform duration-700 group-hover:-translate-y-2" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand">Winter special</p>
                <h3 className="mt-2 text-3xl text-forest">Fenugreek Powder</h3>
                <p className="mt-2 text-sm text-charcoal/60">500g</p>
              </div>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-3" delay={0.1}>
            <Link href={`/products/${soya.slug}`} className="group relative flex h-full min-h-[220px] items-center gap-5 overflow-hidden bg-brand p-6 text-white sm:min-h-[250px] sm:gap-6 sm:p-8">
              <div className="relative h-[170px] w-[38%] shrink-0 sm:h-[200px]">
                <Image src={soya.image!} alt="SoyaKesar Soya Chunks carton" fill sizes="200px" className="pack-shadow object-contain transition-transform duration-700 group-hover:-translate-y-2" />
              </div>
              <div>
                <Image src="/images/logo/soyakesar-logo.webp" alt="SoyaKesar" width={1095} height={720} className="h-auto w-32 brightness-0 invert sm:w-40" />
                <p className="mt-3 text-sm text-white/80">Premium soya chunks brand</p>
              </div>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.05}>
            <Link href="/products/cooking-soda" className="flex h-full min-h-[180px] flex-col justify-between gap-4 border border-forest/15 p-6 sm:min-h-[220px] sm:gap-0 sm:p-8 transition-colors hover:bg-cream">
              <h3 className="text-3xl text-forest">Cooking Soda</h3>
              <p className="text-sm leading-relaxed text-charcoal/65">Sodium bicarbonate · quality cooking soda, lab tested · ₹2 / ₹7 / ₹15 packs and 1 kilo packing.</p>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-4" delay={0.1}>
            <Link href="/products/institutional-packs" className="group relative flex h-full min-h-[200px] flex-col justify-between gap-4 overflow-hidden bg-forest p-6 text-ivory sm:min-h-[220px] sm:gap-0 sm:p-8">
              <Image src="/images/ingredients/turmeric-bowl.webp" alt="" width={1389} height={1048} className="absolute -bottom-8 -right-10 w-40 opacity-60 sm:-bottom-10 sm:w-64 sm:opacity-90 transition-transform duration-700 group-hover:scale-105" />
              <h3 className="relative text-3xl">Institutional Packs</h3>
              <p className="relative max-w-[70%] text-sm leading-relaxed text-ivory/70 sm:max-w-sm">Chilli powders, turmeric, dhaniya, dhaniya-jeera, garam masala and more — in-demand quality for businesses.</p>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Collections() {
  return (
    <>
      <Grounded />
      <Blended />
      <Papad />
      <Instant />
      <More />
    </>
  );
}
