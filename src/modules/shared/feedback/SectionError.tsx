"use client";

type TSectionErrorProps = {
  // A message meant for users. Never pass a stack trace or a raw technical error.
  message?: string;
  onRetry: () => void;
};

// One section failed to load; the rest of the page keeps working. For no results use EmptyState.
export function SectionError(props: TSectionErrorProps) {
  const { message = "We could not load this. Check your connection and try again.", onRetry } =
    props;

  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-sm bg-error-soft px-4 py-3"
    >
      <p className="text-sm font-medium text-error-strong">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-11 cursor-pointer rounded-sm border border-border-strong bg-canvas px-4 text-sm font-semibold text-body hover:border-ink"
      >
        Retry
      </button>
    </div>
  );
}
