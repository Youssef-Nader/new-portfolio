// Metadata cards summarize role, stack, and performance signals for the case study.
import type { Project } from "@/types";

import { Container } from "@/components/ui/container";

export function ProjectMetadataGrid({ project }: { project: Project }) {
  return (
    <Container className="grid gap-6 md:grid-cols-3">
      <div className="rounded-[1.75rem] border border-white/10 bg-surface/80 p-6 shadow-glass">
        <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Role</p>
        <p className="mt-4 font-heading text-2xl font-bold tracking-tight">{project.role}</p>
      </div>

      <div className="rounded-[1.75rem] border border-white/10 bg-surface/80 p-6 shadow-glass md:col-span-2">
        <p className="text-xs uppercase tracking-[0.24em] text-tertiary">Tech Stack</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground/75"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Container>
  );
}
