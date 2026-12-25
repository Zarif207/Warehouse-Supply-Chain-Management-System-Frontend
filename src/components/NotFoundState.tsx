import { SearchX } from "lucide-react";
import { StateFrame, StateIcon } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";

type TNotFoundStateProps = {
  // The way back, usually the list the record came from.
  backHref: string;
  backLabel: string;
  title?: string;
  message?: string;
};

export function NotFoundState(props: TNotFoundStateProps) {
  const {
    backHref,
    backLabel,
    title = "This does not exist",
    message = "It may have been removed, or the link may be wrong.",
  } = props;

  return (
    <StateFrame
      mark={<StateIcon icon={SearchX} />}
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
