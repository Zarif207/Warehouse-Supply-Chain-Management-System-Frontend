import styles from "@/modules/public/auth/register-company/register-company.module.css";

export type TSetupFeedback = {
  variant: "info" | "success" | "error";
  message: string;
};

type TSetupFeedbackProps = {
  feedback: TSetupFeedback;
};

export function SetupFeedback(props: TSetupFeedbackProps) {
  const { feedback } = props;
  const isError = feedback.variant === "error";
  const isSuccess = feedback.variant === "success";
  const className = isError
    ? `${styles.feedback} ${styles.feedbackError}`
    : isSuccess
      ? `${styles.feedback} ${styles.feedbackSuccess}`
      : styles.feedback;

  return (
    <div
      className={className}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      <p>{feedback.message}</p>
    </div>
  );
}
