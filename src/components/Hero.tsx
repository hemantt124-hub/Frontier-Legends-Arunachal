"use client";

import { href } from "@/lib/path";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/approved";
import { READ_HREF, WATCH_URL } from "@/content/menu";
import { heroMedia } from "@/content/demo";
import { heroImage, src, srcSet } from "@/content/media";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [useVideo, setUseVideo] = useState(false);

  useEffect(() => {
    // Only load video when a source exists, the connection is not slow and motion is allowed.
    if (!heroMedia.videoSrc) return;
    const nav = navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } };
    const slow = nav.connection?.saveData || /2g|3g/.test(nav.connection?.effectiveType ?? "");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setUseVideo(!slow && !reduce);
    setPlaying(!reduce);
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section aria-labelledby="hero-title" className="grain relative z-20 flex min-h-[100svh] flex-col bg-charcoal">
      {useVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={heroMedia.videoSrc}
          poster={heroMedia.posterSrc || undefined}
          muted
          loop
          playsInline
          autoPlay
          aria-hidden
        />
      ) : heroMedia.posterSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={heroMedia.posterSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          {/* Illustrative stock photograph until the approved hero film is supplied */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src(heroImage, 2200)}
            srcSet={srcSet(heroImage)}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            className="anim-slowzoom absolute inset-0 h-full w-full object-cover"
            style={{ filter: "saturate(0.75) brightness(0.8)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/10" />
          <div className="anim-drift absolute -inset-x-[10%] top-[48%] h-40 bg-[radial-gradient(ellipse_at_center,rgba(234,225,206,0.10),transparent_70%)] blur-2xl" />
        </div>
      )}

      {/* Cinematic vignette + letterbox shading */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(23,25,22,0.75)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal to-transparent" />

      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-28 pt-36 md:px-10 lg:pt-48">
        <span aria-hidden className="anim-fade mb-10 block h-px w-24 bg-gold" style={{ animationDelay: "0.2s" }} />

        <h1 id="hero-title" className="anim-rise max-w-[18ch] font-display text-[clamp(2.8rem,6.4vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.01em] text-ivory" style={{ animationDelay: "0.4s" }}>
          {hero.headline}
        </h1>

        <div className="anim-fade mt-8 flex items-center gap-5" style={{ animationDelay: "1.2s" }}>
          <span aria-hidden className="h-px w-16 bg-gold" />
          <p className="max-w-xl text-lg text-ivory/85 md:text-xl">{hero.subheadline}</p>
        </div>

        <div className="anim-fade mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4" style={{ animationDelay: "1.6s" }}>
          <a
            href={WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center justify-center gap-3 bg-gold px-7 text-sm font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-parchment"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-charcoal/40 transition-transform duration-500 group-hover:scale-110">
              <svg viewBox="0 0 12 12" className="ml-0.5 h-2.5 w-2.5" fill="currentColor" aria-hidden>
                <path d="M2 1.2v9.6L10.4 6z" />
              </svg>
            </span>
            Watch Frontier Legends
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={href(READ_HREF)}
            className="group inline-flex h-14 items-center justify-center gap-3 border border-ivory/40 bg-charcoal/30 px-7 text-sm font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
          >
            Read Frontier Legends
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>

      </div>

      {/* Bottom bar: scroll cue + media controls / asset note */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 pb-8 md:px-10">
        <a href={href("#timeline")} className="group flex flex-col items-center gap-3 text-ivory/60 hover:text-ivory" aria-label="Scroll to Timeline">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="relative h-14 w-px overflow-hidden bg-ivory/20">
            <span className="anim-cue absolute inset-x-0 top-0 h-1/2 bg-gold" />
          </span>
        </a>

        {useVideo ? (
          <button
            type="button"
            onClick={toggle}
            className="flex items-center gap-2 border border-ivory/25 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:border-gold"
            aria-label={playing ? "Pause background video" : "Play background video"}
          >
            {playing ? "Pause" : "Play"} · Muted
          </button>
        ) : null}
      </div>
    </section>
  );
}
