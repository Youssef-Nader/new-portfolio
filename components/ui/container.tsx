// Shared container keeps widths and horizontal spacing consistent across pages.
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-7xl px-6 md:px-8", className)} {...props} />;
}
