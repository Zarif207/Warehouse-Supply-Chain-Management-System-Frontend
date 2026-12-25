import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { Panel } from "@/components/Panel";
import { isApiError } from "@/lib/apiError";

type TLoadFailedProps = { error: unknown; companySlug: string; onRetry: () => void };

// What a picking screen shows when its data could not be read.
export function LoadFailed(props: TLoadFailedProps) {
  const { error, companySlug, onRetry } = props;
  const kind = isApiError(error) ? error.kind : null;

  return (
    <Panel>
      {kind === "forbidden" ? (
        <AccessDenied backHref={`/workspace/${companySlug}`} />
      ) : kind === "not-found" ? (
        <NotFoundState
          backHref={`/workspace/${companySlug}/picking`}
          backLabel="Back to orders to pick"
        />
      ) : (
        <ErrorState error={error} onRetry={onRetry} />
      )}
    </Panel>
  );
}
