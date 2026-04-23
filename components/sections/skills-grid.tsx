// Skills section translates the original HTML cards into structured reusable content.
import { skillHighlights } from "@/data/skills";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./skills-grid.module.css";

export function SkillsGridSection() {
  return (
    <section className={styles.section}>
      <Container className={styles.container}>
        <Reveal className={styles.intro}>
          <SectionHeading
            eyebrow="Technical Proficiency"
            title="Crafting experiences with modern standards."
            description="I work across the React ecosystem with a bias toward modularity, strong visual systems, and measurable performance."
          />
          <p className={styles.note}>
            Focusing on performance, accessibility, and recruiter-ready presentation.
          </p>
        </Reveal>

        <div className={styles.cardsGrid}>
          {skillHighlights.map((skill, index) => (
            <Reveal key={skill.title} delay={index * 0.05}>
              <div className={styles.card}>
                <p className={styles.title}>{skill.title}</p>
                <p className={styles.description}>{skill.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
