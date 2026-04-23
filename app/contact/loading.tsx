// Contact page loading skeleton keeps perceived performance aligned with the design system.
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

export default function Loading() {
  return <PageSkeleton cards={2} />;
}
