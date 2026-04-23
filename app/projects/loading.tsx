// Projects loading skeleton mirrors the card-heavy structure of the listing page.
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

export default function Loading() {
  return <PageSkeleton cards={6} />;
}
