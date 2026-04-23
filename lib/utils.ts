// Utility helpers centralize small reusable formatting logic.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getProjectNeighbors<T extends { slug: string }>(
  items: T[],
  slug: string,
) {
  const index = items.findIndex((item) => item.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: items[index - 1] ?? null,
    next: items[index + 1] ?? null,
  };
}
