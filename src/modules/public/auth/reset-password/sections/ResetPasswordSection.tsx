"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { isApiError } from "@/lib/apiError";
import { WelcomeMascot } from "@/modules/public/auth/components/WelcomeMascot";
import styles from "@/modules/public/auth/components/auth-split.module.css";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import { useResetPassword } from "@/modules/public/auth/reset-password/services/reset-password.service.hooks";
import { resetPasswordSchema } from "@/schemas/auth/password.reset.schema";
import { passwordMinLength } from "@/schemas/auth/password.schema";

type TFeedback = {
  variant: "info" | "success" | "error";
  message: string;
};

type TErrors = Partial<Record<"password" | "confirmPassword", string[]>>;

const linkMessage = "This reset link is not valid any more. Ask for a new one.";

export function ResetPasswordSection() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [errors, setErrors] = useState<TErrors>({});
  const [feedback, setFeedback] = useState<TFeedback | null>(null);
  const reset = useResetPassword();

  function clearErrors() {
    setErrors({});
    setFeedback(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reset.isPending) {
      return;
    }

    const result = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      setFeedback(null);
      return;
    }
    setErrors({});

    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setFeedback({ variant: "error", message: linkMessage });
      return;
    }

    setFeedback(null);
    reset.mutate(
      { newPassword: result.data.password, token },
      {
        onError: (error) => {
          const isOldLink = isApiError(error) && error.code === "INVALID_TOKEN";
          setFeedback({ variant: "error", message: isOldLink ? linkMessage : error.message });
        },
      },
    );
  }

  function handleHelp() {
    setFeedback({ variant: "info", message: AUTH_MESSAGES.helpUnavailable });
  }

  return (
    <>
      <div className={styles.cardWrap}>
        <WelcomeMascot />
        <form
          aria-labelledby="reset-password-heading"
          className={styles.card}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className={styles.cardHeading}>
            <span className={styles.eyebrow}>Account recovery</span>
            <h2 id="reset-password-heading" className={styles.title}>
              Choose a new <span className={styles.titleMark}>password.</span>
            </h2>
            <p className={styles.subtitle}>
              Your old password stops working, and you are signed out on every device.
            </p>
          </div>

          {reset.isSuccess ? (
            <p role="status" aria-live="polite" className={`${styles.feedback} ${styles.feedbackSuccess}`}>
              Your password is changed. You can sign in now.
            </p>
          ) : (
            <>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label htmlFor="password">New password</label>
                  <span
                    className={`${styles.fieldControl} ${styles.fieldControlPassword}`}
                    data-invalid={errors.password?.[0] ? "true" : undefined}
                  >
                    <input
                      id="password"
                      name="password"
                      type={isPasswordVisible ? "text" : "password"}
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        clearErrors();
                      }}
                      placeholder={`At least ${passwordMinLength} characters`}
                      autoComplete="new-password"
                      required
                      aria-invalid={errors.password?.[0] ? true : undefined}
                      aria-describedby={errors.password?.[0] ? "password-error" : undefined}
                      className={styles.fieldInput}
                    />
                    <button
                      type="button"
                      onClick={() => setIsPasswordVisible((visible) => !visible)}
                      aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                      aria-controls="password"
                      aria-pressed={isPasswordVisible}
                      className={styles.passwordToggle}
                    >
                      <EyeIcon hidden={isPasswordVisible} />
                    </button>
                  </span>
                  {errors.password?.[0] ? (
                    <p id="password-error" role="alert" className={styles.fieldError}>
                      {errors.password[0]}
                    </p>
                  ) : null}
                </div>

                <div className={styles.field}>
                  <label htmlFor="confirmPassword">Confirm new password</label>
                  <span
                    className={`${styles.fieldControl} ${styles.fieldControlPassword}`}
                    data-invalid={errors.confirmPassword?.[0] ? "true" : undefined}
                  >
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={isConfirmVisible ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(event) => {
                        setConfirmPassword(event.target.value);
                        clearErrors();
                      }}
                      placeholder="Re-enter your new password"
                      autoComplete="new-password"
                      required
                      aria-invalid={errors.confirmPassword?.[0] ? true : undefined}
                      aria-describedby={
                        errors.confirmPassword?.[0] ? "confirm-password-error" : undefined
                      }
                      className={styles.fieldInput}
                    />
                    <button
                      type="button"
                      onClick={() => setIsConfirmVisible((visible) => !visible)}
                      aria-label={isConfirmVisible ? "Hide password" : "Show password"}
                      aria-controls="confirmPassword"
                      aria-pressed={isConfirmVisible}
                      className={styles.passwordToggle}
                    >
                      <EyeIcon hidden={isConfirmVisible} />
                    </button>
                  </span>
                  {errors.confirmPassword?.[0] ? (
                    <p id="confirm-password-error" role="alert" className={styles.fieldError}>
                      {errors.confirmPassword[0]}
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
                {reset.isPending ? "Saving…" : "Save new password"}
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
            </>
          )}

          <Link href="/login" className={styles.googleButton}>
            Go to sign in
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

      {reset.isSuccess ? null : (
        <p className={styles.trialLine}>
          Link expired?{" "}
          <Link href="/forgot-password" className={styles.trialLink}>
            Ask for a new link
          </Link>
        </p>
      )}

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

function EyeIcon(props: { hidden: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#6A6A6A"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {props.hidden ? <path d="m3 3 18 18" /> : null}
    </svg>
  );
}
