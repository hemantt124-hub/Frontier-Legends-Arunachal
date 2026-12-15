"use client";

import { useState } from "react";
import { places, primaryNav } from "@/content/approved";
import { placePhotos, placeholderPlaces } from "@/content/demo";
import { placeImages, src } from "@/content/media";
import { href } from "@/lib/path";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const MAP_SRC = "/map-arunachal-pradesh.png"; // 740 x 357, transparent background

export function PlacesSection() {
  const [selected, setSelected] = useState<string>(placeholderPlaces[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const place = placeholderPlaces.find((p) => p.id === selected)!;
  const index = placeholderPlaces.indexOf(place);
  const stockPhoto = placeImages[place.id];
  const photoSrc = placePhotos[place.id] ? href(placePhotos[place.id]) : stockPhoto ? src(stockPhoto, 900) : null;

  return (
    <section id="places" aria-labelledby="places-title" className="grain relative overflow-hidden bg-[#121a16]">
      <div className="relative mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="04" label={primaryNav[3].label} />
            <h2 id="places-title" className="mt-6 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.98] text-ivory">
              {places.header}
            </h2>
          </div>
          <p className="self-end text-lg text-ivory/75 lg:col-span-5">{places.subheader}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Map with pointers */}
          <Reveal delay={100} className="lg:col-span-8">
            <div className="relative border border-ivory/10 bg-[radial-gradient(ellipse_at_50%_40%,#1d2a24,#111814_75%)] p-3 sm:p-8 md:p-10">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={href(MAP_SRC)}
                  alt="Map of Arunachal Pradesh showing place markers"
                  width={740}
                  height={357}
                  className="h-auto w-full select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                  draggable={false}
                />

                {placeholderPlaces.map((p, i) => {
                  const on = p.id === selected;
                  const hot = p.id === hovered;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelected(p.id)}
                      onMouseEnter={() => setHovered(p.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(p.id)}
                      onBlur={() => setHovered(null)}
                      aria-pressed={on}
                      aria-label={`${i + 1}. ${p.label}`}
                      className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-0 m-auto rounded-full border border-gold motion-reduce:animate-none ${
                          on ? "h-11 w-11 animate-ping opacity-70 max-sm:h-6 max-sm:w-6" : "h-8 w-8 animate-ping opacity-40 max-sm:hidden"
                        }`}
                      />
                      <span
                        className={`relative flex items-center justify-center rounded-full border-2 font-mono font-semibold shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-all duration-300 ${
                          on
                            ? "h-9 w-9 border-charcoal bg-gold text-[13px] text-charcoal max-sm:h-[18px] max-sm:w-[18px] max-sm:border max-sm:text-[9px]"
                            : "h-7 w-7 border-gold bg-charcoal/90 text-[11px] text-gold group-hover:scale-110 max-sm:h-4 max-sm:w-4 max-sm:border max-sm:text-[8px]"
                        }`}
                      >
                        {i + 1}
                      </span>
                      {/* Tooltip */}
                      <span
                        className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap bg-charcoal px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory shadow-lg transition-all duration-200 max-sm:hidden ${
                          hot && !on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                        }`}
                      >
                        {p.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/40">Click a pointer to open its place dossier</p>
            </div>
          </Reveal>

          {/* Preload supplied place photos so switching pointers feels instant */}
          <div aria-hidden className="hidden">
            {Object.values(placePhotos).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p} src={href(p)} alt="" loading="lazy" />
            ))}
          </div>

          {/* Place list + dossier */}
          <Reveal delay={200} className="flex flex-col gap-4 lg:col-span-4">
            <div key={place.id} className="anim-fade border border-ivory/12 bg-charcoal/70" style={{ animationDuration: "500ms" }}>
              <div className="relative aspect-[16/10] overflow-hidden">
                {photoSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photoSrc} alt={place.label} className="anim-slowzoom h-full w-full object-cover" />
                ) : (
                  <Placeholder kind="Place photograph" className="h-full w-full" />
                )}
                <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-gold font-mono text-[13px] font-semibold text-charcoal">
                  {index + 1}
                </span>
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">Place dossier</p>
                <h3 className="mt-2 font-display text-4xl text-ivory">{place.label}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/55">
                  {["History", "Photographs", "Archival material", "Oral history clips"].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href={href(`/places/${place.id}`)}
                  className="group mt-6 flex items-center justify-between border border-ivory/25 px-5 py-3 text-sm uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                >
                  Open dossier <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            <ol className="grid grid-cols-2 gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-3">
              {placeholderPlaces.map((p, i) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(p.id)}
                    onMouseEnter={() => setHovered(p.id)}
                    onMouseLeave={() => setHovered(null)}
                    aria-pressed={p.id === selected}
                    className={`flex w-full items-center gap-2.5 px-3 py-3 text-left text-sm transition-colors ${
                      p.id === selected ? "bg-gold text-charcoal" : hovered === p.id ? "bg-[#1b2420] text-ivory" : "bg-[#141c18] text-ivory/75 hover:text-ivory"
                    }`}
                  >
                    <span className={`font-mono text-[11px] ${p.id === selected ? "text-charcoal" : "text-gold"}`}>{i + 1}</span>
                    {p.label}
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
