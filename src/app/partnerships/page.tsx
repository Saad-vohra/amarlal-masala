import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import MobileMarquee from "@/components/MobileMarquee";
import EnquiryForm from "@/components/EnquiryForm";
import { offerings } from "@/components/home/PartnershipSection";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Partnerships — Become a Distributor",
  description: "Partner with Amarlal Masala — distribution opportunities, institutional spice packs, blended whole spices and custom labelling as per MOQ.",
};

const why = [
  { k: "Since 1992", v: "A Gujarat spice heritage" },
  { k: "3 brands", v: "Amarlal · Varun · SoyaKesar" },
  { k: "9 categories", v: "From spices to instant mixes" },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Partnerships" }]}
        eyebrow="Institutional & Business Partnerships"
        title={<>Growing Together Through <span className="italic text-gold-soft">Quality</span></>}
        intro="From everyday spice essentials to institutional packs, Amarlal offers product solutions for businesses seeking authentic flavours and reliable product ranges."
        image="/images/products/soyakesar/soya-chunks-box.webp"
      />

      <section className="border-b border-forest/10 bg-cream">
        <MobileMarquee label="Why partner with Amarlal" duration={20} className="py-5">
          {why.map((w) => (
            <li key={w.k} className="mr-7 shrink-0 border-r border-forest/10 pr-7">
              <p className="font-serif text-[1.75rem] leading-tight text-forest">{w.k}</p>
              <p className="mt-0.5 whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-charcoal/55">{w.v}</p>
            </li>
          ))}
        </MobileMarquee>
        <ul className="container-lux hidden divide-y divide-forest/10 sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {why.map((w) => (
            <li key={w.k} className="py-8 sm:px-8 sm:first:pl-0">
              <p className="font-serif text-4xl text-forest">{w.k}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-charcoal/55">{w.v}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-lux">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-brand">What we offer businesses</p>
            <h2 className="mt-6 text-5xl leading-[1.02] text-forest sm:text-6xl">In demand quality products</h2>
          </Reveal>
          <ul className="mt-14 grid gap-px bg-forest/10 md:grid-cols-2">
            {offerings.map((o, i) => (
              <Reveal as="li" key={o.title} delay={i * 0.06} className="bg-ivory p-8 sm:p-10">
                <o.icon size={28} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-6 text-3xl text-forest">{o.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-charcoal/70">{o.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="enquiry" className="relative scroll-mt-24 overflow-hidden bg-forest py-16 text-ivory sm:py-24 lg:py-32">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
        <div className="container-lux relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-line text-gold">Become a Distributor</p>
            <h2 className="mt-6 text-5xl leading-[1.02] sm:text-6xl">Let&apos;s Bring Authentic Flavours to More Kitchens</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ivory/70">
              Interested in partnering with Amarlal Masala? Connect with us to explore business and distribution opportunities.
            </p>
            <p className="mt-8 text-sm text-ivory/60">Prefer to talk? Call <a href={site.phoneHref} className="text-gold underline-offset-4 hover:underline">{site.phone}</a></p>
            <div className="relative mt-12 hidden h-64 lg:block">
              <Image src="/images/products/papad/mathiya.webp" alt="" width={998} height={1100} className="pack-shadow absolute left-0 top-0 w-48 -rotate-6" />
              <Image src="/images/products/instant-mixes/khaman-mix.webp" alt="" width={551} height={934} className="pack-shadow absolute left-44 top-6 w-32 rotate-3" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border border-ivory/10 bg-deep/50 p-6 sm:p-10">
              <EnquiryForm tone="dark" defaultType="Distributorship" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
