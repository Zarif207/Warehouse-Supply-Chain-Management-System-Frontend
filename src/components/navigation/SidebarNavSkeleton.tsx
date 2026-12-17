import { Skeleton } from "@/components/ui/skeleton";

type TSidebarNavSkeletonProps = {
  rows?: number;
};

export function SidebarNavSkeleton(props: TSidebarNavSkeletonProps) {
  const { rows = 10 } = props;

  return (
    <div className="flex flex-col gap-3 px-3" aria-hidden="true">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-9 w-full" />
      ))}
    </div>
  );
}
