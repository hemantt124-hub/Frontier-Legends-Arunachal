# Frontier Legends: An Archive of Arunachal Pradesh

Interactive digital archive website for Arunachal Tourism. Full brief, including the approved content that must not be changed: [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md).

## Live preview

https://hemantt124-hub.github.io/frontier-legends-arunachal/

To update it: `npm run build:pages`, then push the contents of `out/` to the `gh-pages` branch.

## Status: landing page prototype

Built so far (`/`):

- Cinematic hero with headline entrance, film grain, muted background video support (with play/pause) and a static fallback for slow connections or reduced motion
- Global archive search with live, grouped suggestions and highlighted terms (press `/` anywhere)
- Timeline: scroll-driven era chapters, sticky era rail with progress, jump-to-era, background tint per era, chapter links
- Themes: asymmetric bento grid for the four priority themes, secondary grid for the eight standard themes
- People: working category filters and name search over placeholder portrait slots
- Places: atlas panel with sliding place-dossier panel (decorative contours only; real map loads once verified boundary data is supplied)
- Sources & Research: parchment research section
- Footer links to `/archive` and `/search` without changing the approved primary navigation

The other routes from the brief (`/timeline`, `/themes/[theme]`, `/people`, `/places`, `/sources-research`, `/archive`, `/search` and their detail pages) currently show a labelled placeholder page. They are the next phase.

## Content rules

- `src/content/approved.ts` holds all approved text, verbatim. Do not edit it except to match the brief.
- `src/content/demo.ts` holds clearly marked demonstration placeholders. No historical facts, people, dates, records or coordinates are invented.
- `npm run verify:content` checks every approved string against the brief.
- Archival media (hero film, photographs, video) should be served from external storage / CDN, never committed to this repo. Set the hero sources in `src/content/demo.ts` (`heroMedia`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · self-hosted fonts (Cormorant Garamond, Source Sans 3, IBM Plex Mono). Motion is CSS + IntersectionObserver and respects `prefers-reduced-motion`. MapLibre GL JS and HLS playback come in with the Places and Archive pages.
