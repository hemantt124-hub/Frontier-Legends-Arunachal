/**
 * STOCK PHOTOGRAPHY (ILLUSTRATIVE, NOT ARCHIVAL).
 *
 * Free photographs from Unsplash (Unsplash License: free to use, no permission
 * or on-page attribution needed). Credits are kept here for the record. Every image here was published as taken in
 * Arunachal Pradesh. They set the mood of the prototype only: they are NOT
 * archival records and must never be captioned as historical evidence.
 * Replace with approved archival / commissioned imagery when supplied.
 *
 * Images are hotlinked from the Unsplash CDN (no large media in this repo).
 */

export type StockImage = {
  id: string; // Unsplash CDN photo id
  page: string; // Unsplash photo page (for attribution)
  photographer: string;
  location: string; // as published on Unsplash
};

const img = (id: string, page: string, photographer: string, location: string): StockImage => ({
  id,
  page,
  photographer,
  location,
});

export const stock = {
  sunlitPeaks: img("photo-1668437824006-1be44600774b", "hmK1AMi_tF8", "Mayur More", "Arunachal Pradesh"),
  selaPass: img("photo-1626761627604-f27d98885f4b", "_VmyPQFsj5s", "Mayur More", "Sela Pass, Arunachal Pradesh"),
  roingRiver: img("photo-1672399444836-3f2d667ded8e", "sClWpbT5fiU", "Shantanu Goyal", "Roing, Arunachal Pradesh"),
  roingRiver2: img("photo-1672399447224-b63b8f67b44d", "OokNqfOHg9A", "Shantanu Goyal", "Roing, Arunachal Pradesh"),
  goldenPagoda: img("photo-1672399452696-121553f9ece0", "53UQvmjIv3Q", "Shantanu Goyal", "Golden Pagoda, Namsai, Arunachal Pradesh"),
  sangtiValley: img("photo-1589808015717-a626de258af0", "gAMDoqWIifs", "Unexplored Northeast", "Sangti Valley, Arunachal Pradesh"),
  hillMonastery: img("photo-1648963798678-a921079b98b9", "6oq3G5GarL8", "Arindam Saha", "Arunachal Pradesh"),
  tawangBuddha: img("photo-1628070018796-a9f4e2dd482a", "odpi6Y7rGP4", "Mayur More", "Tawang, Arunachal Pradesh"),
  mechukaBridge: img("photo-1793108086131-36711c8b4882", "_5XuZMxudiw", "Debarghya Meikap", "Mechuka, Arunachal Pradesh"),
  cloudTown: img("photo-1638192431428-1d5d3c68d742", "8pg0LoPoGEo", "Sohan Rayguru", "Arunachal Pradesh"),
  lamangPass: img("photo-1793108086782-15030d886431", "n8lTyfgSA6E", "Debarghya Meikap", "Lamang Pass, Mechuka, Arunachal Pradesh"),
  namsaiTea: img("photo-1793108087273-3351b9486c60", "ukfdtbM_5Cg", "Debarghya Meikap", "Tea garden, Namsai, Arunachal Pradesh"),
} as const;

export function src(image: StockImage, width = 1600, quality = 70): string {
  return `https://images.unsplash.com/${image.id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function srcSet(image: StockImage): string {
  return [640, 1080, 1600, 2200].map((w) => `${src(image, w)} ${w}w`).join(", ");
}

export function creditUrl(image: StockImage): string {
  return `https://unsplash.com/photos/${image.page}?utm_source=frontier_legends&utm_medium=referral`;
}

/** Mood imagery per timeline era (keyed by era slug). Illustrative only. */
export const eraImages: Record<string, StockImage> = {
  "18th-century": stock.goldenPagoda,
  "19th-century": stock.namsaiTea,
  "1942-1945": stock.lamangPass,
  "1947": stock.sangtiValley,
  "1947-1962": stock.mechukaBridge,
  "1962-1987": stock.selaPass,
  "present-day": stock.cloudTown,
};

/** Mood imagery per priority theme (keyed by theme slug). Illustrative only. */
export const themeImages: Record<string, StockImage> = {
  "world-war-ii-on-the-frontier": stock.lamangPass,
  "singpho-rebellion-frontier-resistance": stock.roingRiver2,
  "arunachals-freedom-fighters": stock.sangtiValley,
  "the-discovery-of-tea": stock.namsaiTea,
};

/** Hover-reveal imagery for some standard themes. Illustrative only. */
export const standardThemeImages: Record<string, StockImage> = {
  "migration-kingdoms": stock.goldenPagoda,
  "faith-monastic-heritage": stock.tawangBuddha,
  "formation-modern-state": stock.cloudTown,
};

export const heroImage = stock.sunlitPeaks;

/** Photos for place dossiers on the map (only where the photo was taken in that place). */
export const placeImages: Record<string, StockImage> = {
  tawang: stock.tawangBuddha,
  roing: stock.roingRiver,
  namsai: stock.goldenPagoda,
};
