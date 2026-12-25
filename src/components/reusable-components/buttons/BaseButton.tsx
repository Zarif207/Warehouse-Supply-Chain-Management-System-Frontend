import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type TBaseButtonProps = ComponentProps<typeof Button> & {
  // Pass the mutation's `isPending`: the button locks, keeps its width and shows a spinner.
  isLoading?: boolean;
};

// The app's button. Looks come from `ui/button`, so variants and sizes stay in one place.
export function BaseButton(props: TBaseButtonProps) {
  const { isLoading = false, disabled, className, children, ...rest } = props;

  // `asChild` renders the caller's own element, such as a Link, which has no loading state.
  if (rest.asChild) {
    return (
      <Button className={className} {...rest}>
        {children}
      </Button>
    );
  }

  return (
    <Button
      {...rest}
      disabled={isLoading || disabled}
      aria-busy={isLoading || undefined}
      className={cn("relative", className)}
    >
      {isLoading ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <LoaderCircle className="animate-spin" aria-hidden="true" />
        </span>
      ) : null}
      {/* Transparent, not hidden, so screen readers still get the button's name. */}
      <span className={cn("contents", isLoading && "inline-flex items-center gap-2 opacity-0")}>
        {children}
      </span>
    </Button>
  );
}
