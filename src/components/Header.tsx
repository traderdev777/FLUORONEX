"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, productsInCategory, products } from "@/content/products";
import { company } from "@/content/company";
import { Wordmark } from "./Wordmark";
import { ArrowRight, Close, Phone, Plus } from "./Icons";

/** `short` is shown between lg and xl, where the bar is tight; `xlOnly` hides the item there. */
const NAV: { label: string; href: string; short?: string; xlOnly?: boolean }[] = [
  { label: "Industries", href: "/#industries", xlOnly: true },
  { label: "Custom Engineering", href: "/custom-engineering", short: "Engineering" },
  { label: "Technical Library", href: "/technical-library", short: "Library" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
/** Secondary links shown only in the mobile menu. */
const NAV_MORE = [
  { label: "Quality", href: "/#quality" },
  { label: "Global", href: "/#global" },
];

export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [openCat, setOpenCat] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const openMega = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(true);
  }, []);
  const scheduleClose = useCallback(() => {
    closeTimer.current = window.setTimeout(() => setMega(false), 140);
  }, []);

  const transparent = overHero && !scrolled && !mega;
  const tone = transparent ? "text-white" : "text-navy-900";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,height] duration-300 ${
          transparent ? "border-b border-white/10 bg-transparent" : "border-b border-steel-200 bg-white"
        }`}
        onMouseLeave={scheduleClose}
      >
        <div
          className={`container-x flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? "h-16" : "h-[76px]"
          } ${tone}`}
        >
          <Link href="/" aria-label="FLUORONEX home" className="shrink-0">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            <button
              type="button"
              className={`relative text-[14px] font-medium transition-opacity hover:opacity-100 ${mega ? "opacity-100" : "opacity-80"}`}
              aria-expanded={mega}
              aria-controls="mega-products"
              onMouseEnter={openMega}
              onFocus={openMega}
              onClick={() => setMega((v) => !v)}
            >
              Products
              <span
                className={`absolute -bottom-[27px] left-0 h-[2px] bg-signal transition-all duration-300 ${mega ? "w-full" : "w-0"}`}
              />
            </button>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onMouseEnter={scheduleClose}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`whitespace-nowrap text-[14px] font-medium transition-opacity hover:opacity-100 ${pathname === n.href ? "opacity-100" : "opacity-80"} ${n.xlOnly ? "hidden xl:inline" : ""}`}
              >
                {n.short ? (
                  <>
                    <span className="xl:hidden">{n.short}</span>
                    <span className="hidden xl:inline">{n.label}</span>
                  </>
                ) : (
                  n.label
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a
              href={company.phone.tel}
              className="hidden items-center gap-2 whitespace-nowrap text-[13px] font-medium opacity-80 hover:opacity-100 2xl:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {company.phone.display}
            </a>
            <Link href="/#rfq" className="btn btn-primary hidden h-10 whitespace-nowrap px-5 text-[13px] sm:inline-flex">
              Request a Quote
            </Link>
            <button
              type="button"
              className="-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
            >
              <span className="h-px w-5 bg-current" />
              <span className="h-px w-5 bg-current" />
              <span className="h-px w-3.5 self-end bg-current mr-[10px]" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <div
          id="mega-products"
          onMouseEnter={openMega}
          className={`absolute inset-x-0 top-full hidden border-b border-steel-200 bg-white transition-[opacity,transform] duration-300 lg:block ${
            mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
          }`}
        >
          <div className="container-x grid grid-cols-12 gap-x-6 py-10">
            <div className="col-span-3 flex flex-col justify-between border-r border-steel-200 pr-8">
              <div>
                <p className="label text-steel-500">Product catalogue</p>
                <p className="display mt-4 text-[26px] leading-[1.1] text-navy-900">
                  {categories.length} product families.
                  <br />
                  {products.length} product lines.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <Link href="/products" className="group inline-flex items-center gap-2 text-[14px] font-medium text-navy-900">
                  View full catalogue
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/custom-engineering" className="group inline-flex items-center gap-2 text-[14px] font-medium text-steel-600 hover:text-navy-900">
                  Custom parts to drawing
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/technical-library" className="group inline-flex items-center gap-2 text-[14px] font-medium text-steel-600 hover:text-navy-900">
                  Technical library
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <div className="col-span-9 grid grid-cols-5 gap-x-6 pl-2">
              {categories.map((c) => {
                const list = productsInCategory(c.slug);
                return (
                  <div key={c.slug}>
                    <Link href={`/products?category=${c.slug}`} className="group block">
                      <span className="label text-signal">{c.index}</span>
                      <span className="mt-2 block min-h-[40px] text-[14px] font-semibold leading-snug text-navy-900 group-hover:underline">
                        {c.short}
                      </span>
                    </Link>
                    <ul className="mt-4 space-y-2 border-t border-steel-200 pt-4">
                      {list.slice(0, 7).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}`} className="text-[13px] text-steel-600 hover:text-navy-900">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                      {list.length > 7 && (
                        <li>
                          <Link href={`/products?category=${c.slug}`} className="text-[13px] font-medium text-navy-900">
                            +{list.length - 7} more
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-navy-950 text-white transition-opacity duration-300 lg:hidden ${
          mobile ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="container-x flex h-[76px] shrink-0 items-center justify-between border-b border-white/10">
          <Wordmark />
          <button type="button" aria-label="Close menu" className="-mr-2 flex h-10 w-10 items-center justify-center" onClick={() => setMobile(false)}>
            <Close />
          </button>
        </div>
        <div className="container-x flex-1 overflow-y-auto pb-10">
          <p className="label mt-8 text-white/45">Products</p>
          <ul className="mt-3 border-t border-white/10">
            {categories.map((c) => {
              const open = openCat === c.slug;
              return (
                <li key={c.slug} className="border-b border-white/10">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenCat(open ? null : c.slug)}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="label text-signal">{c.index}</span>
                      <span className="text-[17px] font-medium">{c.short}</span>
                    </span>
                    <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <ul className="overflow-hidden pl-9">
                      {productsInCategory(c.slug).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}`} className="block py-1.5 text-[14px] text-white/65" onClick={() => setMobile(false)}>
                            {p.name}
                          </Link>
                        </li>
                      ))}
                      <li className="pb-4" />
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 space-y-1">
            {[{ label: "All products", href: "/products" }, ...NAV].map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setMobile(false)} className="display block py-1.5 text-[30px] leading-tight">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-6 border-t border-white/10 pt-6">
            {NAV_MORE.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setMobile(false)} className="text-[15px] text-white/65 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="container-x shrink-0 border-t border-white/10 py-5">
          <div className="flex gap-3">
            <Link href="/#rfq" onClick={() => setMobile(false)} className="btn btn-primary flex-1">
              Request a Quote
            </Link>
            <a href={company.phone.tel} className="btn btn-light px-4" aria-label="Call FLUORONEX">
              <Phone />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
