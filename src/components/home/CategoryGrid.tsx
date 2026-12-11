"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import Reveal from "../Reveal";

export type CategoryCardData = {
  slug: string;
  name: string;
  short: string;
  image: string;
  tone: string;
  pack?: string;
};

/**
 * Category cards. Mouse/trackpad devices reveal the pack on hover (unchanged).
 * Touch-only devices (no hover) get a tap-to-reveal button over the image;
 * the title and "Explore Collection" stay as the link to the category page.
 */
export default function CategoryGrid({ cats }: { cats: CategoryCardData[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
      {cats.map((c, i) => {
        const on = active === c.slug;
        return (
          <Reveal as="li" key={c.slug} delay={(i % 4) * 0.08} className="relative">
            <Link href={`/categories/${c.slug}`} className="group block focus-visible:outline-none">
              <div
                data-active={on}
                className="group/card relative aspect-[3/4] overflow-hidden ring-gold ring-offset-2 ring-offset-ivory group-focus-visible:ring-2"
                style={{ backgroundColor: c.tone }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.18),transparent_60%)]" />
                <div className="grain absolute inset-0 opacity-[0.08] mix-blend-overlay" />
                <Image
                  src={c.image}
                  alt={`${c.name} by Amarlal Masala`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-[10%] drop-shadow-[0_24px_24px_rgba(0,0,0,0.35)] transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] group-data-[active=true]/card:scale-[1.06] motion-reduce:transition-none"
                />
                {c.pack && (
                  <div
                    className={[
                      "pointer-events-none absolute bottom-[6%] right-[6%] h-[38%] w-[30%] translate-y-3 opacity-0 transition-all duration-700",
                      "group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
                      // touch-only devices: larger pack, fade + scale 0.85 → 1, driven by tap state
                      "[@media(hover:none)]:h-[50%] [@media(hover:none)]:w-[40%] [@media(hover:none)]:translate-y-0 [@media(hover:none)]:scale-[0.85] [@media(hover:none)]:duration-[420ms] [@media(hover:none)]:ease-out",
                      "[@media(hover:none)]:group-data-[active=true]/card:scale-100 [@media(hover:none)]:group-data-[active=true]/card:opacity-100",
                      "motion-reduce:transition-none",
                    ].join(" ")}
                  >
                    <Image src={c.pack} alt="" fill sizes="(hover: none) 180px, 120px" className="pack-shadow object-contain" />
                  </div>
                )}
                <span className="absolute left-4 top-4 font-serif text-sm italic text-ivory/75">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-2xl leading-tight text-forest sm:text-[1.75rem]">{c.name}</h3>
              <p className="mt-2 hidden text-[13px] leading-relaxed text-charcoal/65 sm:block">{c.short}</p>
              <span className="link-arrow mt-4 whitespace-nowrap !text-[10px] !tracking-[0.12em] sm:!text-[11px] sm:!tracking-[0.18em]">
                Explore Collection <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>

            {/* Touch-only reveal control: sits over the image, outside the link, so navigation is untouched */}
            {c.pack && (
              <button
                type="button"
                aria-pressed={on}
                aria-label={on ? `Hide ${c.name} pack` : `Show ${c.name} pack`}
                onClick={() => setActive(on ? null : c.slug)}
                className="absolute inset-x-0 top-0 hidden aspect-[3/4] cursor-pointer outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory [@media(hover:none)]:block"
              >
                <span
                  aria-hidden
                  className={`absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-ivory/40 bg-black/15 text-ivory backdrop-blur-sm transition-transform duration-300 motion-reduce:transition-none ${on ? "rotate-45" : ""}`}
                >
                  <Plus size={14} />
                </span>
              </button>
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}
