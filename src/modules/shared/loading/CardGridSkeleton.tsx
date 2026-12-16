import { Skeleton } from "@/components/ui/skeleton";

type TCardGridSkeletonProps = {
  cards?: number;
};

// A row of number cards: small label, large value.
export function CardGridSkeleton(props: TCardGridSkeletonProps) {
  const { cards = 4 } = props;

  return (
    <div aria-busy="true" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <span className="sr-only">Loading</span>
      {Array.from({ length: cards }, (_, index) => (
        <div key={index} className="rounded-md border border-hairline bg-canvas px-4 py-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-2 h-7 w-32" />
        </div>
      ))}
    </div>
  );
}
