import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story — Since 1992",
  description: "The story of Amarlal Masala — born from the entrepreneurial vision of Late Shri Parshottamdas Khimani in Godhra, Gujarat, in 1992.",
};

const chapters = [
  { k: "1992", t: "A vision takes root", b: "Amarlal Masala is founded in Godhra, Gujarat, born from the entrepreneurial spirit of Late Shri Parshottamdas Khimani." },
  { k: "Craft", t: "Spices as a passion", b: "Crafting exceptional flavours becomes our expertise — handpicking fine ingredients and blending them with care, so every spice tells a story of authenticity and taste." },
  { k: "Range", t: "From spices to staples", b: "Our range grows from grounded and blended spices to powdered spices, papad, instant flours, instant mixes, whole spices and soya chunks." },
  { k: "Family", t: "Three brands, one standard", b: "Alongside Amarlal, the Varun and SoyaKesar brands bring our flavours to more kitchens and budgets — together with institutional packs for businesses." },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Our Story" }]}
        eyebrow="Our Heritage · Since 1992"
        title={<>Where <span className="font-script text-[1.1em] text-gold">Perfection</span> is Everything</>}
        intro="Amarlal Masala, where our story is as rich and diverse as the flavours we offer."
        image="/images/ingredients/spice-bowls.webp"
      />

      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal className="relative">
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden bg-cream">
                <Image src="/images/brand/founder.webp" alt="Late Shri Parshottamdas Khimani, founder of Amarlal Masala" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover grayscale-[20%]" />
              </div>
              <figcaption className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/55">Our founder</p>
                <p className="font-script text-4xl text-forest">Late Shri Parshottamdas Khimani</p>
              </figcaption>
            </figure>
          </Reveal>
          <div className="lg:pt-10">
            <Reveal>
              <p className="eyebrow eyebrow-line text-brand">The beginning</p>
              <h2 className="mt-6 text-5xl leading-[1.02] text-forest sm:text-6xl">Born from the vision of one individual</h2>
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-6 text-[15px] leading-[1.9] text-charcoal/75 sm:text-base">
              <p>
                Amarlal Masala was born from the entrepreneurial spirit of one visionary individual — <strong className="font-semibold text-forest">Late Shri Parshottamdas Khimani</strong>.
                From those beginnings in 1992, our company has blossomed into a beacon of quality and innovation in the world of spices.
              </p>
              <p>
                With an unwavering commitment to sourcing the finest ingredients, from generation to generation, we pride ourselves on delivering freshness and flavour in every product.
                Join us as we continue to push the boundaries of taste and inspire cultural excellence in kitchens everywhere.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <blockquote className="mt-12 bg-forest p-8 font-serif text-2xl italic leading-snug text-ivory sm:p-10 sm:text-3xl">
                “Welcome to Amarlal food world, where spices are our passion and crafting exceptional flavours is our expertise.”
                <footer className="mt-5 font-sans text-[11px] not-italic uppercase tracking-[0.24em] text-gold">From our preface</footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24 lg:py-32">
        <div className="container-lux">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-brand">Our journey</p>
            <h2 className="mt-6 text-5xl leading-[1.02] text-forest sm:text-6xl">A brand built on authentic flavour</h2>
          </Reveal>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
            <div className="absolute left-0 right-0 top-[38px] hidden h-px bg-forest/20 md:block" aria-hidden />
            {chapters.map((c, i) => (
              <Reveal as="li" key={c.k} delay={i * 0.08} className="relative">
                <p className="font-serif text-5xl italic text-gold">{c.k}</p>
                <span className="absolute left-0 top-[34px] hidden h-2.5 w-2.5 rotate-45 bg-brand md:block" aria-hidden />
                <h3 className="mt-8 text-2xl text-forest">{c.t}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-charcoal/70">{c.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-16 text-ivory sm:py-24 lg:py-32">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
        <div className="container-lux relative grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow eyebrow-line text-gold">Our commitment</p>
            <h2 className="mt-6 text-5xl leading-[1.02] sm:text-6xl">To bring the world&apos;s richness to your kitchen</h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ivory/70">
              From traditional blends to innovative creations, each spice embodies our dedication to quality and flavour. Join us in exploring the vibrant world of tastes we offer — transforming every meal into a culinary masterpiece.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="btn-ivory">Explore Our Products <ArrowUpRight size={15} /></Link>
              <Link href="/quality" className="btn-outline-light">Our Quality</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative h-[420px]">
            <Image src="/images/products/grounded-spices/chilli-powder.webp" alt="Amarlal Chilli Powder" width={738} height={1100} className="pack-shadow absolute left-[4%] top-[10%] w-[34%] -rotate-6" />
            <Image src="/images/products/blended-spices/garam-masala.webp" alt="Amarlal Garam Masala" width={735} height={1100} className="pack-shadow absolute left-[33%] top-0 w-[36%]" />
            <Image src="/images/products/grounded-spices/turmeric-powder.webp" alt="Amarlal Turmeric Powder" width={726} height={1100} className="pack-shadow absolute right-[2%] top-[12%] w-[33%] rotate-6" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
