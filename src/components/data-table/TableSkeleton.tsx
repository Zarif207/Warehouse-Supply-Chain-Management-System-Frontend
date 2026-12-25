import { Skeleton } from "@/components/ui/skeleton";

// One block per row, in the shape of the real rows.
export function TableSkeleton(props: { rows?: number }) {
  const { rows = 8 } = props;
  return (
    <ul aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, index) => (
        <li
          key={index}
          className="flex h-16 items-center gap-6 border-b border-hairline-soft px-4 last:border-b-0 sm:px-6"
        >
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-40 max-w-full" />
          <Skeleton className="ml-auto h-6 w-24 rounded-full" />
          <Skeleton className="hidden h-4 w-20 sm:block" />
        </li>
      ))}
    </ul>
  );
}
