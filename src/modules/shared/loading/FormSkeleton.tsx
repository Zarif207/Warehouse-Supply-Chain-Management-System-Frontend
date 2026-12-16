import { Skeleton } from "@/components/ui/skeleton";

type TFormSkeletonProps = {
  fields?: number;
};

// Labelled inputs in two columns, then the two form buttons. Place it inside a SectionCard.
export function FormSkeleton(props: TFormSkeletonProps) {
  const { fields = 6 } = props;

  return (
    <div aria-busy="true" className="flex flex-col gap-6">
      <span className="sr-only">Loading</span>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: fields }, (_, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-11 w-full" />
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-3">
        <Skeleton className="h-11 w-24" />
        <Skeleton className="h-11 w-32" />
      </div>
    </div>
  );
}
