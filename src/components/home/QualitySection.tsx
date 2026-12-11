import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { site } from "@/lib/data";

export const marks = [
  { src: "/images/brand/fssai.webp", alt: "FSSAI", w: 259, h: 154, label: "FSSAI licensed", note: `Lic. No. ${site.fssaiLicence}` },
  { src: "/images/brand/agmark.webp", alt: "AGMARK — Government of India", w: 153, h: 153, label: "AGMARK", note: "Government of India mark" },
  { src: "/images/brand/gs1.webp", alt: "GS1", w: 230, h: 188, label: "GS1", note: "As featured in our catalogue" },
  { src: "/images/brand/make-in-india.webp", alt: "Make in India", w: 933, h: 425, label: "Made in India", note: "Proudly from Gujarat", invert: true },
];

export default function QualitySection() {
  return (
    <section className="bg-cream py-16 sm:py-24 lg:py-32" aria-labelledby="quality-title">
      <div className="container-lux grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-24">
        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow eyebrow-line text-brand">Quality &amp; Trust</p>
            <h2 id="quality-title" className="mt-6 text-5xl leading-[1.02] text-forest sm:text-6xl">Quality at the Heart of Every Flavour</h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-charcoal/70">
              Amarlal Masala operates under FSSAI licence and presents the AGMARK, GS1 and Made in India marks in its catalogue. Our premium range carries the Amarlal 100% Guarantee quality seal on pack.
            </p>
          </Reveal>
          {/* Mobile: one auto-scrolling row of marks (pauses on touch; swipeable when reduced motion is on) */}
          <Reveal className="no-scrollbar -mx-5 mt-7 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto sm:hidden">
            <div className="flex w-max animate-[marquee_22s_linear_infinite] active:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:px-5">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex" aria-hidden={copy === 1 || undefined} aria-label={copy === 0 ? "Quality marks" : undefined}>
                  {marks.map((m) => (
                    <li key={m.label} className="mr-3 flex w-[220px] shrink-0 items-center gap-3 border border-forest/10 bg-ivory/60 px-3.5 py-3">
                      <div className={`flex h-11 w-14 shrink-0 items-center justify-center ${m.invert ? "rounded bg-forest px-1.5" : ""}`}>
                        <Image src={m.src} alt={copy === 0 ? m.alt : ""} width={m.w} height={m.h} className="max-h-9 w-auto object-contain" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif text-[1.05rem] leading-tight text-forest">{m.label}</p>
                        <p className="text-[11px] leading-snug text-charcoal/55">{m.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </Reveal>
          <ul className="mt-12 hidden grid-cols-2 gap-px bg-forest/10 sm:grid">
            {marks.map((m, i) => (
              <Reveal as="li" key={m.label} delay={i * 0.06} className="flex flex-col items-start gap-4 bg-cream p-6">
                <div className={`flex h-14 items-center ${m.invert ? "rounded bg-forest px-3" : ""}`}>
                  <Image src={m.src} alt={m.alt} width={m.w} height={m.h} className="h-12 w-auto object-contain" />
                </div>
                <div>
                  <p className="font-serif text-xl text-forest">{m.label}</p>
                  <p className="text-[12px] text-charcoal/55">{m.note}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-7 sm:mt-10"><Link href="/quality" className="link-arrow">Our approach to quality <ArrowUpRight size={14} /></Link></Reveal>
        </div>

        <Reveal className="relative">
          <div className="relative aspect-square overflow-hidden bg-forest">
            <div className="grain absolute inset-0 opacity-[0.08] mix-blend-overlay" />
            <Image src="/images/ingredients/turmeric-bowl.webp" alt="Turmeric powder and whole turmeric roots" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-contain p-[14%]" />
          </div>
          <div className="absolute -bottom-8 -left-4 flex items-center gap-4 bg-ivory p-5 pr-7 shadow-[0_30px_50px_-30px_rgba(13,48,37,0.6)] sm:-left-10">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-brand">
              <Image src="/images/brand/guarantee-seal.webp" alt="Premium 100% Guarantee quality seal" width={294} height={297} className="h-16 w-16" />
            </div>
            <div>
              <p className="font-serif text-2xl text-forest">100% Guarantee</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal/55">Premium quality seal</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
