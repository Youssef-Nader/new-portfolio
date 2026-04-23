// Projects index renders a dynamic listing with client-side filtering.
import { projects } from "@/data/projects";

import { CtaSection } from "@/components/sections/cta-section";
import { ProjectFilterBar } from "@/components/projects/project-filter-bar";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./page.module.css";

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <Container className={styles.hero}>
        <SectionHeading
          eyebrow="Crafted With Precision"
          title="A portfolio of projects built for speed, clarity, and polish."
          description="Browse frontend work spanning SaaS products, healthcare interfaces, and personal experiments with a premium design direction."
        />
      </Container>

      <Container>
        <ProjectFilterBar projects={projects} />
      </Container>

      <CtaSection />
    </div>
  );
}
