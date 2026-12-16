import { Skeleton } from "@/components/ui/skeleton";

type TDetailSkeletonProps = {
  rows?: number;
};

const FACT_COUNT = 3;

// One record: name and status, key facts, then its lines. Place it inside a SectionCard.
export function DetailSkeleton(props: TDetailSkeletonProps) {
  const { rows = 4 } = props;

  return (
    <div aria-busy="true" className="flex flex-col gap-4">
      <span className="sr-only">Loading</span>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {Array.from({ length: FACT_COUNT }, (_, index) => (
          <Skeleton key={index} className="h-16" />
        ))}
      </div>
      <div className="divide-y divide-hairline-soft">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex justify-between gap-4 py-3">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
