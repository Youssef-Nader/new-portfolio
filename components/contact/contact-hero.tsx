// Contact hero section introduces the communication page.
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./contact-hero.module.css";

export function ContactHeroSection() {
  return (
    <Container className={styles.container}>
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let&apos;s build something extraordinary together."
        description="Whether you already have a clear scope or just want to explore possibilities, I&apos;m open to discussing new product work and collaborations."
      />
    </Container>
  );
}
