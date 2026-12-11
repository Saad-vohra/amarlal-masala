import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2";
};

export default function SectionHeading({ eyebrow, title, subtitle, align = "left", tone = "dark", className = "", as = "h2" }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow eyebrow-line mb-5 ${tone === "light" ? "text-gold" : "text-brand"} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      )}
      <H className={`text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem] ${tone === "light" ? "text-ivory" : "text-forest"}`}>{title}</H>
      {subtitle && (
        <p className={`mt-5 text-[15px] leading-relaxed sm:text-base ${tone === "light" ? "text-ivory/70" : "text-charcoal/70"}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
