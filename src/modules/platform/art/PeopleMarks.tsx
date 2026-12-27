import { cn } from "@/lib/cn";

type TPeopleMarksProps = { used: number; total: number; className?: string };

// One small person per place in the plan; the filled ones are taken. The count is printed beside it.
export function PeopleMarks(props: TPeopleMarksProps) {
  const { used, total, className } = props;

  return (
    <div className={cn("flex flex-wrap gap-0.75", className)} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 16 16"
          className={cn("size-3.5", index < used ? "fill-primary" : "fill-hairline")}
        >
          <circle cx="8" cy="4.5" r="3" />
          <path d="M2 15c0-4 2.7-6 6-6s6 2 6 6z" />
        </svg>
      ))}
    </div>
  );
}
