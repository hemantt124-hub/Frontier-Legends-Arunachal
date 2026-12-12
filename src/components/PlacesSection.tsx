"use client";

import { href } from "@/lib/path";

import { useState } from "react";
import { places, primaryNav } from "@/content/approved";
import { placeholderPlaces } from "@/content/demo";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/** Decorative contour field. Purely ornamental: it is NOT a map and encodes no geography. */
function Contours() {
  const rings = [];
  const centers = [
    [300, 260, 1.0],
    [720, 380, 1.3],
    [1040, 220, 0.9],
  ] as const;
  for (const [cx, cy, s] of centers) {
    for (let r = 1; r <= 11; r++) {
      const pts: string[] = [];
      for (let a = 0; a <= 360; a += 8) {
        const t = (a * Math.PI) / 180;
        const wob = 1 + 0.12 * Math.sin(3 * t + r * 0.7) + 0.06 * Math.sin(7 * t + cx);
        const rad = r * 24 * s * wob;
        pts.push(`${(cx + rad * Math.cos(t)).toFixed(1)},${(cy + rad * 0.72 * Math.sin(t)).toFixed(1)}`);
      }
      rings.push(<polygon key={`${cx}-${r}`} points={pts.join(" ")} opacity={0.25 + (r % 4 === 0 ? 0.35 : 0)} />);
    }
  }
  return (
    <svg viewBox="0 0 1280 640" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden fill="none" stroke="#b69a60" strokeWidth="0.8">
      {rings}
      {/* Graticule */}
      <g stroke="#eae1ce" opacity="0.08">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 160} y1="0" x2={i * 160} y2="640" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 160} x2="1280" y2={i * 160} />
        ))}
      </g>
    </svg>
  );
}

export function PlacesSection() {
  const [open, setOpen] = useState<string | null>(null);
  const selected = placeholderPlaces.find((p) => p.id === open);

  return (
    <section id="places" aria-labelledby="places-title" className="grain relative overflow-hidden bg-[#121a16]">
      <div className="relative mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="04" label={primaryNav[3].label} />
            <h2 id="places-title" className="mt-6 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.98] text-ivory">
              {places.header}
            </h2>
          </div>
          <p className="self-end text-lg text-ivory/75 lg:col-span-5">{places.subheader}</p>
        </Reveal>

        <Reveal delay={120} className="relative mt-16 overflow-hidden border border-ivory/12 bg-[#0f1613]">
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[2/1]">
            <Contours />

            {/* Atlas chrome */}
            <div className="absolute left-5 top-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-ivory/50">
              Interactive atlas · prototype
              <br />
              <span className="text-gold/80">Map module: MapLibre GL JS</span>
            </div>
            <div className="absolute bottom-5 left-5 max-w-sm border border-dashed border-gold/40 bg-charcoal/70 p-4 backdrop-blur-sm">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">Awaiting verified data</p>
              <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                Boundaries and location markers load only from authorized, verified geographical data. Contours shown here are decorative.
              </p>
            </div>
            <div aria-hidden className="absolute right-5 top-5 flex flex-col border border-ivory/20 bg-charcoal/60 font-mono text-ivory/60">
              <span className="px-3 py-1.5">+</span>
              <span className="border-t border-ivory/20 px-3 py-1.5">−</span>
            </div>

            {/* Place dossier list */}
            <div className="absolute bottom-5 right-5 top-32 hidden w-72 flex-col gap-2 sm:flex">
              {placeholderPlaces.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setOpen(p.id)}
                  aria-expanded={open === p.id}
                  aria-controls="place-panel"
                  className="flex items-center gap-3 border border-ivory/15 bg-charcoal/70 px-4 py-3 text-left backdrop-blur-sm transition-colors hover:border-gold"
                >
                  <span className="relative flex h-3 w-3 items-center justify-center">
                    <span className="absolute h-3 w-3 animate-ping rounded-full bg-gold/30 motion-reduce:animate-none" />
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </span>
                  <span className="text-sm text-ivory/85">{p.label}</span>
                </button>
              ))}
            </div>

            {/* Sliding information panel */}
            <aside
              id="place-panel"
              aria-hidden={!selected}
              className={`absolute inset-y-0 right-0 z-10 flex w-full max-w-md flex-col border-l border-ivory/15 bg-charcoal/95 p-6 backdrop-blur-md transition-transform duration-500 ${
                selected ? "translate-x-0" : "pointer-events-none translate-x-full"
              }`}
            >
              <div className="flex items-start justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">Place dossier</p>
                <button type="button" onClick={() => setOpen(null)} className="font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/60 hover:text-ivory" tabIndex={selected ? 0 : -1}>
                  Close ×
                </button>
              </div>
              <h3 className="mt-4 font-display text-3xl text-ivory">{selected?.label}</h3>
              <Placeholder kind="Place photograph" className="mt-5 aspect-[16/10] w-full" />
              <dl className="mt-5 grid grid-cols-2 gap-y-2 font-mono text-[11px] text-ivory/55">
                <dt>History</dt>
                <dd>pending</dd>
                <dt>Archival material</dt>
                <dd>pending</dd>
                <dt>Oral history clips</dt>
                <dd>pending</dd>
              </dl>
              <a
                href={href(`/places/${selected?.id ?? ""}`)}
                tabIndex={selected ? 0 : -1}
                className="mt-auto inline-flex items-center justify-between border border-ivory/25 px-5 py-3 text-sm uppercase tracking-[0.16em] text-ivory hover:border-gold hover:bg-gold hover:text-charcoal"
              >
                Open dossier <span aria-hidden>→</span>
              </a>
            </aside>
          </div>
        </Reveal>

        {/* Mobile list */}
        <ul className="mt-4 grid gap-2 sm:hidden">
          {placeholderPlaces.map((p) => (
            <li key={p.id}>
              <a href={href(`/places/${p.id}`)} className="flex items-center justify-between border border-ivory/15 px-4 py-3 text-ivory/85">
                {p.label} <span aria-hidden className="text-gold">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
