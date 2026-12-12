import { href } from "@/lib/path";
import { primaryNav, themes } from "@/content/approved";
import { src, srcSet, standardThemeImages, themeImages } from "@/content/media";
import { Credit } from "./Credit";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

// Asymmetric bento layout for the four priority themes (desktop).
const bento = [
  "lg:col-span-7 lg:row-span-2 min-h-[420px] lg:min-h-[640px]",
  "lg:col-span-5 min-h-[300px]",
  "lg:col-span-5 min-h-[300px]",
  "lg:col-span-12 min-h-[300px] lg:min-h-[340px]",
];

export function ThemesSection() {
  return (
    <section id="themes" aria-labelledby="themes-title" className="grain relative bg-forest">
      <div className="relative mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02" label={primaryNav[1].label} />
            <h2 id="themes-title" className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.98] text-ivory">
              {themes.header}
            </h2>
          </div>
          <a href={href("/themes")} className="shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/60 underline decoration-gold/50 underline-offset-8 hover:text-ivory">
            All {primaryNav[1].label} →
          </a>
        </Reveal>

        {/* Priority themes */}
        <ul className="mt-16 grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto_auto]">
          {themes.priority.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={i * 90} className={`relative ${bento[i]}`}>
              <a href={href(`/themes/${t.slug}`)} className="group absolute inset-0 block overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src(themeImages[t.slug], 1400)}
                    srcSet={srcSet(themeImages[t.slug])}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover sepia-[.35] transition-[filter] duration-700 group-hover:sepia-0"
                  />
                </div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-charcoal/70 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-6 md:p-9">
                  <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    <span>Priority theme · {String(i + 1).padStart(2, "0")}</span>

                  </div>
                  <div>
                    <h3 className={`font-display font-medium leading-[1.02] text-ivory ${i === 0 ? "text-[clamp(2.2rem,4vw,3.8rem)]" : "text-[clamp(1.8rem,2.6vw,2.5rem)]"}`}>
                      {t.title}
                    </h3>
                    <p className="mt-3 max-w-xl font-display text-xl italic text-parchment/85 md:text-2xl">{t.text}</p>
                    <span className="mt-6 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition-colors group-hover:text-gold">
                      <span className="h-px w-8 bg-current transition-all duration-500 group-hover:w-14" />
                      Explore
                    </span>
                    <Credit image={themeImages[t.slug]} link={false} className="mt-5 text-ivory/40" />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        {/* Standard themes */}
        <ul className="mt-4 grid border-l border-t border-ivory/12 sm:grid-cols-2 lg:grid-cols-4">
          {themes.standard.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={(i % 4) * 70} className="border-b border-r border-ivory/12">
              <a href={href(`/themes/${t.slug}`)} className="group relative flex h-full min-h-[170px] flex-col justify-between overflow-hidden p-6 transition-colors hover:bg-ivory/[0.04]">
                {standardThemeImages[t.slug] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src(standardThemeImages[t.slug], 800)}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-35"
                  />
                )}
                <span className="relative font-mono text-[11px] text-ivory/40">{String(i + 5).padStart(2, "0")}</span>
                <span className="relative flex items-end justify-between gap-4">
                  <span className="font-display text-2xl leading-tight text-ivory">{t.title}</span>
                  <span aria-hidden className="text-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
