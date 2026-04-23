// Page skeletons match the portfolio surface system instead of using generic blocks.
import { Container } from "@/components/ui/container";

function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      className={`animate-shimmer rounded-3xl bg-[linear-gradient(110deg,rgba(255,255,255,0.06),rgba(255,255,255,0.12),rgba(255,255,255,0.06))] bg-[length:200%_100%] ${className}`}
    />
  );
}

export function PageSkeleton({
  detail = false,
  cards = 3,
}: {
  detail?: boolean;
  cards?: number;
}) {
  return (
    <div className="space-y-10 py-10">
      <Container className="space-y-6">
        <SkeletonBlock className="h-6 w-32" />
        <SkeletonBlock className="h-20 max-w-3xl" />
        <SkeletonBlock className="h-8 max-w-2xl" />
      </Container>

      <Container>
        <SkeletonBlock className={detail ? "h-[340px] rounded-[2.5rem]" : "h-[280px] rounded-[2.5rem]"} />
      </Container>

      <Container className={`grid gap-6 ${detail ? "md:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-3"}`}>
        {Array.from({ length: cards }).map((_, index) => (
          <SkeletonBlock key={index} className="h-72 rounded-[2rem]" />
        ))}
      </Container>
    </div>
  );
}
