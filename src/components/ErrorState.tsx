import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type TErrorStateProps = {
  title?: string;
  // Show the backend message when it is meant for users, otherwise keep the generic text.
  message?: string;
  onRetry?: () => void;
  className?: string;
};

export function ErrorState(props: TErrorStateProps) {
  const {
    title = "Something went wrong",
    message = "We could not load this. Check your connection and try again.",
    onRetry,
    className,
  } = props;

  return (
    <div
      role="alert"
      className={cn("flex flex-col items-center gap-3 px-6 py-16 text-center", className)}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-error-soft text-error-strong">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </span>
      <p className="text-title-md">{title}</p>
      <p className="max-w-md text-body-sm text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
