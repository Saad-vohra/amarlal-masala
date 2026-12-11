import Image from "next/image";
import { Phone } from "lucide-react";
import WhatsAppIcon from "../WhatsAppIcon";
import EnquiryForm from "../EnquiryForm";
import Reveal from "../Reveal";
import { site } from "@/lib/data";

export default function DistributorSection() {
  return (
    <section id="distributor" className="relative overflow-hidden border-t border-[#D6CCB9]/70 bg-[#F3EEE2] py-16 text-[#123D2E] sm:py-24 lg:py-32" aria-labelledby="dist-title">
            <svg className="pointer-events-none absolute -left-60 bottom-[-300px] h-[800px] w-[800px] text-[#B18B4C]/20" viewBox="0 0 800 800" fill="none" aria-hidden>
        <circle cx="400" cy="400" r="399" stroke="currentColor" /><circle cx="400" cy="400" r="300" stroke="currentColor" />
      </svg>
      <div className="container-lux relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <Reveal>
            <p className="eyebrow eyebrow-line text-[#B18B4C]">Become a Distributor</p>
            <h2 id="dist-title" className="mt-6 text-5xl leading-[1.02] text-[#123D2E] sm:text-6xl">Let&apos;s Bring Authentic Flavours to More Kitchens</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#5C6258]">
              Interested in partnering with Amarlal Masala? Connect with us to explore business and distribution opportunities.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 space-y-4">
            <a href={site.phoneHref} className="flex items-center gap-4 text-[#123D2E] transition-colors hover:text-[#B18B4C]">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#D6CCB9] bg-[#F9F6EF]"><Phone size={16} /></span>
              {site.phone}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-[#123D2E] transition-colors hover:text-[#B18B4C]">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#D6CCB9] bg-[#F9F6EF]"><WhatsAppIcon size={16} /></span>
              WhatsApp us
            </a>
          </Reveal>
          <Reveal delay={0.15} className="relative mt-14 hidden h-56 lg:block">
            <Image src="/images/products/blended-spices/dhaniya-jeera-powder.webp" alt="" width={726} height={1100} className="pack-shadow absolute left-0 top-0 h-56 w-auto -rotate-6" />
            <Image src="/images/products/blended-spices/garam-masala.webp" alt="" width={735} height={1100} className="pack-shadow absolute left-32 top-4 h-52 w-auto rotate-3" />
            <Image src="/images/products/grounded-spices/kashmiri-chilli-powder.webp" alt="" width={559} height={822} className="pack-shadow absolute left-64 top-8 h-48 w-auto rotate-[8deg]" />
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div id="enquiry" className="scroll-mt-28 border border-[#D6CCB9] bg-[#EAE3D4] p-6 shadow-[0_30px_60px_-40px_rgba(18,61,46,0.35)] sm:p-10">
            <EnquiryForm tone="ivory" defaultType="Distributorship" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
