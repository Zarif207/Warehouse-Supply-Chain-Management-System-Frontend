"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { isEmail } from "@/lib/validation";
import { WelcomeMascot } from "@/modules/public/auth/components/WelcomeMascot";
import styles from "@/modules/public/auth/components/auth-split.module.css";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import { useRequestPasswordReset } from "@/modules/public/auth/forgot-password/services/forgot-password.service.hooks";

type TFeedback = {
  variant: "info" | "success" | "error";
  message: string;
};

type TFieldErrors = {
  email?: string;
};

export function ForgotPasswordSection() {
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<TFieldErrors>({});
  const [feedback, setFeedback] = useState<TFeedback | null>(null);
  const reset = useRequestPasswordReset();

  function validate(): TFieldErrors {
    const errors: TFieldErrors = {};
    if (!email.trim()) {
      errors.email = AUTH_MESSAGES.emailRequired;
    } else if (!isEmail(email)) {
      errors.email = AUTH_MESSAGES.emailInvalid;
    }
    return errors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reset.isPending) {
      return;
    }

    const errors = validate();
    setFieldErrors(errors);
    if (errors.email) {
      setFeedback(null);
      return;
    }

    setFeedback(null);
    reset.mutate(email.trim(), {
      onSuccess: () =>
        setFeedback({
          variant: "success",
          message: "If that email has an account, a reset link is on its way.",
        }),
      onError: (error) => setFeedback({ variant: "error", message: error.message }),
    });
  }

  function handleHelp() {
    setFeedback({ variant: "info", message: AUTH_MESSAGES.helpUnavailable });
  }

  return (
    <>
      <div className={styles.cardWrap}>
        <WelcomeMascot />
        <form
          aria-labelledby="forgot-password-heading"
          className={styles.card}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className={styles.cardHeading}>
            <span className={styles.eyebrow}>Account recovery</span>
            <h2 id="forgot-password-heading" className={styles.title}>
              Forgot your <span className={styles.titleMark}>password?</span>
            </h2>
            <p className={styles.subtitle}>
              Enter your registered work email and we&apos;ll send instructions to reset your
              access.
            </p>
          </div>

          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="email">Work email</label>
              <span
                className={styles.fieldControl}
                data-invalid={fieldErrors.email ? "true" : undefined}
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors({});
                    }
                    if (feedback) {
                      setFeedback(null);
                    }
                  }}
                  placeholder="you@company.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  aria-invalid={fieldErrors.email ? true : undefined}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  className={styles.fieldInput}
                />
              </span>
              {fieldErrors.email ? (
                <p id="email-error" role="alert" className={styles.fieldError}>
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
          </div>

          <button
            type="submit"
            disabled={reset.isPending}
            aria-busy={reset.isPending || undefined}
            className={styles.submitButton}
          >
            {reset.isPending ? "Sending…" : "Send reset instructions"}
            <span className={styles.submitArrow} aria-hidden="true">
              {reset.isPending ? (
                <svg
                  className={styles.spinner}
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                >
                  <path d="M12 3a9 9 0 1 0 9 9" />
                </svg>
              ) : (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              )}
            </span>
          </button>

          <Link href="/login" className={styles.googleButton}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Back to sign in
          </Link>

          {feedback ? (
            <p
              role={feedback.variant === "error" ? "alert" : "status"}
              aria-live="polite"
              className={
                feedback.variant === "error"
                  ? `${styles.feedback} ${styles.feedbackError}`
                  : feedback.variant === "success"
                    ? `${styles.feedback} ${styles.feedbackSuccess}`
                    : styles.feedback
              }
            >
              {feedback.message}
            </p>
          ) : null}
        </form>
      </div>

      <p className={styles.trialLine}>
        New to StockFlow?{" "}
        <Link href="/register-company" className={styles.trialLink}>
          Start a 30-day free trial
        </Link>
      </p>

      <p className={styles.securityLine}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#929292"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        </svg>
        Encrypted recovery · English ·{" "}
        <button type="button" onClick={handleHelp} className={styles.helpButton}>
          Help
        </button>
      </p>
    </>
  );
}
