// Detail page loading state uses a larger hero-like skeleton.
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

export default function Loading() {
  return <PageSkeleton detail cards={3} />;
}
