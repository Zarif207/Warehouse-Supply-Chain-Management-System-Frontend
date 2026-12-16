import { Skeleton } from "@/components/ui/skeleton";

type TTableSkeletonProps = {
  rows?: number;
  columns?: number;
};

// Header row plus body rows. Draws no card: place it where the table goes, inside a flush SectionCard.
export function TableSkeleton(props: TTableSkeletonProps) {
  const { rows = 6, columns = 5 } = props;

  return (
    <div aria-busy="true">
      <span className="sr-only">Loading</span>
      <div className="flex gap-4 border-b border-hairline bg-surface-soft px-4 py-3">
        {Array.from({ length: columns }, (_, column) => (
          <div key={column} className="flex-1">
            <Skeleton className="h-4 w-2/3 bg-hairline-soft" />
          </div>
        ))}
      </div>
      <div className="divide-y divide-hairline-soft">
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className="flex gap-4 px-4 py-4">
            {Array.from({ length: columns }, (_, column) => (
              <div key={column} className="flex-1">
                <Skeleton className={column === 0 ? "h-4 w-full" : "h-4 w-3/4"} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
