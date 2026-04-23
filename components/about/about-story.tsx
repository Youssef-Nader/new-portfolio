// About story section holds the narrative and supporting work principles.
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import styles from "./about-story.module.css";

export function AboutStorySection() {
  return (
    <Container className={styles.layout}>
      <Reveal className={styles.storyCard}>
        <h2 className={styles.storyTitle}>My Story & Philosophy</h2>
        <div className={styles.storyBody}>
          <p>
            My journey into software development started with a fascination for the intersection of logic and visual expression. I enjoy building products where the engineering is robust and the interface feels effortless.
          </p>
          <p>
            I specialize in modular systems, clean component architecture, and frontend performance optimization. The goal is always the same: clarity for users and confidence for teams.
          </p>
          <p>
            Whether I am refining Tailwind structure, planning reusable design tokens, or improving interaction flow, I treat every decision as part of a larger product experience.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className={styles.sideStack}>
        <div className={styles.sideCard}>
          <p className={styles.eyebrow}>Work Style</p>
          <p className={styles.sideText}>
            I design systems, not just screens. Reusable components, accessible interactions, and maintainable code are non-negotiable in my workflow.
          </p>
        </div>
        <div className={styles.sideCard}>
          <p className={styles.eyebrow}>Optimization</p>
          <p className={styles.sideText}>
            Performance is a feature. I care about efficient rendering, careful motion, and fast, trustworthy interfaces that respect the user&apos;s time.
          </p>
        </div>
      </Reveal>
    </Container>
  );
}
