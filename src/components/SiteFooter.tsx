import { href } from "@/lib/path";
import { brand, isExternal, menu } from "@/content/menu";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-ivory">
      {/* Contextual links to the archive + search routes (outside the approved primary navigation) */}
      <div className="border-b border-ivory/10">
        <div className="mx-auto grid max-w-[1440px] gap-px px-5 md:grid-cols-2 md:px-10">
          <a href={href("/archive")} className="group flex items-center justify-between py-8 md:pr-10">
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-gold">/archive</span>
              <span className="mt-2 block font-display text-3xl">Video archive</span>
            </span>
            <span aria-hidden className="text-2xl text-gold transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a href={href("/search")} className="group flex items-center justify-between border-t border-ivory/10 py-8 md:border-l md:border-t-0 md:pl-10">
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-gold">/search</span>
              <span className="mt-2 block font-display text-3xl">Advanced search</span>
            </span>
            <span aria-hidden className="text-2xl text-gold transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 py-14 md:flex-row md:items-start md:justify-between md:px-10">
        <div className="flex items-center gap-5 text-gold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={href(brand.logo)} alt="Arunachal Pradesh" width={162} height={87} className="h-16 w-auto shrink-0" />
          <p className="max-w-xs font-display text-xl leading-snug text-ivory">
            {brand.name}
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.28em] text-gold/80">{brand.tagline}</span>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-ivory/70">
            {menu.map((n) => (
              <li key={n.label}>
                <a
                  href={isExternal(n.href) ? n.href : href(n.href)}
                  {...(isExternal(n.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="hover:text-gold"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-ivory/10">
        <p className="mx-auto max-w-[1440px] px-5 py-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-ivory/40 md:px-10">
          Prototype for presentation · Demonstration data and placeholder assets are marked as such · Arunachal Tourism
        </p>
      </div>
    </footer>
  );
}
