// Dynamic project page resolves slug-based case studies from shared data.
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { projects } from "@/data/projects";
import { getProjectNeighbors } from "@/lib/utils";

import { CtaSection } from "@/components/sections/cta-section";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectMetadataGrid } from "@/components/projects/project-metadata-grid";
import { ProjectNavigation } from "@/components/projects/project-navigation";
import { Container } from "@/components/ui/container";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Youssef Nader`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getProjectNeighbors(projects, project.slug);

  return (
    <div className="space-y-16 py-10 md:space-y-24">
      <ProjectHero project={project} />
      <ProjectMetadataGrid project={project} />

      <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-white/10 bg-surface/80 p-8 shadow-glass">
          <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Project Overview</p>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight">{project.title}</h2>
          <div className="mt-6 space-y-5 leading-8 text-foreground/70">
            <p>{project.description}</p>
            <p>{project.summary}</p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-surface/80 p-8 shadow-glass">
          <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Key Features</p>
          <ul className="mt-6 space-y-4">
            {project.keyFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3 leading-7 text-foreground/70">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Container className="grid gap-6 md:grid-cols-3">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[1.75rem] border border-white/10 bg-surface/80 p-6 shadow-glass"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-foreground/55">{metric.label}</p>
            <p className="mt-4 font-heading text-3xl font-bold tracking-tight">{metric.value}</p>
          </div>
        ))}
      </Container>

      <Container className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Screenshots</p>
          <h2 className="font-heading text-4xl font-bold tracking-tight">Visual system highlights</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {project.screenshots.map((shot, index) => (
            <article
              key={shot.title}
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-surface/80 shadow-glass"
            >
              <div className={`aspect-[4/3] bg-gradient-to-br ${project.accent} p-6`}>
                <div className="flex h-full items-end rounded-[1.5rem] border border-white/15 bg-black/15 p-4 text-white">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/70">
                      Screen 0{index + 1}
                    </p>
                    <p className="mt-2 font-heading text-2xl font-bold">{shot.title}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="leading-7 text-foreground/65">{shot.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <Container className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[2rem] border border-white/10 bg-surface/80 p-8 shadow-glass">
          <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Challenges</p>
          <ul className="mt-6 space-y-4">
            {project.challenges.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-7 text-foreground/70">
                <span className="mt-2 h-2 w-2 rounded-full bg-tertiary" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-surface/80 p-8 shadow-glass">
          <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Solutions</p>
          <ul className="mt-6 space-y-4">
            {project.solutions.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-7 text-foreground/70">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <ProjectNavigation previous={previous} next={next} />
      <CtaSection />
    </div>
  );
}
