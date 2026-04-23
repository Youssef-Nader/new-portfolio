// Custom not-found page keeps broken project slugs on-brand.
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-2xl rounded-[2.5rem] border border-white/10 bg-surface/80 p-10 text-center shadow-glass">
        <p className="text-xs uppercase tracking-[0.28em] text-tertiary">404</p>
        <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
          This page could not be found.
        </h1>
        <p className="mt-5 leading-8 text-foreground/70">
          The route may have changed, or the selected project case study does not exist.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/projects">Back to Projects</ButtonLink>
        </div>
      </div>
    </Container>
  );
}
