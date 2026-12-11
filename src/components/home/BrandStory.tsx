"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import Reveal from "../Reveal";

export default function BrandStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-60, 60]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory py-16 sm:py-24 lg:py-36" aria-labelledby="story-title">
      <div className="container-lux grid items-center gap-14 sm:gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative aspect-square w-full sm:aspect-[4/5]">
          <div className="absolute inset-0 overflow-hidden bg-forest">
            <div className="grain absolute inset-0 opacity-[0.08] mix-blend-overlay" />
            <motion.div style={{ y }} className="absolute inset-[-8%]">
              <Image src="/images/ingredients/spice-bowls.webp" alt="Bowls of whole Indian spices — cinnamon, star anise, cardamom and red chillies" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-contain p-[12%]" />
            </motion.div>
          </div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-8 right-3 w-[38%] sm:-bottom-10 sm:-right-10 sm:w-[42%]">
            <div className="bg-ivory p-3 sm:p-4 shadow-[0_30px_50px_-25px_rgba(13,48,37,0.5)]">
              <Image src="/images/logo/amarlal-logo.webp" alt="Amarlal Masala logo" width={697} height={317} className="h-auto w-full" />
              <p className="mt-2 text-center font-script text-2xl text-brand sm:mt-3 sm:text-3xl">Since 1992</p>
            </div>
          </motion.div>
          <span className="absolute -left-3 top-10 hidden origin-left -rotate-90 text-[10px] font-semibold uppercase tracking-[0.32em] text-forest/50 lg:block" style={{ transform: "translateY(260px) rotate(-90deg)" }}>
            Godhra · Gujarat · India
          </span>
        </div>

        <div>
          <Reveal><p className="eyebrow eyebrow-line text-brand">Our Heritage · Since 1992</p></Reveal>
          <Reveal delay={0.05}>
            <h2 id="story-title" className="mt-6 text-[2.6rem] leading-[1.02] text-forest sm:text-6xl lg:text-[4.2rem]">
              A Legacy of <span className="italic">Authentic</span> Taste
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-[15px] leading-[1.85] text-charcoal/75 sm:text-base">
              Amarlal Masala is built on a passion for authentic flavours and a commitment to quality. Beginning with the entrepreneurial vision of{" "}
              <strong className="font-semibold text-forest">Late Shri Parshottamdas Khimani</strong>, our journey continues through a dedication to bringing rich culinary traditions to kitchens everywhere.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <blockquote className="mt-10 border-l-2 border-gold pl-6 font-serif text-2xl italic leading-snug text-forest/90 sm:text-[1.7rem]">
              “Our commitment is simple: to bring the world&apos;s richness to your kitchen.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 grid max-w-md grid-cols-2 border-y border-forest/15 py-6">
              <div>
                <p className="font-serif text-5xl text-forest">1992</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/55">Established</p>
              </div>
              <div className="border-l border-forest/15 pl-6">
                <p className="font-serif text-5xl text-forest">3</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/55">Brands · Amarlal, Varun, SoyaKesar</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.25}><Link href="/our-story" className="btn-forest mt-10">Discover Our Story <ArrowUpRight size={15} /></Link></Reveal>
        </div>
      </div>
    </section>
  );
}
