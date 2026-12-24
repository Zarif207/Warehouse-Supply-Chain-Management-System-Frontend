"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { isEmail } from "@/lib/validation";
import { WelcomeMascot } from "@/modules/public/auth/components/WelcomeMascot";
import styles from "@/modules/public/auth/components/auth-split.module.css";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import {
  useResendVerificationEmail,
  useVerifyEmail,
} from "@/modules/public/auth/verify-email/services/verify-email.service.hooks";

type TFeedback = {
  variant: "info" | "success" | "error";
  message: string;
};

export function VerifyEmailSection() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailContent />
    </Suspense>
  );
}

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const initialEmail = searchParams.get("email") ?? "";

  const [email, setEmail] = useState(initialEmail);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [feedback, setFeedback] = useState<TFeedback | null>(null);
  const attemptedTokenRef = useRef<string | null>(null);

  const verifyEmail = useVerifyEmail();
  const resendEmail = useResendVerificationEmail();

  useEffect(() => {
    if (!token || attemptedTokenRef.current === token) {
      return;
    }
    attemptedTokenRef.current = token;
    verifyEmail.mutate(token, {
      onSuccess: () => {
        setFeedback({ variant: "success", message: AUTH_MESSAGES.emailConfirmed });
      },
      onError: (error) => {
        setFeedback({
          variant: "error",
          message: error.message || AUTH_MESSAGES.emailLinkInvalid,
        });
      },
    });
  }, [token, verifyEmail]);

  function handleResend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (resendEmail.isPending) {
      return;
    }

    const trimmed = email.trim();
    if (!trimmed) {
      setEmailError(AUTH_MESSAGES.emailRequired);
      setFeedback(null);
      return;
    }
    if (!isEmail(trimmed)) {
      setEmailError(AUTH_MESSAGES.emailInvalid);
      setFeedback(null);
      return;
    }

    setEmailError(undefined);
    setFeedback(null);
    resendEmail.mutate(trimmed, {
      onSuccess: () => {
        setFeedback({ variant: "success", message: AUTH_MESSAGES.verificationSent });
      },
      onError: (error) => {
        setFeedback({ variant: "error", message: error.message });
      },
    });
  }

  function handleHelp() {
    setFeedback({ variant: "info", message: AUTH_MESSAGES.helpUnavailable });
  }

  const isVerified = verifyEmail.isSuccess;

  return (
    <>
      <div className={styles.cardWrap}>
        <WelcomeMascot />
        <form
          aria-labelledby="verify-email-heading"
          className={styles.card}
          onSubmit={handleResend}
          noValidate
        >
          <div className={styles.cardHeading}>
            <span className={styles.eyebrow}>Email confirmation</span>
            <h2 id="verify-email-heading" className={styles.title}>
              {isVerified ? (
                <>
                  Email <span className={styles.titleMark}>confirmed.</span>
                </>
              ) : (
                <>
                  Check your <span className={styles.titleMark}>inbox.</span>
                </>
              )}
            </h2>
            <p className={styles.subtitle}>
              {token
                ? verifyEmail.isPending
                  ? "Confirming your email address…"
                  : isVerified
                    ? "Your account is active. Sign in to create or open your company workspace."
                    : "Your confirmation link could not be verified. Request a new link below."
                : AUTH_MESSAGES.checkEmail}
            </p>
          </div>

          {!isVerified ? (
            <>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label htmlFor="verify-email-input">Work email</label>
                  <span
                    className={styles.fieldControl}
                    data-invalid={emailError ? "true" : undefined}
                  >
                    <input
                      id="verify-email-input"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (emailError) {
                          setEmailError(undefined);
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
                      aria-invalid={emailError ? true : undefined}
                      aria-describedby={emailError ? "verify-email-error" : undefined}
                      className={styles.fieldInput}
                    />
                  </span>
                  {emailError ? (
                    <p id="verify-email-error" role="alert" className={styles.fieldError}>
                      {emailError}
                    </p>
                  ) : null}
                </div>
              </div>

              <button
                type="submit"
                disabled={resendEmail.isPending || verifyEmail.isPending}
                aria-busy={resendEmail.isPending || verifyEmail.isPending || undefined}
                className={styles.submitButton}
              >
                {resendEmail.isPending ? "Sending…" : "Resend confirmation email"}
                <span className={styles.submitArrow} aria-hidden="true">
                  {resendEmail.isPending ? (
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
          ) : null}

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
            {isVerified ? "Continue to sign in" : "Back to sign in"}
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
        Need a different account?{" "}
        <Link href="/register-company" className={styles.trialLink}>
          Create an account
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
        Encrypted verification · English ·{" "}
        <button type="button" onClick={handleHelp} className={styles.helpButton}>
          Help
        </button>
      </p>
    </>
  );
}
