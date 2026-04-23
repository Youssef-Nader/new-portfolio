// About hero section contains the page intro and education summary card.
import { personalInfo } from "@/data/personal";

import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./about-hero.module.css";

export function AboutHeroSection() {
  return (
    <Container className={styles.layout}>
      <Reveal className={styles.content}>
        <SectionHeading
          eyebrow="The Digital Architect"
          title="Passionate about crafting pixel-perfect interfaces."
          description="Motivated frontend developer and computer science graduate dedicated to building clean, high-performance, and accessible web experiences."
        />
      </Reveal>

      <Reveal delay={0.08}>
        <div className={styles.card}>
          <p className={styles.eyebrow}>Education</p>
          <h3 className={styles.title}>{personalInfo.education.school}</h3>
          <p className={styles.text}>{personalInfo.education.faculty}</p>
          <div className={styles.badgeRow}>
            <span className={styles.accentBadge}>{personalInfo.education.graduation}</span>
            <span className={styles.mutedBadge}>{personalInfo.education.gpa}</span>
          </div>
          <div className={styles.buttonWrap}>
            <ButtonLink
              href={personalInfo.resumeHref}
              download="Youssef-Nader-CV.pdf"
              variant="secondary"
            >
              Download CV
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
