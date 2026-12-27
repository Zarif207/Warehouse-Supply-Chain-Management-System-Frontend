import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading the dashboard">
      <div className="overflow-hidden rounded-md bg-canvas shadow-card">
        <Skeleton className="h-71 rounded-none" />
        <div className="flex flex-col gap-4 px-5 py-3.5 sm:flex-row">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-16 flex-1" />
          ))}
        </div>
      </div>
      <div className="grid gap-4 lg:min-h-97 lg:grid-cols-3">
        <div className="flex flex-col gap-3.5 rounded-md bg-canvas p-5 shadow-card lg:col-span-2">
          <Skeleton className="h-8 w-40" />
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-12" />
          ))}
        </div>
        <div className="flex flex-col gap-3.5 rounded-md bg-canvas p-5 shadow-card">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-24" />
        </div>
      </div>
    </div>
  );
}
