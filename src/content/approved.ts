/**
 * APPROVED CONTENT. DO NOT EDIT.
 *
 * Every string in this file is copied character for character from
 * docs/PROJECT_BRIEF.md (officially approved content). Do not rewrite,
 * paraphrase, shorten, expand, re-punctuate or re-capitalize anything here.
 * Run `npm run verify:content` after any change to confirm each string
 * still matches the brief exactly.
 */

export const hero = {
  headline: "Frontier Legends: An Archive of Arunachal Pradesh",
  subheadline: "Centuries of history few have ever seen. Searchable. Sourced. Alive.",
} as const;

export const primaryNav = [
  { label: "Timeline", href: "/timeline", anchor: "#timeline" },
  { label: "Themes", href: "/themes", anchor: "#themes" },
  { label: "People", href: "/people", anchor: "#people" },
  { label: "Places", href: "/places", anchor: "#places" },
  { label: "Sources & Research", href: "/sources-research", anchor: "#sources-research" },
] as const;

export const timeline = {
  header: "Several Centuries, One Frontier",
  subheader:
    "From the 18th-century Tai migration to the birth of a modern state - scroll through history as it happened.",
  eras: [
    { slug: "18th-century", period: "18th Century", title: "The Kingdoms of Arunachal" },
    { slug: "19th-century", period: "19th Century", title: "Tea, Trade and the First Rebellion" },
    { slug: "1942-1945", period: "1942–1945", title: "The War That Arrived Uninvited" },
    { slug: "1947", period: "1947", title: "The Frontier's Freedom Fighters" },
    { slug: "1947-1962", period: "1947–1962", title: "Independence and the Frontier" },
    { slug: "1962-1987", period: "1962–1987", title: "NEFA, War and Statehood" },
    { slug: "present-day", period: "Present Day", title: "The Living Frontier" },
  ],
} as const;

export const themes = {
  header: "Search by What Matters to You",
  priority: [
    {
      slug: "world-war-ii-on-the-frontier",
      title: "World War II on the Frontier",
      text: "The Road, the Battalions, the Cemetery, the Sky.",
    },
    {
      slug: "singpho-rebellion-frontier-resistance",
      title: "The Singpho Rebellion & Frontier Resistance",
      text: "Before 1857, They Were Already Fighting Back.",
    },
    {
      slug: "arunachals-freedom-fighters",
      title: "Arunachal's Freedom Fighters",
      text: "The Sixty Names India Forgot to Teach.",
    },
    {
      slug: "the-discovery-of-tea",
      title: "The Discovery of Tea",
      text: "How a Singpho Chief Changed What the World Drinks.",
    },
  ],
  standard: [
    { slug: "migration-kingdoms", title: "Migration & Kingdoms" },
    { slug: "faith-monastic-heritage", title: "Faith & Monastic Heritage" },
    { slug: "trade-routes-lohit-corridor", title: "Trade Routes & the Lohit Corridor" },
    { slug: "colonial-administration-inner-line", title: "Colonial Administration & the Inner Line" },
    { slug: "1962-war-nefa", title: "The 1962 War & NEFA" },
    { slug: "tribal-cultures-living-traditions", title: "Tribal Cultures & Living Traditions" },
    { slug: "frontier-folklore-mythology", title: "Frontier Folklore & Mythology" },
    { slug: "formation-modern-state", title: "Formation of the Modern State" },
  ],
} as const;

export const people = {
  header: "The Frontier's People",
  subheader: "Kings, rebels, soldiers, chiefs and everyday witnesses to history.",
  categories: [
    "Rulers & Chiefs",
    "Freedom Fighters",
    "Wartime Figures",
    "Community Elders & Oral Historians",
  ],
} as const;

export const places = {
  header: "Every Place Has a Story Buried In It",
  subheader:
    "From a pagoda in Namsai to a cemetery in Jairampur - explore the frontier, location by location.",
} as const;

export const sourcesResearch = {
  header: "For the Record",
  subheader:
    "Every claim, sourced. Every story, traceable. Built for researchers, open to everyone.",
  contains: [
    "bibliography",
    "archival image credits",
    "oral history consent/attribution notes",
    "methodology note",
    "contact for research institutions/academic access requests",
  ],
} as const;

/** Approved section names for the deep-dive page template. */
export const deepDiveSections = ["The Story", "The Evidence", "In Their Own Words", "Related"] as const;

export type PeopleCategory = (typeof people.categories)[number];
