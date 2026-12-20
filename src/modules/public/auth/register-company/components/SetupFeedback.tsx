import styles from "@/modules/public/auth/register-company/register-company.module.css";

export type TSetupFeedback = {
  variant: "info" | "error";
  message: string;
};

type TSetupFeedbackProps = {
  feedback: TSetupFeedback;
};

export function SetupFeedback(props: TSetupFeedbackProps) {
  const { feedback } = props;
  const isError = feedback.variant === "error";

  return (
    <div
      className={isError ? `${styles.feedback} ${styles.feedbackError}` : styles.feedback}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      <p>{feedback.message}</p>
    </div>
  );
}
