import { CloudOff, Lock, RotateCw } from "lucide-react";
import { StateFrame, StateIcon } from "@/components/EmptyState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { isApiError } from "@/lib/apiError";

type TErrorStateProps = {
  title?: string;
  // Show the backend message when it is meant for users, otherwise keep the generic text.
  message?: string;
  // The failed request: its number is shown so support can find it.
  error?: unknown;
  onRetry?: () => void;
  className?: string;
};

export function ErrorState(props: TErrorStateProps) {
  const {
    title = "We could not load this",
    message = "Your data is safe. Check your connection and try again.",
    error,
    onRetry,
    className,
  } = props;
  const requestId = isApiError(error) ? error.requestId : null;

  // "Not allowed" is not a failure to try again: say who can help instead.
  if (isApiError(error) && error.kind === "forbidden") {
    return (
      <StateFrame
        role="alert"
        className={className}
        mark={<StateIcon icon={Lock} />}
        title="Ask your owner for access"
        description="Your account does not include this. The company owner can change that."
      />
    );
  }

  return (
    <StateFrame
      role="alert"
      className={className}
      mark={<StateIcon icon={CloudOff} />}
      title={title}
      description={
        <>
          <p>{message}</p>
          {requestId ? <p className="pt-2 text-caption-sm">Request {requestId}</p> : null}
        </>
      }
      action={
        onRetry ? (
          <BaseButton className="w-full sm:w-auto" onClick={onRetry}>
            <RotateCw aria-hidden="true" />
            Try again
          </BaseButton>
        ) : undefined
      }
    />
  );
}
