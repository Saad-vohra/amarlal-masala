import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { site } from "@/lib/data";

const quick = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/recipes", label: "Recipes" },
  { href: "/contact", label: "Contact" },
];
const cats = [
  { href: "/categories/grounded-spices", label: "Grounded Spices" },
  { href: "/categories/blended-spices", label: "Blended Spices" },
  { href: "/categories/papad-products", label: "Papad Products" },
  { href: "/categories/instant-flours", label: "Instant Flours" },
  { href: "/categories/instant-mixes", label: "Instant Mixes" },
  { href: "/categories/soya-chunks", label: "Soya Chunks" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep text-ivory/75">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      <div className="container-lux relative">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ivory/10 py-10 sm:py-12 md:flex-row md:items-end">
          <p className="max-w-xl font-serif text-3xl leading-tight text-ivory sm:text-[2.6rem]">
            Experience the <span className="font-script text-[1.35em] text-gold">Perfect</span> Taste.
          </p>
          <Link href="/partnerships#enquiry" className="btn-outline-light">Become a Distributor</Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-12 sm:py-14 lg:grid-cols-[1.3fr_0.8fr_1fr_1.3fr]">
          <div className="col-span-2 sm:col-span-1">
            <div className="inline-block bg-ivory p-3">
              <Image src="/images/logo/amarlal-logo.webp" alt="Amarlal Masala" width={697} height={317} className="h-14 w-auto" />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed">
              Experience the Perfect Taste. A quality food and spices company from Godhra, Gujarat — established since 1992.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-gold">Est. 1992 · Godhra, Gujarat</p>
          </div>

          <div>
            <h3 className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">Quick Links</h3>
            <ul className="space-y-1 text-sm sm:space-y-3">
              {quick.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-gold sm:py-0">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">Product Categories</h3>
            <ul className="space-y-1 text-sm sm:space-y-3">
              {cats.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-gold sm:py-0">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={site.phoneHref} className="hover:text-gold">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <address className="not-italic leading-relaxed">{site.addressLines[0]}<br />{site.addressLines[1]}</address>
              </li>
              <li className="flex gap-3">
                <WhatsAppIcon size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Chat on WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ivory/10 pb-28 pt-7 text-[12px] sm:py-7 text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Amarlal Masala. All Rights Reserved.</p>
          <p>Powered by <a href="https://www.noortechnolab.online/" target="_blank" rel="noopener noreferrer" className="text-ivory/80 underline-offset-4 transition-colors hover:text-gold hover:underline">Noor Technolab</a></p>
        </div>
      </div>
    </footer>
  );
}
