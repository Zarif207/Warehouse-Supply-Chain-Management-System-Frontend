"use client";

type TSectionErrorProps = {
  // A message meant for users. Never pass a stack trace or a raw technical error.
  message?: string;
  onRetry: () => void;
};

// One section failed to load; the rest of the page keeps working. For no results use EmptyState.
// The icon is required: our brand is the same red, so color alone does not say "error".
export function SectionError(props: TSectionErrorProps) {
  const { message = "We could not load this. Check your connection and try again.", onRetry } =
    props;

  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-sm bg-error-soft px-4 py-3"
    >
      <div className="flex min-w-0 items-center gap-2.5 text-error-strong">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5v5.5M12 16.5h.01" />
        </svg>
        <p className="text-sm font-medium">{message}</p>
      </div>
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
