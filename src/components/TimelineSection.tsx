"use client";

import { href } from "@/lib/path";

import { useEffect, useRef, useState } from "react";
import { primaryNav, timeline } from "@/content/approved";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/** Background tint per era: shifts subtly as visitors travel through time. */
const tints = ["#1a1d18", "#1d211b", "#191b17", "#1b241f", "#182a24", "#1e2722", "#1a2621"];
const accents = ["#72513b", "#8a6a45", "#6d6a58", "#b69a60", "#7f8f6a", "#9a7b52", "#b69a60"];

export function TimelineSection() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keep the active era button visible in the horizontal rail on small screens.
  useEffect(() => {
    // Scroll only the rail horizontally; never move the page.
    const rail = railRef.current;
    const btn = rail?.children[active] as HTMLElement | undefined;
    if (rail && btn && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: btn.offsetLeft - rail.clientWidth / 2 + btn.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  const progress = ((active + 1) / timeline.eras.length) * 100;

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="relative transition-colors duration-[1200ms]"
      style={{ backgroundColor: tints[active] }}
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-28 md:px-10 md:pt-40">
        <Reveal>
          <SectionLabel index="01" label={primaryNav[0].label} />
          <h2 id="timeline-title" className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.98] text-ivory">
            {timeline.header}
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-ivory/75">{timeline.subheader}</p>
        </Reveal>
      </div>

      {/* Sticky era rail + progress indicator */}
      <nav aria-label="Timeline eras" className="sticky top-[4.5rem] z-30 border-y border-ivory/10 bg-charcoal/85 backdrop-blur-md">
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
          <ol ref={railRef} className="no-scrollbar flex gap-1 overflow-x-auto">
            {timeline.eras.map((era, i) => (
              <li key={era.slug} className="shrink-0 lg:flex-1">
                <a
                  href={`#era-${era.slug}`}
                  aria-current={i === active ? "step" : undefined}
                  className={`block py-3.5 pr-6 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    i === active ? "text-gold" : i < active ? "text-ivory/60" : "text-ivory/35 hover:text-ivory/70"
                  }`}
                >
                  <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle transition-colors ${i <= active ? "bg-gold" : "bg-ivory/25"}`} />
                  {era.period}
                </a>
              </li>
            ))}
          </ol>
          <div aria-hidden className="absolute inset-x-5 bottom-0 h-px bg-ivory/10 md:inset-x-10">
            <div className="h-full bg-gold transition-[width] duration-700" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </nav>

      {/* Era chapters: vertical cinematic storytelling, natural scrolling */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {timeline.eras.map((era, i) => (
          <article
            key={era.slug}
            id={`era-${era.slug}`}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-labelledby={`era-title-${era.slug}`}
            className="grid min-h-[80vh] items-center gap-10 border-b border-ivory/10 py-20 last:border-0 lg:grid-cols-12 lg:gap-16"
          >
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ivory/45">
                Era {String(i + 1).padStart(2, "0")} / {String(timeline.eras.length).padStart(2, "0")}
              </p>
              <p
                className={`mt-4 font-display font-light leading-[0.85] tracking-[-0.02em] ${
                  /^\d/.test(era.period) && era.period.length <= 9 ? "text-[clamp(3.5rem,9vw,8rem)]" : "text-[clamp(3rem,6vw,5.5rem)]"
                }`}
                style={{ color: accents[i] }}
              >
                {era.period}
              </p>
              <h3 id={`era-title-${era.slug}`} className="mt-6 font-display text-[clamp(1.9rem,3.2vw,2.9rem)] leading-tight text-ivory">
                {era.title}
              </h3>

              {/* Interactive historical markers: slots awaiting verified records */}
              <div className="mt-10">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/40">Historical markers</p>
                <ul className="flex flex-wrap gap-2">
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <button
                        type="button"
                        className="group flex items-center gap-2 border border-dashed border-ivory/20 px-3 py-2 font-mono text-[11px] text-ivory/55 transition-colors hover:border-gold hover:text-ivory"
                        title="Awaiting verified record"
                      >
                        <span className="h-2 w-2 rotate-45 border border-gold transition-colors group-hover:bg-gold" />
                        Marker {n} · pending
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={href(`/timeline/${era.slug}`)}
                className="group mt-10 inline-flex items-center gap-4 border border-ivory/25 px-5 py-3 text-sm uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
              >
                Open chapter
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <a href={href(`/timeline/${era.slug}`)} className="group block overflow-hidden" aria-label={`${era.title}, open chapter`}>
                <div className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]">
                  <Placeholder
                    kind={i % 2 ? "Documentary preview" : "Archival photograph"}
                    className="aspect-[16/10] w-full"
                  />
                </div>
              </a>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/40">
                Source attribution · pending · {era.period}
              </p>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
