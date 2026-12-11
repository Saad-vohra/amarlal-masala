import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { recipes } from "@/lib/data";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

export default function RecipeSection() {
  const list = recipes.slice(0, 3);
  return (
    <section className="bg-cream py-16 sm:py-24 lg:py-32" aria-labelledby="recipe-title">
      <div className="container-lux">
        <SectionHeading
          align="center"
          eyebrow="Flavour Inspiration"
          title={<span id="recipe-title">Bring More Flavour to Your Kitchen</span>}
          subtitle="Editorial ideas for everyday cooking with Amarlal products."
        />
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
          {list.map((r, i) => (
            <Reveal as="li" key={r.slug} delay={i * 0.08} className={`w-[80vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none ${i === 1 ? "md:mt-14" : ""}`}>
              <Link href={`/recipes#${r.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-deep">
                  <Image src={r.image} alt={r.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest">{r.kicker}</span>
                  <h3 className="absolute bottom-5 left-5 right-5 text-[1.7rem] leading-tight text-ivory sm:bottom-6 sm:left-6 sm:right-6 sm:text-3xl">{r.title}</h3>
                </div>
                <p className="mt-5 text-[14px] leading-relaxed text-charcoal/70">{r.summary}</p>
                <span className="link-arrow mt-4">Explore Flavour Inspiration <ArrowUpRight size={14} /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
