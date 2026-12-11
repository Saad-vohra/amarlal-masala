import type { ReactNode } from "react";

/**
 * Phone-only auto-scrolling row (hidden from 640px up, where pages show their own grid).
 * Pass the <li> items as children; they are rendered twice for a seamless loop, and the
 * copy is hidden from screen readers. Pauses while touched; with reduced motion it stops
 * and becomes a normal swipeable row.
 */
export default function MobileMarquee({
  children,
  label,
  duration = 22,
  className = "",
}: {
  children: ReactNode;
  label?: string;
  duration?: number;
  className?: string;
}) {
  return (
    <div
      className={`no-scrollbar overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto sm:hidden ${className}`}
    >
      <div
        className="animate-marquee flex w-max active:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:px-5"
        style={{ animationDuration: `${duration}s` }}
      >
        <ul className="flex" aria-label={label}>{children}</ul>
        <ul className="flex" aria-hidden="true">{children}</ul>
      </div>
    </div>
  );
}
