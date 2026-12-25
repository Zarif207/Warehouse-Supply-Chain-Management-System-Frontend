import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { isApiError } from "@/lib/apiError";

type TLoadFailedLineProps = { message: string; error: unknown; onRetry: () => void };

// A list that a form needs could not be read.
export function LoadFailedLine(props: TLoadFailedLineProps) {
  const { message, error, onRetry } = props;
  const isForbidden = isApiError(error) && error.kind === "forbidden";

  return (
    <div role="alert" className="flex items-center justify-between gap-3 text-body-sm">
      <span className="text-error-strong">
        {isForbidden ? `${message} Ask your owner for access.` : message}
      </span>
      <ShowIf condition={!isForbidden}>
        <BaseButton variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </BaseButton>
      </ShowIf>
    </div>
  );
}
