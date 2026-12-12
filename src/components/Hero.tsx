"use client";

import { href } from "@/lib/path";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/approved";
import { heroMedia } from "@/content/demo";
import { SearchBox } from "./SearchBox";

/** Deterministic ridge line for the illustrated fallback backdrop. */
function ridge(seed: number, base: number, amp: number, w = 1600, h = 900) {
  const pts: string[] = [];
  for (let x = 0; x <= w; x += 20) {
    const t = x / w;
    const y =
      base -
      amp *
        (0.55 * Math.sin(t * 6.2 + seed) +
          0.3 * Math.sin(t * 13.7 + seed * 2.1) +
          0.15 * Math.sin(t * 31 + seed * 3.3)) -
      amp * 0.4 * Math.exp(-((t - 0.3 - seed * 0.05) ** 2) / 0.02);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,${h} L${pts.join(" L")} L${w},${h} Z`;
}

const layers = [
  { d: ridge(0.4, 430, 90), fill: "#2b3f37", op: 0.55 },
  { d: ridge(1.7, 520, 80), fill: "#22362f", op: 0.75 },
  { d: ridge(2.9, 610, 70), fill: "#1b2c26", op: 0.9 },
  { d: ridge(4.2, 700, 55), fill: "#151f1b", op: 1 },
  { d: ridge(5.5, 800, 40), fill: "#111713", op: 1 },
];

function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="anim-slowzoom absolute inset-0">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0f1512" />
              <stop offset=".55" stopColor="#1d2e28" />
              <stop offset=".8" stopColor="#4a4a37" />
            </linearGradient>
            <radialGradient id="sun" cx=".68" cy=".46" r=".35">
              <stop offset="0" stopColor="#b69a60" stopOpacity=".45" />
              <stop offset="1" stopColor="#b69a60" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#eae1ce" stopOpacity="0" />
              <stop offset=".5" stopColor="#eae1ce" stopOpacity=".09" />
              <stop offset="1" stopColor="#eae1ce" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#sky)" />
          <rect width="1600" height="900" fill="url(#sun)" />
          {layers.map((l, i) => (
            <g key={i}>
              <path d={l.d} fill={l.fill} opacity={l.op} />
              {i < 3 && <rect y={380 + i * 95} width="1600" height="120" fill="url(#mist)" />}
            </g>
          ))}
        </svg>
      </div>
      {/* Drifting mist band */}
      <div className="anim-drift absolute -inset-x-[10%] top-[48%] h-40 bg-[radial-gradient(ellipse_at_center,rgba(234,225,206,0.10),transparent_70%)] blur-2xl" />
    </div>
  );
}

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
        <Backdrop />
      )}

      {/* Cinematic vignette + letterbox shading */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(23,25,22,0.75)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal to-transparent" />

      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-28 pt-32 md:px-10">
        <span aria-hidden className="anim-fade mb-10 block h-px w-24 bg-gold" style={{ animationDelay: "0.2s" }} />

        <h1 id="hero-title" className="anim-rise max-w-[18ch] font-display text-[clamp(2.8rem,6.4vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.01em] text-ivory" style={{ animationDelay: "0.4s" }}>
          {hero.headline}
        </h1>

        <div className="anim-fade mt-8 flex items-center gap-5" style={{ animationDelay: "1.2s" }}>
          <span aria-hidden className="h-px w-16 bg-gold" />
          <p className="max-w-xl text-lg text-ivory/85 md:text-xl">{hero.subheadline}</p>
        </div>

        <div className="anim-fade mt-12 max-w-2xl" style={{ animationDelay: "1.7s" }}>
          <SearchBox />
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
        ) : (
          <p className="max-w-[16rem] text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45">
            Placeholder backdrop · approved hero film to be supplied
          </p>
        )}
      </div>
    </section>
  );
}
