// Project hero introduces the selected case study with strong visual hierarchy.
import Link from "next/link";

import type { Project } from "@/types";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <Container>
        <div className={`relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br ${project.accent} p-8 md:p-12`}>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
          <div className="relative z-10 max-w-5xl space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-[rgb(50_84_102)] dark:text-white/75">
              Featured Project
            </p>
            <h1 className="font-heading text-5xl font-extrabold tracking-tight text-[rgb(50_84_102)] dark:text-white md:whitespace-nowrap md:text-7xl">
              {project.title}
            </h1>
            <p className="text-lg leading-8 text-[rgb(50_84_102)] dark:text-white/80 md:text-xl">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href={project.liveDemo} target="_blank" rel="noreferrer" size="lg">
                Live Demo
              </ButtonLink>
              <ButtonLink
                href={project.github}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                size="lg"
                className="border-[rgb(50_84_102)] bg-white/10 text-[rgb(50_84_102)] hover:border-[rgb(50_84_102)] hover:bg-white/20 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
              >
                GitHub
              </ButtonLink>
              <Link
                href="/projects"
                className="inline-flex items-center rounded-full px-5 py-4 text-sm font-semibold text-[rgb(50_84_102)] transition hover:text-[rgb(50_84_102)] dark:text-white/80 dark:hover:text-white"
              >
                Back to projects
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
