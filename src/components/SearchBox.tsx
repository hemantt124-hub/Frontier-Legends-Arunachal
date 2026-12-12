"use client";

import { href } from "@/lib/path";

import { useId, useMemo, useRef, useState, type ReactNode } from "react";
import { searchArchive, type SearchRecord } from "@/content/searchIndex";

function highlight(text: string, q: string): ReactNode {
  const query = q.trim();
  if (!query) return text;
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-gold/30 px-0.5 text-inherit">{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  );
}

/** Global archive search with real-time, categorized suggestions (demonstration index). */
export function SearchBox({ size = "lg", autoFocus = false }: { size?: "lg" | "md"; autoFocus?: boolean }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchArchive(q), [q]);
  const groups = useMemo(() => {
    const m = new Map<string, SearchRecord[]>();
    results.forEach((r) => m.set(r.group, [...(m.get(r.group) ?? []), r]));
    return [...m.entries()];
  }, [results]);

  const go = (r: SearchRecord) => {
    setOpen(false);
    window.location.href = href(r.href);
  };

  const big = size === "lg";

  return (
    <div className="relative w-full" role="search">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search the archive
      </label>
      <div
        className={`flex items-center gap-3 border border-ivory/25 bg-charcoal/55 backdrop-blur-md transition-colors focus-within:border-gold ${big ? "px-5 py-4" : "px-4 py-2.5"}`}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id={`${listId}-input`}
          autoFocus={autoFocus}
          type="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
          value={q}
          placeholder="Search eras, themes, people, places, sources…"
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              go(results[active]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className={`w-full bg-transparent text-ivory placeholder:text-ivory/45 focus:outline-none focus-visible:outline-none ${big ? "text-lg" : "text-base"}`}
        />
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/40 sm:block">Demo index</span>
      </div>

      {open && q.trim() && (
        <div
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-[60vh] overflow-y-auto border border-ivory/15 bg-charcoal/95 text-left shadow-2xl backdrop-blur-xl"
        >
          {results.length === 0 ? (
            <p className="px-5 py-4 text-sm text-ivory/60">No matching records in the demonstration index.</p>
          ) : (
            groups.map(([group, items]) => (
              <div key={group} className="border-b border-ivory/10 last:border-0">
                <p className="px-5 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">{group}</p>
                {items.map((r) => {
                  const idx = results.indexOf(r);
                  return (
                    <div
                      key={r.id}
                      id={`${listId}-${r.id}`}
                      role="option"
                      aria-selected={idx === active}
                      onMouseDown={() => go(r)}
                      onMouseEnter={() => setActive(idx)}
                      className={`cursor-pointer px-5 py-2.5 ${idx === active ? "bg-ivory/8" : ""}`}
                    >
                      <span className="block font-display text-lg leading-tight text-ivory">{highlight(r.title, q)}</span>
                      <span className="mt-0.5 block font-mono text-[11px] text-ivory/50">
                        {r.kind}
                        {r.detail && r.detail !== r.kind.split(" · ")[1] ? <> · {highlight(r.detail, q)}</> : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
