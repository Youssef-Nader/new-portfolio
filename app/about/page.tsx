// About page now composes focused sections instead of carrying large JSX blocks.
import { AboutHeroSection } from "@/components/about/about-hero";
import { AboutSkillsSection } from "@/components/about/about-skills";
import { AboutStorySection } from "@/components/about/about-story";
import { CtaSection } from "@/components/sections/cta-section";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <AboutHeroSection />
      <AboutStorySection />
      <AboutSkillsSection />
      <CtaSection />
    </div>
  );
}
