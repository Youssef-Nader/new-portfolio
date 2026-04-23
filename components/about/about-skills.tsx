// About skills section renders grouped capabilities from shared data.
import { skillGroups } from "@/data/skills";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./about-skills.module.css";

export function AboutSkillsSection() {
  return (
    <Container className={styles.section}>
      <SectionHeading
        eyebrow="Technical Arsenal"
        title="The tools and systems I use to bring ideas to life."
        description="Grouped capabilities inspired by the original HTML portfolio, now driven by clean data structures."
      />

      <div className={styles.cardsGrid}>
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.06}>
            <div className={styles.card}>
              <p className={styles.title}>{group.title}</p>
              <p className={styles.description}>{group.description}</p>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item} className={styles.item}>
                    <span className={styles.dot} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
