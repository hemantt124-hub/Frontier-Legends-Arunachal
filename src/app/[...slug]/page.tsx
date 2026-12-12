import { href } from "@/lib/path";
import { notFound } from "next/navigation";
import { primaryNav, themes, timeline } from "@/content/approved";
import { placeholderPeople, placeholderPlaces } from "@/content/demo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Section routes from the brief. Their dedicated pages are the next build phase;
// until then they resolve to this clearly labelled placeholder instead of a 404.
const SECTION_ROUTES = ["timeline", "themes", "people", "places", "sources-research", "archive", "search"];

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...SECTION_ROUTES.map((r) => ({ slug: [r] })),
    ...timeline.eras.map((e) => ({ slug: ["timeline", e.slug] })),
    ...[...themes.priority, ...themes.standard].map((t) => ({ slug: ["themes", t.slug] })),
    ...placeholderPeople.map((p) => ({ slug: ["people", p.id] })),
    ...placeholderPlaces.map((p) => ({ slug: ["places", p.id] })),
  ];
}

export default async function SectionPlaceholder({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (!SECTION_ROUTES.includes(slug[0]) || slug.length > 2) notFound();
  const nav = primaryNav.find((n) => n.href === `/${slug[0]}`);
  return (
    <>
      <SiteHeader />
      <main id="main" className="grain relative flex min-h-[80vh] items-center bg-forest">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 py-40 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold">/{slug.join("/")}</p>
          {nav && <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.5rem)] text-ivory">{nav.label}</h1>}
          <p className="mt-6 max-w-xl border border-dashed border-gold/40 p-5 font-mono text-xs uppercase leading-relaxed tracking-[0.16em] text-ivory/60">
            Placeholder · this dedicated page is part of the next prototype phase
          </p>
          <a href={href("/")} className="mt-10 inline-block text-sm uppercase tracking-[0.16em] text-ivory/70 underline decoration-gold underline-offset-8 hover:text-ivory">
            ← Back to the landing page
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
