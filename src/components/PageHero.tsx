import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { href?: string; label: string };
type Props = { eyebrow: string; title: React.ReactNode; intro?: string; image?: string; crumbs: Crumb[]; imageAlt?: string };

export default function PageHero({ eyebrow, title, intro, image, crumbs, imageAlt = "" }: Props) {
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <svg className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] text-gold/15" viewBox="0 0 600 600" fill="none" aria-hidden>
        <circle cx="300" cy="300" r="299" stroke="currentColor" />
        <circle cx="300" cy="300" r="220" stroke="currentColor" />
      </svg>
      {/* Two columns at every width: text left, image right (scaled down on phones). */}
      <div className={`container-lux relative grid items-center gap-x-4 py-10 md:gap-10 md:py-20 ${image ? "grid-cols-[minmax(0,1fr)_31%] md:grid-cols-[1.15fr_0.85fr]" : ""}`}>
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/55 sm:text-[11px] md:mb-8">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} className="opacity-60" />}
                {c.href ? <Link href={c.href} className="hover:text-gold">{c.label}</Link> : <span className="text-ivory/85">{c.label}</span>}
              </span>
            ))}
          </nav>
          <p className="eyebrow eyebrow-line mb-4 text-gold md:mb-5">{eyebrow}</p>
          <h1 className="text-[clamp(1.85rem,8.4vw,2.35rem)] leading-[1.04] sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-ivory/70 sm:text-base md:mt-6">{intro}</p>}
        </div>
        {image && (
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[380px] md:aspect-square">
            <div className="absolute inset-[12%] rounded-full bg-deep/60 blur-xl md:blur-2xl" />
            <Image src={image} alt={imageAlt} fill priority sizes="(max-width:768px) 31vw, 380px" className="pack-shadow object-contain" />
          </div>
        )}
      </div>
    </section>
  );
}
