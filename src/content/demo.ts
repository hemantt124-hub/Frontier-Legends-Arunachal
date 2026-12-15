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

export type PlaceholderPlace = {
  id: string;
  label: string;
  /** Pointer position on public/map-arunachal-pradesh.png, in percent (left, top). */
  x: number;
  y: number;
};

/**
 * Map pointers. Positions follow the place labels printed on the supplied map
 * image. Dossier content (history, photos, archival material, oral history
 * clips) is added from verified sources later.
 */
/** Place photos supplied for the dossiers (files in public/places). */
export const placePhotos: Record<string, string> = {
  bomdila: "/places/bomdila.jpg",
  ziro: "/places/ziro.jpg",
  along: "/places/along.jpg",
  pasighat: "/places/pasighat.jpg",
  roing: "/places/roing.jpg",
  tezu: "/places/tezu.jpg",
  namsai: "/places/namsai.jpg",
  changlang: "/places/changlang.jpg",
};

export const placeholderPlaces: PlaceholderPlace[] = [
  { id: "tawang", label: "Tawang", x: 2.2, y: 64.7 },
  { id: "bomdila", label: "Bomdila", x: 11.6, y: 72.3 },
  { id: "ziro", label: "Ziro", x: 33.8, y: 67.5 },
  { id: "along", label: "Along", x: 47.8, y: 43.4 },
  { id: "pasighat", label: "Pasighat", x: 63.8, y: 48.2 },
  { id: "roing", label: "Roing", x: 71.6, y: 40.1 },
  { id: "tezu", label: "Tezu", x: 80.8, y: 52.1 },
  { id: "namsai", label: "Namsai", x: 72.7, y: 61.3 },
  { id: "changlang", label: "Changlang", x: 76.4, y: 71.7 },
];

/**
 * Hero media. Leave `videoSrc` empty until approved footage is supplied
 * (served from external object storage / CDN, never from this repository).
 * `posterSrc` is the static fallback image for slower connections.
 */
export const heroMedia = {
  videoSrc: "", // e.g. "https://cdn.example.org/hero/master.m3u8" or an .mp4 rendition
  posterSrc: "", // e.g. "https://cdn.example.org/hero/poster.jpg"
};
