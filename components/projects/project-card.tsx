// Project cards are used in both the homepage and the projects listing.
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import styles from "./project-card.module.css";

type ProjectCardProps = {
  project: Project;
  compact?: boolean;
};

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  return (
    <article className={`group ${styles.card}`}>
      {/* Visual placeholder replaces static HTML images with a scalable reusable visual block. */}
      <div
        className={cn(
          styles.media,
          compact ? styles.mediaCompact : styles.mediaRegular,
          `bg-gradient-to-br ${project.accent}`,
        )}
      >
        <div className={styles.mediaOverlay} />
        <div className={styles.mediaMeta}>
          <span>{project.year}</span>
        </div>
        <div className={styles.mediaArtwork} aria-hidden="true">
          <div className={styles.artFrame}>
            <div className={styles.artTopRow}>
              <span className={styles.artPill} />
              <span className={styles.artPillShort} />
            </div>
            <div className={styles.artGrid}>
              <div className={styles.artCardLarge} />
              <div className={styles.artColumn}>
                <div className={styles.artCardSmall} />
                <div className={styles.artCardSmallMuted} />
              </div>
            </div>
          </div>
          <div className={styles.artGlow} />
        </div>
        <div className={styles.mediaPanel}>
          <p className={styles.mediaCaption}>Featured experience</p>
          <p className={styles.mediaTitle}>{project.title}</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.stack}>
          {project.stack.slice(0, compact ? 3 : 4).map((item) => (
            <span key={item} className={styles.stackItem}>
              {item}
            </span>
          ))}
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.summary}>{project.summary}</p>
        </div>

        <div className={styles.actions}>
          <Link href={`/projects/${project.slug}`} className={styles.primaryLink}>
            View Details
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href={project.liveDemo}
            target="_blank"
            rel="noreferrer"
            className={styles.secondaryLink}
          >
            Live Demo
          </Link>
        </div>
      </div>
    </article>
  );
}
