import { primaryNav, timeline, themes, people, places, sourcesResearch } from "./approved";
import { placeholderPlaces } from "./demo";

export type SearchRecord = {
  id: string;
  group: "Timeline" | "Themes" | "People" | "Places" | "Sources & Research";
  kind: string; // metadata label shown in mono
  title: string;
  detail?: string;
  href: string;
};

/**
 * Demonstration search index. Built only from approved content so no
 * records are invented. Archival assets (videos, photographs, documents,
 * oral histories, transcripts) will be added here from the asset catalogue.
 */
export const searchIndex: SearchRecord[] = [
  ...primaryNav.map((n) => ({
    id: `nav-${n.label}`,
    group: n.label as SearchRecord["group"],
    kind: "Section",
    title: n.label,
    href: n.anchor,
  })),
  ...timeline.eras.map((e) => ({
    id: `era-${e.slug}`,
    group: "Timeline" as const,
    kind: `Era · ${e.period}`,
    title: e.title,
    detail: e.period,
    href: `/timeline/${e.slug}`,
  })),
  ...themes.priority.map((t) => ({
    id: `theme-${t.slug}`,
    group: "Themes" as const,
    kind: "Priority theme",
    title: t.title,
    detail: t.text,
    href: `/themes/${t.slug}`,
  })),
  ...themes.standard.map((t) => ({
    id: `theme-${t.slug}`,
    group: "Themes" as const,
    kind: "Theme",
    title: t.title,
    href: `/themes/${t.slug}`,
  })),
  ...people.categories.map((c) => ({
    id: `people-${c}`,
    group: "People" as const,
    kind: "Category",
    title: c,
    href: "#people",
  })),
  {
    id: "places-intro",
    group: "Places",
    kind: "Section",
    title: places.header,
    detail: places.subheader,
    href: "#places",
  },
  ...placeholderPlaces.map((p) => ({
    id: `place-${p.id}`,
    group: "Places" as const,
    kind: "Place dossier",
    title: p.label,
    href: `/places/${p.id}`,
  })),
  {
    id: "sources-intro",
    group: "Sources & Research",
    kind: "Section",
    title: sourcesResearch.header,
    detail: sourcesResearch.subheader,
    href: "#sources-research",
  },
];

export function searchArchive(query: string): SearchRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchIndex.filter((r) =>
    `${r.title} ${r.detail ?? ""} ${r.kind}`.toLowerCase().includes(q),
  );
}
