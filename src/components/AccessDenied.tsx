import { Lock } from "lucide-react";
import { StateFrame, StateIcon } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";

type TAccessDeniedProps = {
  title?: string;
  // Say who can help.
  message?: string;
  // Where the user can go instead, for example their start page.
  backHref: string;
  backLabel?: string;
  className?: string;
};

// A signed-in user without permission. The session stays; this is not a logout.
export function AccessDenied(props: TAccessDeniedProps) {
  const {
    title = "Ask your owner for access",
    message = "Your account does not include this page. The company owner can change that.",
    backHref,
    backLabel = "Go to my work",
    className,
  } = props;

  return (
    <StateFrame
      className={className}
      mark={<StateIcon icon={Lock} />}
      title={title}
      description={message}
      action={
        <Button asChild variant="secondary" className="w-full sm:w-auto">
          <Link href={backHref}>{backLabel}</Link>
        </Button>
      }
    />
  );
}
