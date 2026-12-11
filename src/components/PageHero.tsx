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
      <div className="container-lux relative grid items-center gap-10 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ivory/55">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} className="opacity-60" />}
                {c.href ? <Link href={c.href} className="hover:text-gold">{c.label}</Link> : <span className="text-ivory/85">{c.label}</span>}
              </span>
            ))}
          </nav>
          <p className="eyebrow eyebrow-line mb-5 text-gold">{eyebrow}</p>
          <h1 className="text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/70 sm:text-base">{intro}</p>}
        </div>
        {image && (
          <div className="relative mx-auto hidden aspect-square w-full max-w-[380px] md:block">
            <div className="absolute inset-[12%] rounded-full bg-deep/60 blur-2xl" />
            <Image src={image} alt={imageAlt} fill priority sizes="380px" className="pack-shadow object-contain" />
          </div>
        )}
      </div>
    </section>
  );
}
