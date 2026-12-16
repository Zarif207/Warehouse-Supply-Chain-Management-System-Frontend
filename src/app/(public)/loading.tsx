import { Skeleton } from "@/components/ui/skeleton";
import { CardGridSkeleton } from "@/modules/shared/loading/CardGridSkeleton";

// Public pages open with a centered headline, a short text and a button.
export default function PublicLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 py-14 sm:px-6">
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="h-12 w-full max-w-xl" />
        <Skeleton className="h-5 w-full max-w-md" />
        <Skeleton className="mt-4 h-12 w-40" />
      </div>
      <CardGridSkeleton />
    </div>
  );
}
