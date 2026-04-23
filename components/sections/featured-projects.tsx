// Featured projects section reuses the same card component as the full listing page.
import { projects } from "@/data/projects";

import { Reveal } from "@/components/animations/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./featured-projects.module.css";

export function FeaturedProjectsSection() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section className={styles.section}>
      <Container className={styles.container}>
        <SectionHeading
          eyebrow="Portfolio Selection"
          title="Featured Projects"
          description="A curated set of interfaces built around clarity, motion restraint, and strong frontend architecture."
        />

        <div className={styles.projectsGrid}>
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} compact={index > 0} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className={styles.cta}>
          <ButtonLink href="/projects" variant="secondary">
            View All Projects
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
