"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { AuthGoogleButton } from "@/modules/public/auth/components/AuthGoogleButton";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import {
  SetupFeedback,
  type TSetupFeedback,
} from "@/modules/public/auth/register-company/components/SetupFeedback";
import styles from "@/modules/public/auth/register-company/register-company.module.css";
import { useSignUp } from "@/modules/public/auth/register-company/services/register-company.service.hooks";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { signUpSchema } from "@/schemas/auth/sign-up.create.schema";

type TCompanyAccountStepProps = {
  feedback: TSetupFeedback | null;
  onFeedback: (feedback: TSetupFeedback | null) => void;
};

type TFieldErrors = Partial<Record<"name" | "email" | "password" | "confirmPassword", string[]>>;

export function CompanyAccountStep(props: TCompanyAccountStepProps) {
  const { feedback, onFeedback } = props;
  const router = useRouter();
  const signUp = useSignUp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<TFieldErrors>({});

  function clearFieldError(field: keyof TFieldErrors) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    onFeedback(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (signUp.isPending) {
      return;
    }

    const result = signUpSchema.safeParse({ name, email, password, confirmPassword });
    if (!result.success) {
      setFieldErrors(z.flattenError(result.error).fieldErrors);
      onFeedback(null);
      return;
    }

    setFieldErrors({});
    onFeedback(null);

    const trimmedEmail = result.data.email;
    signUp.mutate(
      {
        name: result.data.name,
        email: trimmedEmail,
        password: result.data.password,
      },
      {
        onSuccess: () => {
          router.push(`/verify-email?email=${encodeURIComponent(trimmedEmail)}`);
        },
        onError: (error) => {
          onFeedback({ variant: "error", message: error.message });
        },
      },
    );
  }

  function handleGoogleRegistration() {
    onFeedback({ variant: "info", message: AUTH_MESSAGES.googleRegistrationUnavailable });
  }

  return (
    <section className={styles.card} aria-labelledby="company-heading">
      <div>
        <span className={styles.chip}>Step 1 of 4</span>
        <h1 id="company-heading" className={styles.title}>
          Create your account
        </h1>
        <p className={styles.subtitle}>
          Confirm your email and sign in. Your company workspace is the next step.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.trialBox}>
          <span className={styles.checkboxText}>
            <span className={styles.checkboxTitle}>Start with a 30-day free trial</span>
            <span className={styles.checkboxDescription}>
              Explore your company workspace during your free trial.
            </span>
          </span>
        </div>

        <div className={styles.grid2}>
          <label className={`${styles.label} ${styles.spanFull}`} htmlFor="full-name">
            Your name
            <input
              id="full-name"
              name="name"
              className={fieldErrors.name?.[0] ? `${styles.input} ${styles.inputInvalid}` : styles.input}
              value={name}
              placeholder="Enter your full name"
              autoComplete="name"
              maxLength={120}
              aria-invalid={fieldErrors.name?.[0] ? true : undefined}
              aria-describedby={fieldErrors.name?.[0] ? "full-name-error" : undefined}
              onChange={(event) => {
                setName(event.target.value);
                clearFieldError("name");
              }}
              required
            />
            {fieldErrors.name?.[0] ? (
              <span id="full-name-error" className={styles.fieldError} role="alert">
                {fieldErrors.name[0]}
              </span>
            ) : null}
          </label>

          <label className={`${styles.label} ${styles.spanFull}`} htmlFor="work-email">
            Work email
            <input
              id="work-email"
              name="email"
              type="email"
              className={fieldErrors.email?.[0] ? `${styles.input} ${styles.inputInvalid}` : styles.input}
              value={email}
              placeholder="you@company.com"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={fieldErrors.email?.[0] ? true : undefined}
              aria-describedby={fieldErrors.email?.[0] ? "work-email-error" : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                clearFieldError("email");
              }}
              required
            />
            {fieldErrors.email?.[0] ? (
              <span id="work-email-error" className={styles.fieldError} role="alert">
                {fieldErrors.email[0]}
              </span>
            ) : null}
          </label>

          <label className={styles.label} htmlFor="create-password">
            Create password
            <span className={styles.passwordWrap}>
              <input
                id="create-password"
                name="password"
                type={isPasswordVisible ? "text" : "password"}
                className={`${styles.input} ${styles.passwordInput} ${
                  fieldErrors.password?.[0] ? styles.inputInvalid : ""
                }`}
                value={password}
                placeholder={`At least ${passwordMinLength} characters`}
                autoComplete="new-password"
                aria-invalid={fieldErrors.password?.[0] ? true : undefined}
                aria-describedby={fieldErrors.password?.[0] ? "create-password-error" : undefined}
                onChange={(event) => {
                  setPassword(event.target.value);
                  clearFieldError("password");
                  clearFieldError("confirmPassword");
                }}
                required
              />
              <button
                type="button"
                className={styles.passwordToggle}
                aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                onClick={() => setIsPasswordVisible((current) => !current)}
              >
                {isPasswordVisible ? "Hide" : "Show"}
              </button>
            </span>
            {fieldErrors.password?.[0] ? (
              <span id="create-password-error" className={styles.fieldError} role="alert">
                {fieldErrors.password[0]}
              </span>
            ) : (
              <span className={styles.fieldHint}>Use at least {passwordMinLength} characters.</span>
            )}
          </label>

          <label className={styles.label} htmlFor="confirm-password">
            Confirm password
            <span className={styles.passwordWrap}>
              <input
                id="confirm-password"
                name="confirmPassword"
                type={isConfirmVisible ? "text" : "password"}
                className={`${styles.input} ${styles.passwordInput} ${
                  fieldErrors.confirmPassword?.[0] ? styles.inputInvalid : ""
                }`}
                value={confirmPassword}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                aria-invalid={fieldErrors.confirmPassword?.[0] ? true : undefined}
                aria-describedby={
                  fieldErrors.confirmPassword?.[0] ? "confirm-password-error" : undefined
                }
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  clearFieldError("confirmPassword");
                }}
                required
              />
              <button
                type="button"
                className={styles.passwordToggle}
                aria-label={isConfirmVisible ? "Hide confirm password" : "Show confirm password"}
                onClick={() => setIsConfirmVisible((current) => !current)}
              >
                {isConfirmVisible ? "Hide" : "Show"}
              </button>
            </span>
            {fieldErrors.confirmPassword?.[0] ? (
              <span id="confirm-password-error" className={styles.fieldError} role="alert">
                {fieldErrors.confirmPassword[0]}
              </span>
            ) : null}
          </label>
        </div>

        {feedback ? <SetupFeedback feedback={feedback} /> : null}

        <div className={styles.footer}>
          <p className={styles.signInLine}>
            Already have an account?{" "}
            <Link href="/login" className={styles.signInLink}>
              Sign in
            </Link>
          </p>
          <button
            type="submit"
            className={`${styles.button} ${styles.buttonPrimary}`}
            disabled={signUp.isPending}
          >
            {signUp.isPending ? "Creating…" : "Create account"}
          </button>
        </div>

        <div className={styles.divider}>or</div>

        <AuthGoogleButton onClick={handleGoogleRegistration} label="Sign up with Google" />
      </form>
    </section>
  );
}
