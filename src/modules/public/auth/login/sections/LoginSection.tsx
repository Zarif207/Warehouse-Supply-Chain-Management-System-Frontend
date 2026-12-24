"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { isEmail } from "@/lib/validation";
import {
  DemoRoleSelector,
  type TDemoRole,
} from "@/modules/public/auth/components/DemoRoleSelector";
import { WelcomeMascot } from "@/modules/public/auth/components/WelcomeMascot";
import styles from "@/modules/public/auth/components/auth-split.module.css";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import { useSignIn } from "@/modules/public/auth/login/services/login.service.hooks";
import { getHomeRoute, safeNextPath } from "@/modules/shared/session/home-route";

type TFeedback = {
  variant: "info" | "success" | "error";
  message: string;
};

type TFieldErrors = {
  email?: string;
  password?: string;
};

export function LoginSection() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<TFieldErrors>({});
  const [feedback, setFeedback] = useState<TFeedback | null>(null);
  const router = useRouter();
  const signIn = useSignIn();

  function validate(): TFieldErrors {
    const errors: TFieldErrors = {};
    if (!email.trim()) {
      errors.email = AUTH_MESSAGES.emailRequired;
    } else if (!isEmail(email)) {
      errors.email = AUTH_MESSAGES.emailInvalid;
    }
    if (!password) {
      errors.password = AUTH_MESSAGES.passwordRequired;
    }
    return errors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (signIn.isPending) {
      return;
    }

    const errors = validate();
    setFieldErrors(errors);
    if (errors.email || errors.password) {
      setFeedback(null);
      return;
    }

    setFeedback(null);
    signIn.mutate(
      { email: email.trim(), password },
      {
        onSuccess: (me) => {
          const next = safeNextPath(new URLSearchParams(window.location.search).get("next"));
          const home = getHomeRoute(me);
          if (home === "/login") {
            setFeedback({ variant: "info", message: AUTH_MESSAGES.noCompany });
          } else {
            router.replace(next ?? home);
          }
        },
        onError: (error) => {
          setFeedback({ variant: "error", message: error.message });
        },
      },
    );
  }

  function handleGoogleSignIn() {
    setFeedback({ variant: "info", message: AUTH_MESSAGES.googleUnavailable });
  }

  function handleDemoRole(role: TDemoRole) {
    // Demo roles never grant unauthenticated access.
    setFeedback({ variant: "info", message: AUTH_MESSAGES.demoUnavailable(role) });
  }

  function handleHelp() {
    setFeedback({ variant: "info", message: AUTH_MESSAGES.helpUnavailable });
  }

  return (
    <>
      <div className={styles.cardWrap}>
        <WelcomeMascot />
        <form className={styles.card} onSubmit={handleSubmit} noValidate>
          <div className={styles.cardHeading}>
            <span className={styles.eyebrow}>Good to see you</span>
            <h2 id="login-heading" className={styles.title}>
              Welcome <span className={styles.titleMark}>back.</span>
            </h2>
            <p className={styles.subtitle}>Sign in to pick up where your team left off.</p>
          </div>

          <Suspense fallback={null}>
            <EmailLinkNotice />
          </Suspense>

          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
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
                      setFieldErrors((current) => ({ ...current, email: undefined }));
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

            <div className={styles.field}>
              <span className={styles.fieldLabelRow}>
                <label htmlFor="password">Password</label>
                <Link href="/forgot-password" className={styles.forgotLink}>
                  Forgot it?
                </Link>
              </span>
              <span
                className={`${styles.fieldControl} ${styles.fieldControlPassword}`}
                data-invalid={fieldErrors.password ? "true" : undefined}
              >
                <input
                  id="password"
                  name="password"
                  type={isPasswordVisible ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (fieldErrors.password) {
                      setFieldErrors((current) => ({ ...current, password: undefined }));
                    }
                    if (feedback) {
                      setFeedback(null);
                    }
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  aria-invalid={fieldErrors.password ? true : undefined}
                  aria-describedby={fieldErrors.password ? "password-error" : undefined}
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
                    {isPasswordVisible ? <path d="m3 3 18 18" /> : null}
                  </svg>
                </button>
              </span>
              {fieldErrors.password ? (
                <p id="password-error" role="alert" className={styles.fieldError}>
                  {fieldErrors.password}
                </p>
              ) : null}
            </div>
          </div>

          <label htmlFor="remember-me" className={styles.remember}>
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className={styles.rememberCheckbox}
            />
            Keep me signed in on this device
          </label>

          <button
            type="submit"
            disabled={signIn.isPending}
            aria-busy={signIn.isPending || undefined}
            className={styles.submitButton}
          >
            {signIn.isPending ? "Signing in…" : "Sign in to StockFlow"}
            <span className={styles.submitArrow} aria-hidden="true">
              {signIn.isPending ? (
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

          <div className={styles.divider} aria-hidden="true">
            <span className={styles.dividerLine} />
            or
            <span className={styles.dividerLine} />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={signIn.isPending}
            className={styles.googleButton}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="#3F3F3F" strokeWidth="2" />
              <path d="M12 8v8M8 12h8" stroke="#3F3F3F" strokeWidth="2" />
            </svg>
            Google
          </button>

          <DemoRoleSelector onSelect={handleDemoRole} disabled={signIn.isPending} />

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
        Encrypted sign-in · English ·{" "}
        <button type="button" onClick={handleHelp} className={styles.helpButton}>
          Help
        </button>
      </p>
    </>
  );
}

// The confirmation email returns here with `?verified=1`, plus `&error=` when the link is too old.
function EmailLinkNotice() {
  const searchParams = useSearchParams();
  if (!searchParams.has("verified")) return null;
  const failed = searchParams.has("error");
  return (
    <p
      role={failed ? "alert" : "status"}
      aria-live="polite"
      className={
        failed
          ? `${styles.feedback} ${styles.feedbackError}`
          : `${styles.feedback} ${styles.feedbackSuccess}`
      }
    >
      {failed ? AUTH_MESSAGES.emailLinkInvalid : AUTH_MESSAGES.emailConfirmed}
    </p>
  );
}
