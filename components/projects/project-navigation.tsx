// Previous and next project links keep the case studies fully connected.
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { Project } from "@/types";

import { Container } from "@/components/ui/container";

export function ProjectNavigation({
  previous,
  next,
}: {
  previous: Project | null;
  next: Project | null;
}) {
  return (
    <section className="py-16">
      <Container className="grid gap-6 md:grid-cols-2">
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="rounded-[2rem] border border-white/10 bg-surface/80 p-6 shadow-glass transition hover:border-accent/40"
          >
            <p className="inline-flex items-center gap-2 text-sm text-foreground/60">
              <ArrowLeft className="h-4 w-4" />
              Previous Project
            </p>
            <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight">{previous.title}</h3>
            <p className="mt-2 text-foreground/65">{previous.summary}</p>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="rounded-[2rem] border border-white/10 bg-surface/80 p-6 text-left shadow-glass transition hover:border-accent/40 md:ml-auto"
          >
            <p className="inline-flex items-center gap-2 text-sm text-foreground/60">
              Next Project
              <ArrowRight className="h-4 w-4" />
            </p>
            <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight">{next.title}</h3>
            <p className="mt-2 text-foreground/65">{next.summary}</p>
          </Link>
        ) : null}
      </Container>
    </section>
  );
}
