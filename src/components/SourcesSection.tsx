import { href } from "@/lib/path";
import { primaryNav, sourcesResearch } from "@/content/approved";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const anchors = ["bibliography", "image-credits", "oral-history-consent", "methodology", "academic-access"];

export function SourcesSection() {
  return (
    <section id="sources-research" aria-labelledby="sources-title" className="paper relative text-charcoal">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="05" label={primaryNav[4].label} tone="light" />
            <h2 id="sources-title" className="mt-6 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[0.98] text-charcoal">
              {sourcesResearch.header}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/80">{sourcesResearch.subheader}</p>
            <a
              href={href("/sources-research")}
              className="mt-10 inline-flex items-center gap-4 bg-forest px-6 py-3.5 text-sm uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-brown"
            >
              {primaryNav[4].label} <span aria-hidden>→</span>
            </a>
          </Reveal>

          <ol className="border-t border-charcoal/20 lg:col-span-7">
            {sourcesResearch.contains.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 60} className="border-b border-charcoal/20">
                <a
                  href={href(`/sources-research#${anchors[i]}`)}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 transition-colors hover:bg-charcoal/[0.04] md:py-7"
                >
                  <span className="font-mono text-xs text-brown">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight">{item}</span>
                  <span aria-hidden className="pr-2 text-brown transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
