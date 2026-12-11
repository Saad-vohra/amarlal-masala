"use client";
import { ArrowUp } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const on = () => {
      setShow(window.scrollY > 700);
      // On mobile the WhatsApp button waits until the hero product showcase has scrolled away.
      setPastHero(window.scrollY > window.innerHeight * 0.9);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div
      className="fixed right-4 z-40 flex flex-col items-center gap-2.5 sm:right-5 sm:gap-3"
      style={{ bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 0.75rem))" }}
    >
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Amarlal Masala on WhatsApp"
        className={`grid h-12 w-12 place-items-center rounded-full bg-forest text-ivory shadow-lg shadow-deep/20 ring-1 ring-gold/40 transition-all duration-500 hover:-translate-y-0.5 lg:pointer-events-auto lg:translate-y-0 lg:opacity-100 ${
          pastHero ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <WhatsAppIcon size={20} />
      </a>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`grid h-10 w-10 place-items-center rounded-full bg-ivory text-forest sm:h-12 sm:w-12 shadow-lg shadow-deep/15 ring-1 ring-forest/15 transition-all duration-500 hover:bg-gold ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
