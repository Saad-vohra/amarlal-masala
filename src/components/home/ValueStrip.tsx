const items = ["Authentic Indian Flavours", "Since 1992", "From Gujarat, With Care", "For Kitchens & Businesses"];

export default function ValueStrip() {
  const row = [...items, ...items, ...items, ...items];
  return (
    <section aria-label="Brand values" className="border-y border-forest/10 bg-cream">
      <div className="container-lux hidden h-[68px] items-center justify-between md:flex">
        {items.map((t, i) => (
          <div key={t} className="contents">
            {i > 0 && <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />}
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-forest/80">{t}</span>
          </div>
        ))}
      </div>
      <div className="flex h-14 overflow-hidden md:hidden" aria-hidden>
        <div className="animate-marquee flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-8 text-[10px] font-semibold uppercase tracking-[0.24em] text-forest/80">
              {t} <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            </span>
          ))}
        </div>
      </div>
      <ul className="sr-only md:hidden">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}
