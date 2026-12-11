"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, navLinks, products, getCategory } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setDropOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return products
      .filter((p) =>
        [p.name, p.localName, p.brand, getCategory(p.category)?.name].join(" ").toLowerCase().includes(s)
      )
      .slice(0, 6);
  }, [q]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ${
          scrolled ? "border-forest/10 bg-ivory/95 shadow-[0_8px_30px_-18px_rgba(13,48,37,0.35)] backdrop-blur" : "border-transparent bg-ivory"
        }`}
      >
        <div className={`container-lux flex items-center justify-between gap-4 transition-all duration-500 sm:gap-6 ${scrolled ? "h-[60px] lg:h-[68px]" : "h-16 sm:h-[76px] lg:h-[84px]"}`}>
          <Link href="/" aria-label="Amarlal Masala — Home" className="relative shrink-0">
            <Image
              src="/images/logo/amarlal-logo.webp"
              alt="Amarlal Masala"
              width={697}
              height={317}
              priority
              className={`w-auto transition-all duration-500 ${scrolled ? "h-9 lg:h-10" : "h-10 sm:h-12 lg:h-[52px]"}`}
            />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {navLinks.map((l) =>
                l.dropdown ? (
                  <li key={l.href} className="relative" onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
                    <Link
                      href={l.href}
                      className={`group relative flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-semibold tracking-wide ${isActive(l.href) ? "text-forest" : "text-charcoal/75 hover:text-forest"}`}
                      aria-expanded={dropOpen}
                      onFocus={() => setDropOpen(true)}
                    >
                      {l.label}
                      <ChevronDown size={14} className={`transition-transform duration-300 ${dropOpen ? "rotate-180" : ""}`} />
                      <span className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${isActive(l.href) ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </Link>
                    <AnimatePresence>
                      {dropOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-5"
                        >
                          <div className="grid grid-cols-[1fr_200px] overflow-hidden border border-forest/10 bg-ivory shadow-[0_30px_60px_-30px_rgba(13,48,37,0.45)]">
                            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 p-6">
                              {categories.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    href={`/categories/${c.slug}`}
                                    className="group/item flex items-center justify-between border-b border-forest/5 py-2.5 text-[13px] text-charcoal/80 transition-colors hover:text-forest"
                                  >
                                    {c.name}
                                    <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover/item:opacity-100" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link href="/products" className="group/f relative flex flex-col justify-end bg-forest p-5 text-ivory">
                              <Image src="/images/products/blended-spices/garam-masala.webp" alt="" width={140} height={210} className="pack-shadow absolute left-1/2 top-4 h-36 w-auto -translate-x-1/2 transition-transform duration-500 group-hover/f:-translate-y-1" />
                              <span className="font-serif text-xl leading-tight">View the full range</span>
                              <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-gold">All products →</span>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={`group relative whitespace-nowrap py-2 text-[13px] font-semibold tracking-wide ${isActive(l.href) ? "text-forest" : "text-charcoal/75 hover:text-forest"}`}
                    >
                      {l.label}
                      <span className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${isActive(l.href) ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full text-forest transition-colors hover:bg-cream"
            >
              <Search size={19} />
            </button>
            <Link href="/partnerships#enquiry" className="btn-forest hidden !min-h-[42px] whitespace-nowrap !px-5 !py-2.5 !text-[12px] sm:inline-flex lg:!px-4 xl:!px-5">
              Become a Distributor <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full text-forest transition-colors hover:bg-cream lg:hidden"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[45] bg-deep/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-forest px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24 text-ivory sm:px-7 sm:pt-28"
            >
              <ul className="space-y-1">
                {navLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.04 }}>
                    {l.dropdown ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileProducts((v) => !v)}
                          aria-expanded={mobileProducts}
                          className="flex w-full items-center justify-between border-b border-ivory/10 py-3.5 font-serif text-[1.55rem] sm:py-4 sm:text-[1.7rem]"
                        >
                          {l.label}
                          <ChevronDown size={18} className={`transition-transform ${mobileProducts ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {mobileProducts && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                              <li>
                                <Link href="/products" className="block py-3 pl-3 text-[15px] text-gold">All products</Link>
                              </li>
                              {categories.map((c) => (
                                <li key={c.slug}>
                                  <Link href={`/categories/${c.slug}`} className="block py-3 pl-3 text-[15px] text-ivory/75 active:text-gold">{c.name}</Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={l.href}
                        className={`block border-b border-ivory/10 py-3.5 font-serif text-[1.55rem] sm:py-4 sm:text-[1.7rem] ${isActive(l.href) ? "text-gold" : ""}`}
                      >
                        {l.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Link href="/partnerships#enquiry" className="btn-ivory mt-10 w-full">
                Become a Distributor <ArrowUpRight size={15} />
              </Link>
              <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-ivory/50">Rooted in Gujarat · Since 1992</p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-deep/70 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory"
            >
              <div className="container-lux py-8 sm:py-12">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    router.push(`/products?q=${encodeURIComponent(q.trim())}`);
                    setSearchOpen(false);
                  }}
                  className="flex items-center gap-4 border-b border-forest/30 pb-3"
                >
                  <Search size={22} className="shrink-0 text-forest/60" />
                  <label htmlFor="site-search" className="sr-only">Search products</label>
                  <input
                    id="site-search"
                    ref={inputRef}
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search spices, papad, flours…"
                    className="w-full bg-transparent font-serif text-2xl text-forest outline-none placeholder:text-forest/35 sm:text-4xl"
                    autoComplete="off"
                  />
                  <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-cream">
                    <X size={20} />
                  </button>
                </form>
                <div className="mt-6 min-h-[60px]">
                  {q && results.length === 0 && <p className="text-sm text-charcoal/60">No products match “{q}”.</p>}
                  {!q && (
                    <div className="flex flex-wrap gap-2">
                      {["Chilli", "Garam Masala", "Papad", "Besan", "Varun", "Soya"].map((s) => (
                        <button key={s} type="button" onClick={() => setQ(s)} className="border border-forest/20 px-4 py-2 text-[12px] font-semibold text-forest transition-colors hover:bg-forest hover:text-ivory">
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="flex items-center gap-4 bg-cream/60 p-3 transition-colors hover:bg-cream">
                          <div className="relative h-16 w-14 shrink-0">
                            <Image src={p.image ?? p.illustrative ?? "/images/ingredients/spice-bowls.webp"} alt="" fill sizes="56px" className="object-contain" />
                          </div>
                          <div>
                            <p className="font-serif text-lg leading-tight text-forest">{p.name}</p>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55">{getCategory(p.category)?.name}</p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
