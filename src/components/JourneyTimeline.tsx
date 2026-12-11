"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { chapters } from "@/lib/journey";


type Media =
  | { kind: "photo"; src: string; alt: string; position?: string }
  | { kind: "brands" }
  | { kind: "packs" };

/** Mobile-only milestones: the four above with their labels and images, closing with "Today". */
const milestones: { label: string; t: string; b: string; media: Media }[] = [
  { label: "1992 · The beginning", t: chapters[0].t, b: chapters[0].b, media: { kind: "photo", src: "/images/brand/founder.webp", alt: "Late Shri Parshottamdas Khimani, founder of Amarlal Masala", position: "50% 18%" } },
  { label: "Craft", t: chapters[1].t, b: chapters[1].b, media: { kind: "photo", src: "/images/ingredients/mortar-spices.webp", alt: "Whole spices in a mortar and pestle" } },
  { label: "Range", t: chapters[2].t, b: chapters[2].b, media: { kind: "photo", src: "/images/ingredients/spice-platter-2.webp", alt: "A platter of ground spices" } },
  { label: "Family", t: chapters[3].t, b: chapters[3].b, media: { kind: "brands" } },
  {
    label: "Today · Amarlal Masala",
    t: "The journey continues",
    b: "Our journey continues through a dedication to bringing rich culinary traditions to kitchens everywhere — to bring the world's richness to your kitchen.",
    media: { kind: "packs" },
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function MilestoneMedia({ media }: { media: Media }) {
  const frame = "relative mt-5 aspect-[16/10] overflow-hidden rounded-[6px]";
  if (media.kind === "photo") {
    return (
      <div className={`${frame} bg-[#EAE3D4]`}>
        <Image src={media.src} alt={media.alt} fill sizes="(max-width:768px) 80vw, 1px" className="object-cover" style={{ objectPosition: media.position ?? "50% 50%" }} />
      </div>
    );
  }
  if (media.kind === "brands") {
    return (
      <div className={`${frame} grid grid-cols-3 items-center gap-4 border border-[#D6CCB9] bg-[#F9F6EF] px-5`}>
        {[
          { src: "/images/logo/amarlal-logo.webp", alt: "Amarlal" },
          { src: "/images/logo/varun-logo.webp", alt: "Varun" },
          { src: "/images/logo/soyakesar-logo.webp", alt: "SoyaKesar" },
        ].map((l) => (
          <div key={l.alt} className="relative h-[46%]">
            <Image src={l.src} alt={l.alt} fill sizes="25vw" className="object-contain" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={`${frame} bg-[#123D2E]`}>
      <div className="absolute inset-x-[14%] bottom-0 top-[12%] flex items-end justify-center gap-[4%]">
        {[
          { src: "/images/products/grounded-spices/chilli-powder.webp", alt: "Amarlal Chilli Powder", cls: "-rotate-6 translate-y-[6%]" },
          { src: "/images/products/blended-spices/garam-masala.webp", alt: "Amarlal Garam Masala", cls: "" },
          { src: "/images/products/grounded-spices/turmeric-powder.webp", alt: "Amarlal Turmeric Powder", cls: "rotate-6 translate-y-[6%]" },
        ].map((p) => (
          <div key={p.alt} className={`relative h-[92%] w-[30%] ${p.cls}`}>
            <Image src={p.src} alt={p.alt} fill sizes="25vw" className="pack-shadow object-contain object-bottom" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Vertical timeline shown below 768px. The gold line grows with scroll and stops at the last marker. */
export default function JourneyTimeline() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const lastRef = useRef<HTMLLIElement>(null);
  const [lineH, setLineH] = useState(0);

  // Line runs from the first marker's centre to the last marker's centre.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => setLineH(lastRef.current?.offsetTop ?? 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={listRef} className="relative mt-10 md:hidden">
      {/* Track + progressive gold line, centred on the 32px markers (x = 16px) */}
      <div aria-hidden className="absolute left-4 top-4 w-px -translate-x-1/2 bg-[#C4AA70]/25" style={{ height: lineH }}>
        <motion.div className="h-full w-full origin-top bg-[#C4AA70]" style={{ scaleY: reduce ? 1 : progress }} />
      </div>

      {milestones.map((m, i) => (
        <li key={m.label} ref={i === milestones.length - 1 ? lastRef : undefined} className="relative pb-11 pl-12 last:pb-0">
          <motion.span
            aria-hidden
            className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-[#C4AA70] bg-[#123D2E] shadow-[0_0_0_5px_#F3EEE2]"
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="h-2 w-2 rotate-45 bg-[#C4AA70]" />
          </motion.span>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
          >
            <p className="pt-[7px] text-[10px] font-semibold uppercase leading-none tracking-[0.24em] text-[#A3843F]">{m.label}</p>
            <h3 className="mt-3 font-serif text-[1.6rem] leading-[1.1] text-[#123D2E]">{m.t}</h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#123D2E]/70">{m.b}</p>
            <MilestoneMedia media={m.media} />
          </motion.div>
        </li>
      ))}
    </ol>
  );
}
