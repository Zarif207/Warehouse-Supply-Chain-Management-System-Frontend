import type { ButtonHTMLAttributes, ReactNode } from "react";

type AuthSubmitButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className"
> & {
  children: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
  icon?: ReactNode;
};

export function AuthSubmitButton({
  children,
  loading = false,
  loadingLabel = "Please wait...",
  icon,
  type = "submit",
  disabled,
  ...buttonProps
}: AuthSubmitButtonProps) {
  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className="auth-action flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-active disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary"
    >
      {loading ? <LoadingIcon /> : null}
      <span>{loading ? loadingLabel : children}</span>
      {!loading && icon ? <span className="inline-flex">{icon}</span> : null}
    </button>
  );
}

function LoadingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className="animate-spin"
    >
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}
