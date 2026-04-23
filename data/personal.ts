// Personal data is extracted from the static HTML into reusable content objects.
import type { SocialLink } from "@/types";

export const personalInfo = {
  name: "Youssef Nader",
  title: "Frontend Developer",
  availability: "Available for freelance and full-time opportunities",
  location: "Remote / Global Delivery",
  email: "youssef.nader.dev@gmail.com",
  phone: "+20 128 419 6564",
  bio: "Frontend developer focused on premium interfaces, resilient component systems, and performance-first experiences.",
  intro:
    "Building responsive, user-friendly, and high-performance web experiences with architectural precision.",
  longBio:
    "I turn product ideas into polished interfaces with a strong focus on accessibility, speed, and visual detail. My work combines frontend engineering discipline with an editorial eye for layout, motion, and consistency.",
  education: {
    school: "Arab Open University - Egypt",
    faculty: "Faculty of Computer Studies - Computer Science",
    graduation: "Class of 2025",
    gpa: "3.36 GPA",
  },
  resumeHref: "/Youssef-Nader-CV.pdf",
};

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/youssef-nader-845503282",
    href: "https://linkedin.com/in/youssef-nader-845503282/",
  },
  {
    label: "GitHub",
    value: "github.com/youssef-nader",
    href: "https://github.com/Youssef-Nader",
  },
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
];
