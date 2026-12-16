import { ShieldOff } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type TAccessDeniedProps = {
  title?: string;
  message?: string;
  // Where the user can go instead, for example their dashboard.
  backHref: string;
  backLabel?: string;
  className?: string;
};

// A signed-in user without permission. The session stays; this is not a logout.
export function AccessDenied(props: TAccessDeniedProps) {
  const {
    title = "You do not have access to this page",
    message = "Your role does not include this area. Ask the company owner if you need access.",
    backHref,
    backLabel = "Go to dashboard",
    className,
  } = props;

  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-16 text-center", className)}>
      <span className="flex size-12 items-center justify-center rounded-full bg-surface-soft text-muted">
        <ShieldOff className="size-6" aria-hidden="true" />
      </span>
      <p className="text-title-md">{title}</p>
      <p className="max-w-md text-body-sm text-muted">{message}</p>
      <Button asChild variant="secondary" size="sm">
        <Link href={backHref}>{backLabel}</Link>
      </Button>
    </div>
  );
}
