import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { bySlugs, recipes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Recipes & Flavour Inspiration",
  description: "Editorial flavour inspiration for everyday Indian cooking with Amarlal Masala spices, besan and instant flours.",
};

export default function RecipesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Recipes" }]}
        eyebrow="Flavour Inspiration"
        title={<>Bring More Flavour to Your <span className="italic text-gold-soft">Kitchen</span></>}
        intro="Simple, home-style ideas featuring Amarlal products. These are illustrative kitchen inspirations rather than official company recipes — adjust to your family's taste."
        image="/images/food/kadhi.webp"
      />
      <div className="py-12 lg:py-20">
        {recipes.map((r, i) => {
          const uses = bySlugs(r.uses);
          return (
            <section key={r.slug} id={r.slug} className="scroll-mt-28 py-12 lg:py-16" aria-labelledby={`${r.slug}-t`}>
              <div className={`container-lux grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Reveal>
                  <div className="relative aspect-[4/5] overflow-hidden bg-deep sm:aspect-[5/4] lg:aspect-[4/5]">
                    <Image src={r.image} alt={r.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="eyebrow eyebrow-line text-brand">{r.kicker}</p>
                  <h2 id={`${r.slug}-t`} className="mt-5 text-5xl leading-[1.02] text-forest sm:text-6xl">{r.title}</h2>
                  <p className="mt-6 text-[15px] leading-relaxed text-charcoal/70">{r.summary}</p>
                  <ol className="mt-8 space-y-4">
                    {r.steps.map((s, n) => (
                      <li key={n} className="flex gap-5 border-t border-forest/10 pt-4">
                        <span className="font-serif text-3xl italic leading-none text-gold">{n + 1}</span>
                        <p className="text-[14.5px] leading-relaxed text-charcoal/80">{s}</p>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/50">Made with</p>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {uses.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="flex items-center gap-3 border border-forest/15 py-2 pl-2 pr-4 transition-colors hover:border-forest hover:bg-cream">
                          <span className="relative h-12 w-10">{p.image && <Image src={p.image} alt="" fill sizes="40px" className="object-contain" />}</span>
                          <span className="font-serif text-lg text-forest">{p.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
