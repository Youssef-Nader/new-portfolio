// Reusable CTA section appears across pages to keep the conversion path clear.
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import styles from "./cta-section.module.css";

export function CtaSection() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.card}>
          <div className={styles.background} />
          <div className={styles.content}>
            <p className={styles.eyebrow}>Let&apos;s work together</p>
            <h2 className={styles.title}>Looking for a frontend specialist?</h2>
            <p className={styles.text}>
              I design and build high-quality interfaces that feel thoughtful from the first impression to the final interaction.
            </p>
            <div className={styles.action}>
              <ButtonLink href="/contact" size="lg">
                Start a Conversation
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
