import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { MarksMarquee, marks } from "@/components/home/QualitySection";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Quality",
  description: "Quality at Amarlal Masala — FSSAI licensed, with AGMARK, GS1 and Made in India marks as presented in our catalogue.",
};

const pillars = [
  { title: "Handpicked ingredients", body: "We handpick fine ingredients and blend them with care, so every spice tells a story of authenticity and taste.", img: "/images/ingredients/coriander-seeds.webp" },
  { title: "Expert quality control", body: "Our blended whole spices are made with proper hygiene under the quality control of experts.", img: "/images/ingredients/spice-platter-2.webp" },
  { title: "Tested where it matters", body: "Our cooking soda (sodium bicarbonate) is quality cooking soda, lab tested.", img: "/images/ingredients/dhaniya-jeera-bowl.webp" },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Quality" }]}
        eyebrow="Quality & Trust"
        title={<>Quality at the Heart of Every <span className="italic text-gold-soft">Flavour</span></>}
        intro="Our dedication to quality and flavour runs through every product — from traditional blends to everyday essentials."
        image="/images/brand/guarantee-seal.webp"
        imageAlt="Amarlal 100% Guarantee premium quality seal"
      />

      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-lux">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-brand">Marks &amp; licences</p>
            <h2 className="mt-6 text-5xl leading-[1.02] text-forest sm:text-6xl">As presented in our catalogue</h2>
          </Reveal>
          <MarksMarquee className="-mx-5 mt-8" />
          <ul className="mt-14 hidden gap-px bg-forest/10 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {marks.map((m, i) => (
              <Reveal as="li" key={m.label} delay={i * 0.06} className="flex flex-col gap-8 bg-ivory p-8">
                <div className={`flex h-24 items-center ${m.invert ? "w-fit bg-forest px-4" : ""}`}>
                  <Image src={m.src} alt={m.alt} width={m.w} height={m.h} className="h-20 w-auto object-contain" />
                </div>
                <div>
                  <h3 className="text-2xl text-forest">{m.label}</h3>
                  <p className="mt-1 text-[13px] text-charcoal/60">{m.note}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 grid gap-8 bg-cream p-8 sm:grid-cols-[auto_1fr] sm:items-center sm:p-10">
            <div className="grid h-28 w-28 place-items-center rounded-full bg-brand">
              <Image src="/images/brand/guarantee-seal.webp" alt="" width={294} height={297} className="h-24 w-24" />
            </div>
            <div>
              <h3 className="text-3xl text-forest">The Amarlal 100% Guarantee</h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-charcoal/70">
                Our premium grounded and blended spice packs carry the “Premium 100% Guarantee Quality” seal — a promise printed on the pack itself.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest py-16 text-ivory sm:py-24 lg:py-32">
        <div className="container-lux">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-gold">Our approach</p>
            <h2 className="mt-6 text-5xl leading-[1.02] sm:text-6xl">Care in every step</h2>
          </Reveal>
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08}>
                <div className="relative aspect-[4/3] bg-deep">
                  <Image src={p.img} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className="object-contain p-8" />
                </div>
                <h3 className="mt-6 text-3xl">{p.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ivory/70">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-lux flex flex-col items-start justify-between gap-6 border border-forest/15 p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/55">Manufactured by</p>
            <p className="mt-2 font-serif text-3xl text-forest">{site.legalName}</p>
            <p className="mt-2 max-w-lg text-sm text-charcoal/65">{site.catalogueAddress} · FSSAI Lic. No. {site.fssaiLicence}</p>
          </div>
          <Link href="/contact" className="btn-forest shrink-0">Contact Us <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </>
  );
}
