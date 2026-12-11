"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, reduce || !wide ? 0 : 60]);

  const pack = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 70 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease },
  });

  return (
    <section ref={ref} className="relative overflow-hidden bg-forest text-ivory" aria-labelledby="hero-title">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_72%_45%,rgba(196,170,112,0.16),transparent_65%)]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <svg className="pointer-events-none absolute right-[-12%] top-[-18%] hidden h-[900px] w-[900px] text-gold/[0.13] lg:block" viewBox="0 0 900 900" fill="none" aria-hidden>
        <circle cx="450" cy="450" r="449" stroke="currentColor" />
        <circle cx="450" cy="450" r="330" stroke="currentColor" strokeDasharray="2 6" />
        <path d="M0 450H900M450 0V900" stroke="currentColor" strokeOpacity=".5" />
      </svg>

      <div className="container-lux relative flex min-h-[calc(100svh-100px)] flex-col pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[clamp(1rem,3.2svh,1.75rem)] sm:grid sm:min-h-[calc(100svh-120px)] sm:items-center sm:gap-6 sm:pb-16 sm:pt-12 lg:min-h-[720px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-4 lg:py-16">
        {/* Copy */}
        <motion.div style={{ y: yCopy }} className="relative z-10 max-w-xl shrink-0">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="eyebrow eyebrow-line text-gold [text-wrap:balance] max-sm:gap-2.5 max-sm:whitespace-nowrap max-sm:text-[clamp(8.5px,2.5vw,10px)] max-sm:tracking-[0.16em] max-sm:before:!w-5"
          >
            The Luxury of Authentic Indian Flavour
          </motion.p>
          <h1 id="hero-title" className="mt-[clamp(0.6rem,1.8svh,1rem)] text-[clamp(2rem,9.4vw,2.3rem)] leading-[1.02] sm:mt-7 sm:text-[4.4rem] sm:leading-[0.98] lg:text-[5.4rem] xl:text-[6rem]">
            {["Extraordinary", "Flavours.", "Authentic Roots."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-0.5 sm:pb-1">
                <motion.span
                  className={`block ${i === 2 ? "italic text-gold-soft" : ""}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="mt-[clamp(0.5rem,1.6svh,0.875rem)] max-w-[34rem] text-[13px] leading-[1.55] text-ivory/75 sm:mt-7 sm:max-w-md sm:text-base sm:leading-relaxed"
          >
            <span className="sm:hidden">Discover authentic Indian flavours, crafted with passion since 1992.</span>
            <span className="hidden sm:inline">Discover the richness of Indian culinary traditions, brought to life through our passion for authentic flavours.</span>
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="mt-[clamp(0.9rem,2.4svh,1.25rem)] flex gap-2.5 sm:mt-9 sm:flex-wrap sm:gap-3"
          >
            <Link href="/products" className="btn-ivory max-sm:min-h-[42px] max-sm:flex-1 max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:py-2.5 max-sm:text-[12px] max-[359px]:text-[11px]">Explore <span className="hidden sm:inline">Our&nbsp;</span>Products <ArrowUpRight size={14} className="max-[359px]:hidden" /></Link>
            <Link href="/partnerships" className="btn-outline-light max-sm:min-h-[42px] max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 max-sm:py-2.5 max-sm:text-[12px] max-[359px]:text-[11px]">Partner With Us</Link>
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-[clamp(0.75rem,2svh,1.1rem)] flex items-center gap-3 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.22em] text-ivory/55 sm:mt-12 sm:gap-6 sm:text-[10px] sm:tracking-[0.3em]"
          >
            <span>Est. 1992</span>
            <span className="h-px w-5 bg-gold/60 sm:w-8" />
            <span>Godhra, Gujarat</span>
          </motion.div>
        </motion.div>

        {/* Product composition */}
        <div className="relative mx-auto mt-1 min-h-[220px] w-full max-w-[420px] flex-1 max-sm:max-h-[360px] sm:mt-0 sm:aspect-[1.1/1] sm:max-w-[640px] sm:flex-none lg:max-w-none">
          {/* spice platter, top right */}
          <motion.div style={{ y: yBack }} className="absolute -right-[2%] top-0 w-[29%] sm:-right-[10%] sm:-top-[6%] sm:w-[46%]">
            <motion.div
              initial={reduce ? false : { opacity: 0, rotate: -20, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.2, ease }}
            >
              <Image src="/images/ingredients/spice-platter-2.webp" alt="" width={1228} height={1210} priority sizes="(max-width:1024px) 45vw, 300px" className="h-auto w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]" />
            </motion.div>
          </motion.div>

          {/* halo + pedestal */}
          <div className="absolute left-1/2 top-[8%] hidden aspect-square w-[78%] -translate-x-1/2 rounded-full border border-gold/20 sm:block" />
          <motion.div
            initial={reduce ? false : { opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.2, ease }}
            className="absolute bottom-[8%] left-1/2 h-[16%] w-[84%] -translate-x-1/2"
          >
            <div className="absolute inset-0 translate-y-[18%] rounded-[50%] bg-black/35 blur-xl" />
            <div className="absolute inset-x-0 bottom-0 top-[22%] rounded-[50%] bg-gradient-to-b from-[#b89c62] to-[#7d6638]" />
            <div className="absolute inset-x-0 top-0 h-[78%] rounded-[50%] bg-[radial-gradient(ellipse_at_50%_35%,#e8d6a8,#cdb482_60%,#b89c62)]" />
          </motion.div>

          {/* packs */}
          <motion.div style={{ y: yFront }} className="absolute inset-0">
            <motion.div {...pack(0.35)} className="absolute bottom-[17%] left-[6%] w-[31%] -rotate-[7deg]">
              <Image src="/images/products/grounded-spices/chilli-powder.webp" alt="Amarlal Premium Chilli Powder pack" width={738} height={1100} priority sizes="(max-width:1024px) 30vw, 200px" className="pack-shadow h-auto w-full" />
            </motion.div>
            <motion.div {...pack(0.65)} className="absolute bottom-[17%] right-[6%] w-[31%] rotate-[7deg]">
              <Image src="/images/products/grounded-spices/turmeric-powder.webp" alt="Amarlal Premium Turmeric Powder pack" width={726} height={1100} priority sizes="(max-width:1024px) 30vw, 200px" className="pack-shadow h-auto w-full" />
            </motion.div>
            <motion.div {...pack(0.5)} className="absolute bottom-[19%] left-1/2 w-[36%] -translate-x-1/2">
              <Image src="/images/products/grounded-spices/coriander-powder.webp" alt="Amarlal Premium Coriander Powder pack" width={726} height={1100} priority sizes="(max-width:1024px) 36vw, 240px" className="pack-shadow h-auto w-full" />
            </motion.div>
          </motion.div>

          {/* loose ingredients */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.95, ease }}
            className="absolute bottom-[2%] left-0 w-[30%] sm:left-[-4%] sm:w-[34%]"
          >
            <Image src="/images/ingredients/coriander-seeds.webp" alt="" width={1400} height={713} sizes="220px" className="h-auto w-full drop-shadow-[0_12px_10px_rgba(0,0,0,0.35)]" />
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1.05, ease }}
            className="absolute bottom-[1%] right-0 w-[31%] sm:right-[-6%] sm:w-[36%]"
          >
            <Image src="/images/ingredients/turmeric-roots.webp" alt="" width={1400} height={728} sizes="230px" className="h-auto w-full drop-shadow-[0_12px_10px_rgba(0,0,0,0.35)]" />
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, rotate: 30 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1.4, delay: 1.15, ease }}
            className="absolute left-0 top-[4%] w-[22%] -rotate-12 sm:left-[-2%] sm:top-[14%] sm:w-[30%]"
          >
            <Image src="/images/ingredients/red-chilli.webp" alt="" width={1400} height={823} sizes="200px" className="animate-float h-auto w-full drop-shadow-[0_18px_14px_rgba(0,0,0,0.4)]" />
          </motion.div>

          <p className="absolute bottom-[-4%] right-0 hidden text-[10px] sm:block font-semibold uppercase tracking-[0.28em] text-ivory/45">01 / The Essentials</p>
        </div>
      </div>
    </section>
  );
}
