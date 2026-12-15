"use client";

import { useEffect, useState } from "react";
import { brand, isExternal, menu, type MenuItem } from "@/content/menu";
import { href } from "@/lib/path";
import { SearchBox } from "./SearchBox";

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  // Abstract contour mark (map contour lines), not a cultural motif.
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle cx="20" cy="20" r="18.5" />
      <path d="M6 25c4-5 7-9 11-9s6 4 9 4 5-3 8-6" />
      <path d="M8 29c4-3 7-6 10-6s6 3 9 3 5-2 7-4" opacity=".6" />
      <path d="M11 32.5c3-2 6-4 8-4s5 2 8 2" opacity=".35" />
    </svg>
  );
}

/** Logo: mark + wordmark. Swap for the official logo file when supplied. */
export function Logo({ size = "lg" }: { size?: "lg" | "sm" }) {
  const lg = size === "lg";
  return (
    <a href={href("/")} className="group flex items-center gap-3 text-gold" aria-label={`${brand.name}: ${brand.tagline}, home`}>
      <Mark className={`${lg ? "h-8 w-8 md:h-11 md:w-11" : "h-8 w-8"} shrink-0 transition-transform duration-700 group-hover:rotate-[20deg]`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-medium tracking-[0.02em] text-ivory ${lg ? "text-xl md:text-[1.9rem]" : "hidden text-lg 2xl:block"}`}>{brand.name}</span>
        {lg && (
          <span className="mt-1.5 hidden font-mono text-[10px] uppercase tracking-[0.32em] text-gold/80 sm:block">{brand.tagline}</span>
        )}
      </span>
    </a>
  );
}

function linkProps(item: MenuItem) {
  return isExternal(item.href)
    ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
    : { href: href(item.href) };
}

function ExternalIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4.5 2.5h5v5M9.5 2.5 3 9" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // Collapse the logo row once the visitor scrolls.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the menu item for the section currently on screen.
  useEffect(() => {
    const ids = menu.map((m) => m.section).filter(Boolean) as string[];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 200 && setCurrent(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearch(false);
        setMenuOpen(false);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const solid = compact || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-500 ${
          solid ? "border-b border-ivory/10 bg-charcoal/92 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-charcoal/80 to-transparent"
        }`}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-charcoal">
          Skip to content
        </a>

        {/* Row 1: logo (centred). Collapses on scroll on desktop. */}
        <div
          className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-out ${
            compact ? "grid-rows-[0fr] opacity-0 max-xl:grid-rows-[1fr] max-xl:opacity-100" : "grid-rows-[1fr] opacity-100"
          }`}
        >
          <div className="min-h-0">
            <div className="relative mx-auto flex h-[72px] max-w-[1440px] items-center justify-center px-5 md:h-[84px] md:px-10">
              {/* Mobile menu button */}
              <button
                type="button"
                className="absolute left-5 border border-ivory/20 p-2 text-ivory md:left-10 xl:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label="Menu"
                onClick={() => setMenuOpen((m) => !m)}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>

              <Logo />

              <button
                type="button"
                onClick={() => setSearch(true)}
                className="absolute right-5 flex items-center gap-2 border border-ivory/20 px-3 py-2 text-ivory/80 transition-colors hover:border-gold hover:text-ivory md:right-10"
                aria-label="Open archive search"
              >
                <SearchIcon />
                <kbd className="hidden font-mono text-[10px] text-ivory/50 md:inline">/</kbd>
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: menu (desktop) */}
        <nav aria-label="Primary" className={`hidden border-t transition-colors duration-500 xl:block ${solid ? "border-transparent" : "border-ivory/10"}`}>
          <div className="relative mx-auto flex h-14 max-w-[1440px] items-center justify-center px-10">
            {/* Small logo + search appear here once the logo row has collapsed */}
            <div className={`absolute left-10 transition-all duration-500 ${compact ? "translate-x-0 opacity-100" : "pointer-events-none -translate-x-3 opacity-0"}`}>
              <Logo size="sm" />
            </div>

            <ul className="flex items-center gap-1">
              {menu.map((item) => {
                const active = item.section && item.section === current;
                if (item.highlight) {
                  return (
                    <li key={item.label} className="ml-2 2xl:ml-4">
                      <a
                        {...linkProps(item)}
                        className="group flex items-center gap-2 whitespace-nowrap border border-gold px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] 2xl:px-5 2xl:tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-charcoal"
                      >
                        {item.label}
                        <ExternalIcon className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={item.label}>
                    <a
                      {...linkProps(item)}
                      aria-current={active ? "location" : undefined}
                      className={`group relative block whitespace-nowrap px-3 py-2 text-[12px] font-medium uppercase tracking-[0.12em] 2xl:px-4 2xl:tracking-[0.18em] transition-colors ${
                        active ? "text-gold" : "text-ivory/80 hover:text-ivory"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-4 -bottom-0.5 h-px origin-center bg-gold transition-transform duration-500 ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => setSearch(true)}
              className={`absolute right-10 flex items-center gap-2 border border-ivory/20 px-3 py-2 text-ivory/80 transition-all duration-500 hover:border-gold hover:text-ivory ${
                compact ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-label="Open archive search"
              tabIndex={compact ? 0 : -1}
            >
              <SearchIcon />
              <kbd className="font-mono text-[10px] text-ivory/50">/</kbd>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <nav id="mobile-nav" aria-label="Primary" className="h-[calc(100svh-72px)] overflow-y-auto border-t border-ivory/10 px-5 pb-10 xl:hidden">
            <ul>
              {menu.map((item, i) => (
                <li key={item.label} className="anim-fade border-b border-ivory/10" style={{ animationDelay: `${i * 50}ms`, animationDuration: "500ms" }}>
                  <a
                    {...linkProps(item)}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-4 font-display text-3xl ${item.highlight ? "text-gold" : "text-ivory"}`}
                  >
                    {item.label}
                    {isExternal(item.href) ? <ExternalIcon className="h-4 w-4" /> : <span aria-hidden className="text-lg text-gold">→</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {search && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Archive search"
          className="fixed inset-0 z-50 flex items-start justify-center bg-charcoal/85 px-5 pt-[14vh] backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setSearch(false)}
        >
          <div className="w-full max-w-2xl">
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/50">
              <span>Archive search</span>
              <button type="button" onClick={() => setSearch(false)} className="hover:text-ivory">
                Close · Esc
              </button>
            </div>
            <SearchBox autoFocus />
          </div>
        </div>
      )}
    </>
  );
}
