import { Skeleton } from "@/components/ui/skeleton";
import { SectionCard } from "@/modules/shared/layout/SectionCard";
import { CardGridSkeleton } from "./CardGridSkeleton";
import { TableSkeleton } from "./TableSkeleton";

// The common list page: header, number cards, table. Used by the workspace and platform loading.tsx.
export function PageSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-11 w-36" />
      </div>
      <CardGridSkeleton />
      <SectionCard flush>
        <TableSkeleton />
      </SectionCard>
    </div>
  );
}
