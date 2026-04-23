// Reusable button styles keep CTA interactions visually consistent.
import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-gradient-to-r from-accent to-accent-strong text-white shadow-glow hover:-translate-y-0.5",
  secondary:
    "border border-outline/60 bg-white/5 text-foreground hover:bg-white/10 hover:border-accent/60",
  ghost: "text-foreground/80 hover:text-foreground hover:bg-white/5",
};

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

type ButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

type ButtonLinkProps = ButtonProps &
  ComponentProps<typeof Link> & {
    href: string;
  };

export function ButtonLink({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition duration-300",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

type ButtonElementProps = ButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonElementProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition duration-300",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
