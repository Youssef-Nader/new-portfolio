// Contact page now composes dedicated sections instead of large inline markup blocks.
import { ContactContentSection } from "@/components/contact/contact-content";
import { ContactHeroSection } from "@/components/contact/contact-hero";
import styles from "./page.module.css";

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <ContactHeroSection />
      <ContactContentSection />
    </div>
  );
}
