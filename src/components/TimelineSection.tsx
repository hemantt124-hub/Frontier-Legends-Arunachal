"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { primaryNav, timeline } from "@/content/approved";
import { eraImages, src, srcSet } from "@/content/media";
import { href } from "@/lib/path";
import { Credit } from "./Credit";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const eras = timeline.eras;
const N = eras.length;

/**
 * "Time travel" grade: the further back the era, the more the photograph looks
 * like an old print (sepia, desaturated). Colour returns as you reach the present.
 */
function grade(i: number): CSSProperties {
  const age = 1 - i / (N - 1); // 1 = oldest, 0 = present
  return {
    filter: `sepia(${(0.85 * age).toFixed(2)}) grayscale(${(0.35 * age).toFixed(2)}) contrast(${(1 + 0.12 * age).toFixed(2)}) brightness(${(0.82 + 0.1 * (1 - age)).toFixed(2)})`,
  };
}

/** Hotspot positions (percent of stage) per era: markers awaiting verified records. */
const hotspots: [number, number][][] = [
  [[48, 40], [62, 28], [72, 62]],
  [[44, 55], [58, 38], [74, 48]],
  [[50, 35], [60, 60], [74, 28]],
  [[46, 50], [58, 32], [70, 58]],
  [[50, 45], [62, 25], [74, 55]],
  [[45, 35], [58, 55], [72, 40]],
  [[48, 58], [60, 36], [73, 52]],
];

