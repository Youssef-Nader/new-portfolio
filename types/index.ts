// Shared application types keep data and components aligned.

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  value: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export type SkillHighlight = {
  title: string;
  description: string;
};

export type ProjectStat = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  featured: boolean;
  year: string;
  duration: string;
  category: "All" | "React" | "UI/UX" | "Personal" | "SaaS";
  accent: string;
  stack: string[];
  metrics: ProjectStat[];
  keyFeatures: string[];
  challenges: string[];
  solutions: string[];
  screenshots: {
    title: string;
    caption: string;
  }[];
  liveDemo: string;
  github: string;
};
