// Homepage composes reusable sections instead of duplicating static HTML.
import { AboutTeaserSection } from "@/components/sections/about-teaser";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects";
import { HeroSection } from "@/components/sections/hero-section";
import { SkillsGridSection } from "@/components/sections/skills-grid";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <SkillsGridSection />
      <AboutTeaserSection />
      <CtaSection />
    </>
  );
}
