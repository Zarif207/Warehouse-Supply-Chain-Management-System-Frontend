export type AuthFeedbackVariant = "info" | "success" | "error";

export type AuthFeedbackProps = {
  message: string;
  variant?: AuthFeedbackVariant;
  title?: string;
};

export function AuthFeedback({
  message,
  variant = "info",
  title,
}: AuthFeedbackProps) {
  const isError = variant === "error";

  return (
    <div
      className={`auth-feedback auth-feedback--${variant} mt-5`}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <p>{message}</p>
    </div>
  );
}
