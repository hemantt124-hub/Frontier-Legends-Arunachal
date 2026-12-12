/**
 * DEMONSTRATION DATA. NOT APPROVED CONTENT.
 *
 * Everything here is a clearly marked placeholder so the prototype's
 * interactions (filters, search, cards) can be demonstrated. No historical
 * facts, names, dates, records or coordinates are invented. Replace these
 * entries with verified records when they are supplied.
 */
import { people, type PeopleCategory } from "./approved";

export type PlaceholderPerson = {
  id: string;
  name: string; // placeholder label, not a real person
  category: PeopleCategory;
};

/** Three placeholder portrait slots per approved category. */
export const placeholderPeople: PlaceholderPerson[] = people.categories.flatMap((category, ci) =>
  [1, 2, 3].map((n) => ({
    id: `person-${ci + 1}-${n}`,
    name: `Profile placeholder ${ci + 1}.${n}`,
    category,
  })),
);

export type PlaceholderPlace = { id: string; label: string };

/**
 * Place dossier slots. Locations, coordinates and descriptions will only be
 * added from verified sources. No markers are plotted until then.
 */
export const placeholderPlaces: PlaceholderPlace[] = [1, 2, 3].map((n) => ({
  id: `place-${n}`,
  label: `Place dossier placeholder ${n}`,
}));

/**
 * Hero media. Leave `videoSrc` empty until approved footage is supplied
 * (served from external object storage / CDN, never from this repository).
 * `posterSrc` is the static fallback image for slower connections.
 */
export const heroMedia = {
  videoSrc: "", // e.g. "https://cdn.example.org/hero/master.m3u8" or an .mp4 rendition
  posterSrc: "", // e.g. "https://cdn.example.org/hero/poster.jpg"
};
