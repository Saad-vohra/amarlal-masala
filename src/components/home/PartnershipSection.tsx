import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Boxes, PackageOpen, Tag, Wheat } from "lucide-react";
import Reveal from "../Reveal";

export const offerings = [
  { icon: Boxes, title: "Institutional Spice Packs", body: "Chilli powders (Tikhalal, Hot, Superhot, Rajbhog, Kashmiri), turmeric (Goldselam, Selam, Rajapuri), dhaniya, dhaniya-jeera, garam masala, Rajwadi garam masala, chicken masala and more." },
  { icon: Wheat, title: "Blended Whole Spices", body: "Best-quality whole blended spices made with proper hygiene under the quality control of experts — Goa, Super, Golden, Rajbhog and Rajwadi." },
  { icon: PackageOpen, title: "Bulk Product Categories", body: "Institutional packaging for other Amarlal and Varun products can be supplied as per quantitative order." },
  { icon: Tag, title: "Custom Labelling", body: "Labelling for chorafali, mathiya and other spice products is available as per product MOQ." },
];

export default function PartnershipSection() {
  return (
    <section className="relative overflow-hidden bg-ivory py-16 sm:py-24 lg:py-32" aria-labelledby="partner-title">
      <div className="container-lux">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal>
            <p className="eyebrow eyebrow-line text-brand">Institutional &amp; Business</p>
            <h2 id="partner-title" className="mt-6 text-5xl leading-[1.02] text-forest sm:text-6xl">Growing Together Through Quality</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[15px] leading-relaxed text-charcoal/70">
              From everyday spice essentials to institutional packs, Amarlal offers product solutions for businesses seeking authentic flavours and reliable product ranges.
            </p>
            <Link href="/partnerships#enquiry" className="btn-forest mt-7">Become a Business Partner <ArrowUpRight size={15} /></Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="relative min-h-[380px] overflow-hidden bg-deep">
            <Image src="/images/ingredients/spice-platter-2.webp" alt="Assorted whole spices on a brass platter" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-contain p-10" />
            <p className="absolute bottom-6 left-6 font-script text-4xl text-gold-soft">In demand quality</p>
          </Reveal>
          <ul className="grid gap-px bg-forest/10 sm:grid-cols-2">
            {offerings.map((o, i) => (
              <Reveal as="li" key={o.title} delay={i * 0.06} className="group bg-ivory p-8 transition-colors duration-500 hover:bg-cream">
                <o.icon size={26} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-6 text-2xl text-forest">{o.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-charcoal/65">{o.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