export function TimelineSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0..1 across the whole timeline
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1]));
  const [openSpot, setOpenSpot] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Natural scrolling drives the stage (no scroll-jacking).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / range));
      setProgress(p);
      const a = Math.min(N - 1, Math.floor(p * N));
      setActive((prev) => (prev === a ? prev : a));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Load images for the active era and its neighbours only.
  useEffect(() => {
    setSeen((s) => {
      const next = new Set(s);
      [active - 1, active, active + 1].forEach((i) => i >= 0 && i < N && next.add(i));
      return next.size === s.size ? s : next;
    });
    setOpenSpot(null);
  }, [active]);

  const scrollToProgress = useCallback(
    (p: number, smooth: boolean) => {
      const el = trackRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + Math.min(1, Math.max(0, p)) * range, behavior: smooth && !reduced ? "smooth" : "auto" });
    },
    [reduced],
  );

  const goTo = useCallback((i: number) => scrollToProgress((i + 0.5) / N, true), [scrollToProgress]);

  // Draggable time handle on the rail.
  const pFromPointer = (clientX: number) => {
    const r = railRef.current!.getBoundingClientRect();
    return (clientX - r.left) / r.width;
  };
  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => scrollToProgress(pFromPointer(e.clientX), false);
    const up = () => setDragging(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging, scrollToProgress]);

  const era = eras[active];
  const withinEra = Math.min(1, Math.max(0, progress * N - active)); // 0..1 inside current era
  const longPeriod = !(/^\d/.test(era.period) && era.period.length <= 9);

  return (
    <section id="timeline" aria-labelledby="timeline-title" className="relative bg-charcoal">
      <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-28 md:px-10 md:pt-40">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="01" label={primaryNav[0].label} />
            <h2 id="timeline-title" className="mt-6 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.98] text-ivory">
              {timeline.header}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ivory/75">{timeline.subheader}</p>
            <p className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-gold/80">
              <span aria-hidden className="relative inline-block h-5 w-3 overflow-hidden rounded-full border border-gold/60">
                <span className="anim-cue absolute inset-x-[3px] top-0 block h-1.5 rounded-full bg-gold" />
              </span>
              Scroll, drag the timeline, or use ← → keys
            </p>
          </div>
        </Reveal>
      </div>

      {/* Scroll track: one viewport per era. The stage stays pinned while you scroll through it. */}
      <div ref={trackRef} className="relative" style={{ height: `${N * 100}vh` }}>
        {/* Anchors so each era is directly linkable (#era-slug) */}
        {eras.map((e, i) => (
          <span
            key={e.slug}
            id={`era-${e.slug}`}
            aria-hidden
            className="absolute left-0"
            style={{ top: `${((i + 0.5) / N) * (N - 1) * 100}vh` }}
          />
        ))}

        <div
          className="sticky top-0 h-[100svh] overflow-hidden"
          onMouseMove={(e) => {
            if (reduced) return;
            const r = e.currentTarget.getBoundingClientRect();
            setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
          }}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Photographs: cross-fade + slow push-in + cursor parallax */}
          <div
            className="absolute -inset-[4%] transition-transform duration-700 ease-out"
            style={{ transform: `translate3d(${tilt.x * -22}px, ${tilt.y * -14}px, 0)` }}
          >
            {eras.map((e, i) =>
              seen.has(i) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={e.slug}
                  src={src(eraImages[e.slug])}
                  srcSet={srcSet(eraImages[e.slug])}
                  sizes="100vw"
                  alt=""
                  aria-hidden
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out"
                  style={{
                    ...grade(i),
                    opacity: i === active ? 1 : 0,
                    transform: reduced ? undefined : `scale(${i === active ? 1 + 0.06 * withinEra : 1.1})`,
                  }}
                />
              ) : null,
            )}
          </div>

          {/* Darkening, vignette, grain for legibility and an "old print" feel */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/45 to-charcoal/10" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/60" />
          <div aria-hidden className="grain pointer-events-none absolute inset-0 transition-opacity duration-1000" style={{ opacity: 1 - (active / (N - 1)) * 0.7 }} />

          {/* Ghost period, huge, drifting with scroll */}
          <p
            aria-hidden
            key={`ghost-${active}`}
            className="anim-fade pointer-events-none absolute -right-[2vw] bottom-[16vh] select-none whitespace-nowrap font-display text-[clamp(7rem,20vw,20rem)] font-light leading-none text-ivory/[0.08]"
            style={{ transform: reduced ? undefined : `translateX(${(withinEra - 0.5) * -6}vw)` }}
          >
            {era.period}
          </p>

          {/* Hotspots */}
          {hotspots[active].map(([x, y], h) => (
            <div key={`${active}-${h}`} className="absolute z-[15] max-lg:hidden" style={{ left: `${x}%`, top: `${y}%` }}>
              <button
                type="button"
                aria-expanded={openSpot === h}
                aria-label={`Historical marker ${h + 1}`}
                onClick={() => setOpenSpot(openSpot === h ? null : h)}
                className="group relative -translate-x-1/2 -translate-y-1/2 p-3"
              >
                <span className="absolute inset-0 m-auto h-9 w-9 animate-ping rounded-full border border-gold/60 motion-reduce:animate-none" />
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-charcoal/60 backdrop-blur-sm transition-transform group-hover:scale-110">
                  <span className="font-mono text-[11px] text-gold">{h + 1}</span>
                </span>
              </button>
              {openSpot === h && (
                <div className="anim-fade absolute left-6 top-4 w-64 border border-gold/40 bg-charcoal/90 p-4 text-left shadow-2xl backdrop-blur-md" style={{ animationDuration: "400ms" }}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    Marker {h + 1} · {era.period}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">Awaiting a verified archival record for this point in the story.</p>
                  <button type="button" onClick={() => setOpenSpot(null)} className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/50 hover:text-ivory">
                    Close ×
                  </button>
                </div>
              )}
            </div>
          ))}

          {/* Era copy */}
          <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-center px-5 pb-36 pt-24 md:px-10">
            <div key={active} className="pointer-events-auto max-w-xl">
              <p className="anim-fade font-mono text-[11px] uppercase tracking-[0.26em] text-gold" style={{ animationDuration: "700ms" }}>
                Era {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
              </p>
              <p
                className={`anim-rise mt-4 font-display font-light leading-[0.88] tracking-[-0.02em] text-parchment ${
                  longPeriod ? "text-[clamp(3rem,6.5vw,6rem)]" : "text-[clamp(4rem,10vw,9rem)]"
                }`}
                style={{ animationDuration: "900ms" }}
              >
                {era.period}
              </p>
              <h3 className="anim-rise mt-5 font-display text-[clamp(2rem,3.6vw,3.3rem)] leading-tight text-ivory" style={{ animationDuration: "1000ms", animationDelay: "120ms" }}>
                {era.title}
              </h3>
              <a
                href={href(`/timeline/${era.slug}`)}
                className="anim-fade group mt-10 inline-flex items-center gap-4 border border-ivory/30 bg-charcoal/30 px-6 py-3.5 text-sm uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                style={{ animationDelay: "300ms" }}
              >
                Open chapter
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-gradient-to-l from-charcoal/85 via-charcoal/50 to-transparent xl:block" />
          {/* Era index (desktop): every chapter at a glance, clickable */}
          <ol className="absolute right-10 top-1/2 z-10 hidden -translate-y-1/2 space-y-3 text-right [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] xl:block" aria-label="Eras">
            {eras.map((e, i) => (
              <li key={e.slug}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? "step" : undefined}
                  className={`group ml-auto flex items-center justify-end gap-3 transition-all duration-500 ${i === active ? "text-ivory" : "text-ivory/60 hover:text-ivory"}`}
                >
                  <span className={`font-display transition-all duration-500 ${i === active ? "text-xl" : "text-base"}`}>{e.title}</span>
                  <span className={`h-px transition-all duration-500 ${i === active ? "w-10 bg-gold" : "w-4 bg-ivory/30 group-hover:w-6"}`} />
                </button>
              </li>
            ))}
          </ol>

          {/* Time rail: draggable handle, clickable stops, keyboard control */}
          <div className="absolute inset-x-0 bottom-0 z-20 border-t border-ivory/10 bg-charcoal/75 backdrop-blur-md">
            <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-3 md:px-10">
              <div className="mb-1 flex items-center justify-between gap-4">
                <Credit image={eraImages[era.slug]} className="truncate text-ivory/45" />
                <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/40 md:block">
                  {Math.round(progress * 100)}% through time
                </span>
              </div>
              <div
                ref={railRef}
                role="slider"
                tabIndex={0}
                aria-label="Timeline position"
                aria-valuemin={1}
                aria-valuemax={N}
                aria-valuenow={active + 1}
                aria-valuetext={`${era.period}: ${era.title}`}
                onKeyDown={(e) => {
                  const k = e.key;
                  if (k === "ArrowRight" || k === "ArrowDown") goTo(Math.min(N - 1, active + 1));
                  else if (k === "ArrowLeft" || k === "ArrowUp") goTo(Math.max(0, active - 1));
                  else if (k === "Home") goTo(0);
                  else if (k === "End") goTo(N - 1);
                  else return;
                  e.preventDefault();
                }}
                onPointerDown={(e) => {
                  if ((e.target as HTMLElement).closest("[data-stop]")) return;
                  setDragging(true);
                  scrollToProgress(pFromPointer(e.clientX), false);
                }}
                className={`relative h-12 touch-none select-none ${dragging ? "cursor-grabbing" : "cursor-pointer"}`}
              >
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ivory/20" />
                <div className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-brown to-gold" style={{ width: `${progress * 100}%` }} />
                {Array.from({ length: N * 6 + 1 }, (_, t) =>
                  t % 6 === 0 ? null : (
                    <span
                      key={t}
                      aria-hidden
                      className={`absolute top-1/2 h-1.5 w-px -translate-y-1/2 ${t / (N * 6) <= progress ? "bg-gold/60" : "bg-ivory/15"}`}
                      style={{ left: `${(t / (N * 6)) * 100}%` }}
                    />
                  ),
                )}
                {eras.map((e, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={e.slug}
                      type="button"
                      data-stop
                      tabIndex={-1}
                      onClick={() => goTo(i)}
                      className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-2"
                      style={{ left: `${((i + 0.5) / N) * 100}%` }}
                      aria-label={`${e.period}: ${e.title}`}
                    >
                      <span
                        className={`block rotate-45 border transition-all duration-500 ${
                          on
                            ? "h-3.5 w-3.5 border-gold bg-gold"
                            : i < active
                              ? "h-2.5 w-2.5 border-gold bg-gold/40"
                              : "h-2.5 w-2.5 border-ivory/40 bg-charcoal group-hover:border-gold"
                        }`}
                      />
                      <span
                        className={`absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] transition-colors max-md:hidden ${
                          on ? "text-gold" : "text-ivory/40 group-hover:text-ivory/80"
                        }`}
                      >
                        {e.period}
                      </span>
                    </button>
                  );
                })}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[width,height] ${dragging ? "h-7 w-7" : "h-5 w-5"}`}
                  style={{ left: `${progress * 100}%` }}
                >
                  <span className="absolute inset-0 rounded-full border-2 border-gold bg-charcoal shadow-[0_0_0_6px_rgba(182,154,96,0.15)]" />
                  <span className="absolute inset-[30%] rounded-full bg-gold" />
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/50 md:hidden">{era.period} · drag to travel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
