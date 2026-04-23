// Root loading fallback keeps route transitions polished across the app.
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

export default function Loading() {
  return <PageSkeleton cards={3} />;
}
