// Projects grid renders all entries without client-side filtering.
import type { Project } from "@/types";

import styles from "./project-filter-bar.module.css";
import { ProjectCard } from "./project-card";

export function ProjectFilterBar({ projects }: { projects: Project[] }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.cardsGrid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} compact />
        ))}
      </div>
    </div>
  );
}
