import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Amarlal Masala — 88/89 GIDC Industrial Estate, Godhra 389001, Gujarat. Call +91 7567697000.",
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Customer care", value: site.phone, href: site.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: site.whatsapp, ext: true },
    { icon: Clock, label: "Hours", value: site.careHours },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        eyebrow="Get in touch"
        title={<>We&apos;d Love to <span className="italic text-gold-soft">Hear</span> From You</>}
        intro="Questions about our products, distribution or institutional supply — reach out and our team will help."
        image="/images/products/blended-spices/chai-masala.webp"
      />
      <section className="py-14 sm:py-20 lg:py-28">
        <div className="container-lux grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-4xl text-forest sm:text-5xl">Amarlal Masala</h2>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-charcoal/55">{site.descriptor}</p>
            </Reveal>
            <Reveal delay={0.05} className="mt-10 flex gap-4">
              <MapPin size={20} className="mt-1 shrink-0 text-gold" />
              <address className="not-italic text-[15px] leading-relaxed text-charcoal/80">
                {site.addressLines[0]}<br />{site.addressLines[1]}
              </address>
            </Reveal>
            <ul className="mt-10 grid gap-px bg-forest/10">
              {cards.map((c, i) => (
                <Reveal as="li" key={c.label} delay={0.08 + i * 0.05} className="bg-ivory">
                  {c.href ? (
                    <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-5 py-5 transition-colors hover:text-brand">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-forest"><c.icon size={18} /></span>
                      <span><span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/50">{c.label}</span><span className="font-serif text-2xl text-forest">{c.value}</span></span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 py-5">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-forest"><c.icon size={18} /></span>
                      <span><span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/50">{c.label}</span><span className="text-[15px] text-forest">{c.value}</span></span>
                    </div>
                  )}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2} className="mt-10 overflow-hidden border border-forest/10">
              <iframe
                title="Map showing GIDC Industrial Estate, Godhra"
                src="https://www.google.com/maps?q=GIDC+Industrial+Estate+Godhra+Gujarat+389001&output=embed"
                className="h-64 w-full grayscale-[40%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="bg-cream p-6 sm:p-10">
              <h2 className="text-3xl text-forest sm:text-4xl">Send an enquiry</h2>
              <p className="mt-2 mb-10 text-sm text-charcoal/60">Fields marked * are required.</p>
              <EnquiryForm tone="light" requireBusiness={false} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
