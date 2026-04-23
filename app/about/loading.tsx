// About page loading state reuses the shared skeleton design language.
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

export default function Loading() {
  return <PageSkeleton cards={3} />;
}
