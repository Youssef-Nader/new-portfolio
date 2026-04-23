// About teaser connects the homepage to the deeper personal story page.
import { personalInfo } from "@/data/personal";

import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import styles from "./about-teaser.module.css";

export function AboutTeaserSection() {
  return (
    <section className={styles.section}>
      <Container>
        <Reveal>
          <div className={styles.card}>
            <div className={styles.background} />
            <div className={styles.content}>
              <p className={styles.eyebrow}>Beyond the code</p>
              <h2 className={styles.title}>
                Frontend systems with an editorial eye for detail.
              </h2>
              <p className={styles.text}>{personalInfo.longBio}</p>
              <ButtonLink href="/about" variant="secondary">
                Read the full story
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
