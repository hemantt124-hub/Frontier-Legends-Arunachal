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
};

export const menu: MenuItem[] = [
  { label: "Watch the series", href: "https://hemantt124-hub.github.io/Mockup-Arunachal-pradesh/watch.html" },
  { label: "Timeline", href: "#timeline", section: "timeline" },
  { label: "Read more", href: "#sources-research", section: "sources-research" },
  { label: "People", href: "#people", section: "people" },
  { label: "Places", href: "#places", section: "places" },
  { label: "Explore", href: "#themes", section: "themes" },
  { label: "ILP", href: "https://www.eilp.arunachal.gov.in/preTuristEIlpKYC", highlight: true },
];

export const isExternal = (href: string) => /^https?:\/\//.test(href);
