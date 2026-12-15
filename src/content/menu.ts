/**
 * SITE MENU (header + footer).
 *
 * Edit the labels or where each item goes here. `href` can be a section on the
 * landing page ("#timeline"), a page on this site ("/archive") or a full
 * external link ("https://..."). External links open in a new tab.
 */

export type MenuItem = {
  label: string;
  href: string;
  /** Landing-page section this item points to; used to highlight it while scrolling. */
  section?: string;
  /** Show as a highlighted button. */
  highlight?: boolean;
};

export const brand = {
  name: "Frontier Legends",
  tagline: "An Archive of Arunachal Pradesh",
  /** Logo file in /public. Replace the file (same name) to update the logo everywhere. */
  logo: "/logo-arunachal-pradesh.png",
};

/** Shared by the menu and the hero buttons. */
export const WATCH_URL = "https://hemantt124-hub.github.io/Mockup-Arunachal-pradesh/watch.html";
export const READ_HREF = "#sources-research";

export const menu: MenuItem[] = [
  { label: "Watch Frontier Legends", href: WATCH_URL },
  { label: "Timeline", href: "#timeline", section: "timeline" },
  { label: "Read Frontier Legends", href: READ_HREF, section: "sources-research" },
  { label: "People", href: "#people", section: "people" },
  { label: "Places", href: "#places", section: "places" },
  { label: "Explore", href: "#themes", section: "themes" },
  { label: "Travel to the Frontier", href: "https://arunachaltourism.com/", highlight: true },
];

export const isExternal = (href: string) => /^https?:\/\//.test(href);
