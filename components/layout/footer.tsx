// Shared footer keeps the global identity and contact links consistent.
import Link from "next/link";

import { personalInfo, socialLinks } from "@/data/personal";

import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <Container className="py-10">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-surface/70 px-6 py-8 text-center shadow-glass backdrop-blur-xl md:flex-row md:text-left">
          <div className="space-y-2">
            <p className="font-heading text-xl font-extrabold tracking-tight">{personalInfo.name}</p>
            <p className="max-w-md text-sm leading-7 text-foreground/60">
              Recruiter-ready frontend work built with precision, clarity, and polished user experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-foreground/70">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-accent"
                target={link.href.startsWith("http") ? "_blank" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
