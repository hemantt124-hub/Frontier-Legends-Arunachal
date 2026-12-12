import { hero } from "@/content/approved";
import { Hero } from "@/components/Hero";
import { PeopleSection } from "@/components/PeopleSection";
import { PlacesSection } from "@/components/PlacesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SourcesSection } from "@/components/SourcesSection";
import { ThemesSection } from "@/components/ThemesSection";
import { TimelineSection } from "@/components/TimelineSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: hero.headline,
  description: hero.subheadline,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <TimelineSection />
        <ThemesSection />
        <PeopleSection />
        <PlacesSection />
        <SourcesSection />
      </main>
      <SiteFooter />
    </>
  );
}
