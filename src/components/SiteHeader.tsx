"use client";

import { href } from "@/lib/path";

import { useEffect, useState } from "react";
import { hero, primaryNav } from "@/content/approved";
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

export function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearch(false);
        setMenu(false);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid || menu ? "border-b border-ivory/10 bg-charcoal/92 backdrop-blur-md" : "border-b border-transparent bg-transparent"
        }`}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-gold focus:px-3 focus:py-2 focus:text-charcoal">
          Skip to content
        </a>
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
          <a href={href("/")} className="flex items-center gap-3 text-gold" aria-label={hero.headline}>
            <Mark />
            <span className="hidden max-w-[15rem] font-display text-[15px] leading-tight text-ivory xl:block">{hero.headline}</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {primaryNav.map((n) => (
                <li key={n.label}>
                  <a
                    href={href(n.anchor)}
                    className="group relative py-2 text-[13px] font-medium uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {n.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="flex items-center gap-2 border border-ivory/20 px-3 py-2 text-ivory/80 transition-colors hover:border-gold hover:text-ivory"
              aria-label="Open archive search"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <kbd className="hidden font-mono text-[10px] text-ivory/50 sm:inline">/</kbd>
            </button>
            <button
              type="button"
              className="border border-ivory/20 p-2 text-ivory lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              aria-label="Menu"
              onClick={() => setMenu((m) => !m)}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menu && (
          <nav id="mobile-nav" aria-label="Primary" className="border-t border-ivory/10 px-5 pb-6 lg:hidden">
            <ul>
              {primaryNav.map((n) => (
                <li key={n.label} className="border-b border-ivory/10">
                  <a href={href(n.anchor)} onClick={() => setMenu(false)} className="block py-4 font-display text-2xl text-ivory">
                    {n.label}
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
