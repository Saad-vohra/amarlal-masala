import { site } from "@/lib/data";

export default function AnnouncementBar() {
  return (
    <div className="bg-deep text-ivory/80">
      <div className="container-lux flex h-9 items-center justify-center text-[10px] font-medium uppercase tracking-[0.24em] sm:justify-between">
        <p>Rooted in Gujarat · Since 1992</p>
        <a href={site.phoneHref} className="hidden transition-colors hover:text-gold sm:block">
          Business Enquiries: <span className="tracking-[0.14em] text-ivory">{site.phone}</span>
        </a>
      </div>
    </div>
  );
}
