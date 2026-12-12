"use client";

import { href } from "@/lib/path";

import { useMemo, useState } from "react";
import { people, primaryNav, type PeopleCategory } from "@/content/approved";
import { placeholderPeople } from "@/content/demo";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function PeopleSection() {
  const [cat, setCat] = useState<PeopleCategory | "all">("all");
  const [q, setQ] = useState("");

  const shown = useMemo(
    () =>
      placeholderPeople.filter(
        (p) => (cat === "all" || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [cat, q],
  );

  const chip = (active: boolean) =>
    `border px-4 py-2 text-sm transition-colors ${active ? "border-gold bg-gold text-charcoal" : "border-ivory/20 text-ivory/75 hover:border-ivory/50 hover:text-ivory"}`;

  return (
    <section id="people" aria-labelledby="people-title" className="relative bg-charcoal">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="03" label={primaryNav[2].label} />
            <h2 id="people-title" className="mt-6 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.98] text-ivory">
              {people.header}
            </h2>
          </div>
          <p className="self-end text-lg text-ivory/75 lg:col-span-5">{people.subheader}</p>
        </Reveal>

        {/* Filters + name search */}
        <div className="mt-14 flex flex-col gap-5 border-y border-ivory/10 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>
              All
            </button>
            {people.categories.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>
                {c}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 border border-ivory/20 px-4 py-2 focus-within:border-gold lg:w-72">
            <span className="sr-only">Search by name</span>
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name"
              className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus-visible:outline-none"
            />
          </label>
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/40" aria-live="polite">
          {shown.length} profile slots · verified portraits and biographies pending
        </p>

        {/* Portrait gallery */}
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {shown.map((p, i) => (
            <li
              key={`${cat}-${p.id}`}
              className="anim-fade"
              style={{ animationDelay: `${Math.min(i, 12) * 40}ms`, animationDuration: "700ms" }}
            >
              <a href={href(`/people/${p.id}`)} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#201e1a] ring-1 ring-ivory/10">
                  {/* Archival portrait mat: sepia ground, oval mount, no figure drawn */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#3a3127,#1c1915_75%)] transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-[14%] rounded-[50%] border border-gold/25" />
                  <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-gold/60">
                    Portrait
                    <br />
                    placeholder
                  </span>
                </div>
                <p className="mt-3 font-display text-lg leading-tight text-ivory group-hover:text-gold">{p.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/45">{p.category}</p>
              </a>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="mt-6 text-ivory/60">No profiles match this search.</p>}
      </div>
    </section>
  );
}
