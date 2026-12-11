import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bySlugs, varunSlugs } from "@/lib/data";
import Reveal from "../Reveal";

export default function VarunShowcase() {
  const items = bySlugs(varunSlugs);
  return (
    <section className="relative overflow-hidden bg-[#2b2111] py-16 text-[#fbf1d6] sm:py-24 lg:py-32" aria-labelledby="varun-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(244,194,26,0.18),transparent_55%),radial-gradient(ellipse_at_90%_90%,rgba(196,30,30,0.18),transparent_50%)]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay" />
      <div className="container-lux relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <Image src="/images/logo/varun-logo.webp" alt="Varun" width={1066} height={723} className="h-auto w-44 drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)] sm:w-56" />
            <h2 id="varun-title" className="mt-8 text-5xl leading-[1] sm:text-6xl lg:text-7xl">Discover Varun</h2>
            <p className="mt-5 text-xl font-medium text-[#f4c21a] sm:text-2xl">Everyday flavour. Maximum taste.</p>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#fbf1d6]/70">
              Varun is the value range from the house of Amarlal — everyday spices, garam masala, mathiya and flours, with small packs for every budget. In Varun&apos;s own words: “Minimal Budget! Maximum Taste!”
            </p>
            <Link href="/products?brand=Varun" className="mt-9 inline-flex min-h-[46px] items-center gap-2 bg-[#f4c21a] px-6 py-3.5 text-[13px] font-bold text-[#5a0d10] transition-colors hover:bg-[#ffd84a]">
              Explore Varun Products <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
            {items.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.07} className={i === 0 ? "sm:row-span-2 sm:self-center" : ""}>
                <Link href={`/products/${p.slug}`} className="group block text-center">
                  <div className={`relative ${i === 0 ? "aspect-[3/3.6] sm:aspect-[3/4.4]" : "aspect-[3/3.6]"}`}>
                    <div className="absolute inset-x-[15%] bottom-0 h-6 rounded-[50%] bg-black/40 blur-md" />
                    <Image src={p.image!} alt={`Varun ${p.name.replace("Varun ", "")} pack`} fill sizes="(max-width:640px) 45vw, 220px" className="pack-shadow object-contain transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-[-2deg]" />
                  </div>
                  <h3 className="mt-4 text-xl leading-tight">{p.name.replace("Varun ", "")}</h3>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f4c21a]/80">{p.sizes.slice(0, 2).join(" · ")}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
