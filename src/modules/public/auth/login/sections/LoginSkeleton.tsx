import { Skeleton } from "@/components/ui/skeleton";

export function LoginSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-16 w-2/3" />
      <Skeleton className="h-field rounded-full" />
      <Skeleton className="h-field rounded-full" />
      <Skeleton className="h-14 rounded-full" />
    </div>
  );
}
