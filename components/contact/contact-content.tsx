// Contact content section contains the form and the supporting contact cards.
import { personalInfo, socialLinks } from "@/data/personal";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { ContactForm } from "./contact-form";
import styles from "./contact-content.module.css";

export function ContactContentSection() {
  return (
    <Container className={styles.layout}>
      <Reveal>
        <div className={styles.formShell}>
          <ContactForm />
        </div>
      </Reveal>

      <Reveal delay={0.08} className={styles.sidebar}>
        <div className={styles.infoCard}>
          <p className={styles.eyebrow}>Contact Information</p>
          <div className={styles.infoList}>
            <div>
              <p className={styles.label}>Email</p>
              <a href={`mailto:${personalInfo.email}`} className={styles.valueLink}>
                {personalInfo.email}
              </a>
            </div>
            <div>
              <p className={styles.label}>Phone</p>
              <a href={`tel:${personalInfo.phone}`} className={styles.valueLink}>
                {personalInfo.phone}
              </a>
            </div>
            <div>
              <p className={styles.label}>Location</p>
              <p className={styles.valueText}>{personalInfo.location}</p>
            </div>
          </div>
        </div>

        <div className={styles.infoCard}>
          <p className={styles.eyebrow}>Network</p>
          <div className={styles.networkList}>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={styles.networkLink}
                target={link.href.startsWith("http") ? "_blank" : undefined}
              >
                <div>
                  <p className={styles.networkTitle}>{link.label}</p>
                  <p className={styles.networkValue}>{link.value}</p>
                </div>
                <span className={styles.networkArrow}>&#8599;</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.highlightCard}>
          <p className={styles.highlightTitle}>Working Style</p>
          <p className={styles.highlightText}>
            Calm collaboration, premium execution, and strong frontend ownership.
          </p>
        </div>
      </Reveal>
    </Container>
  );
}
