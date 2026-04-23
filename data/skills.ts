// Skill content is grouped to keep sections clean and reusable.
import type { SkillGroup, SkillHighlight } from "@/types";

export const skillHighlights: SkillHighlight[] = [
  {
    title: "React Ecosystem",
    description: "Composable UI systems built with maintainability in mind.",
  },
  {
    title: "TypeScript",
    description: "Type-safe architecture for scalable frontend applications.",
  },
  {
    title: "Tailwind CSS",
    description: "Consistent design systems with fast UI iteration.",
  },
  {
    title: "Next.js",
    description: "App Router patterns, dynamic routes, and polished loading states.",
  },
  {
    title: "Performance",
    description: "Faster rendering, lean bundles, and smooth interactions.",
  },
  {
    title: "Accessibility",
    description: "Inclusive components and semantic, keyboard-friendly UI.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Core",
    description: "The fundamentals behind modern user interfaces.",
    items: ["HTML5 & Semantic Web", "Modern CSS3 & SCSS", "ES6+ JavaScript"],
  },
  {
    title: "Frameworks & Tools",
    description: "Production-ready tooling for scalable applications.",
    items: ["React & Next.js", "Tailwind CSS", "Redux / Context API"],
  },
  {
    title: "Development Lifecycle",
    description: "The systems that keep product delivery dependable.",
    items: [
      "Git & Collaborative Workflows",
      "Vite / Webpack / Bun",
      "Responsive Design Patterns",
    ],
  },
];
