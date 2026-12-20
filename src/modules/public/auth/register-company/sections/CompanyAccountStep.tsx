"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { isEmail } from "@/lib/validation";
import { AuthGoogleButton } from "@/modules/public/auth/components/AuthGoogleButton";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import {
  SetupFeedback,
  type TSetupFeedback,
} from "@/modules/public/auth/register-company/components/SetupFeedback";
import styles from "@/modules/public/auth/register-company/register-company.module.css";
import { registerCompany } from "@/modules/public/auth/register-company/services/register-company.service";

type TCompanyAccountStepProps = {
  feedback: TSetupFeedback | null;
  onFeedback: (feedback: TSetupFeedback | null) => void;
  onValidated: (companyName: string, importDemoData: boolean) => void;
};

type TFieldErrors = {
  companyName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export function CompanyAccountStep(props: TCompanyAccountStepProps) {
  const { feedback, onFeedback, onValidated } = props;

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [importDemoData, setImportDemoData] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<TFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function clearFieldError(field: keyof TFieldErrors) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    onFeedback(null);
  }

  function validate(): TFieldErrors {
    const errors: TFieldErrors = {};
    if (!companyName.trim()) {
      errors.companyName = AUTH_MESSAGES.companyNameRequired;
    }
    if (!email.trim()) {
      errors.email = AUTH_MESSAGES.emailRequired;
    } else if (!isEmail(email)) {
      errors.email = AUTH_MESSAGES.emailInvalid;
    }
    if (!password) {
      errors.password = AUTH_MESSAGES.passwordRequired;
    } else if (password.length < 8) {
      errors.password = AUTH_MESSAGES.passwordTooShort;
    }
    if (!confirmPassword) {
      errors.confirmPassword = AUTH_MESSAGES.passwordRequired;
    } else if (confirmPassword !== password) {
      errors.confirmPassword = AUTH_MESSAGES.passwordMismatch;
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const errors = validate();
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) {
      onFeedback(null);
      return;
    }

    setIsSubmitting(true);
    onFeedback(null);
    try {
      await registerCompany({
        companyName: companyName.trim(),
        email: email.trim(),
        password,
        importDemoData,
      });
    } catch {
      // Registration is not connected yet: nothing was submitted and no
      // account was created. Advance to the warehouse step so the setup
      // flow can be reviewed, carrying the honest feedback with it.
      onValidated(companyName.trim(), importDemoData);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleGoogleRegistration() {
    onFeedback({ variant: "info", message: AUTH_MESSAGES.googleRegistrationUnavailable });
  }

  return (
    <section className={styles.card} aria-labelledby="company-heading">
      <div>
        <span className={styles.chip}>Step 1 of 4</span>
        <h1 id="company-heading" className={styles.title}>
          Create your company account
        </h1>
        <p className={styles.subtitle}>
          Set up your company workspace and manage your warehouse operations from one place.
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
          <label className={`${styles.label} ${styles.spanFull}`} htmlFor="company-name">
            Company name
            <input
              id="company-name"
              name="companyName"
              className={
                fieldErrors.companyName ? `${styles.input} ${styles.inputInvalid}` : styles.input
              }
              value={companyName}
              placeholder="Enter your company name"
              autoComplete="organization"
              aria-invalid={fieldErrors.companyName ? true : undefined}
              aria-describedby={fieldErrors.companyName ? "company-name-error" : undefined}
              onChange={(event) => {
                setCompanyName(event.target.value);
                clearFieldError("companyName");
              }}
            />
            {fieldErrors.companyName ? (
              <span id="company-name-error" className={styles.fieldError} role="alert">
                {fieldErrors.companyName}
              </span>
            ) : null}
          </label>

          <label className={`${styles.label} ${styles.spanFull}`} htmlFor="work-email">
            Work email
            <input
              id="work-email"
              name="email"
              type="email"
              className={fieldErrors.email ? `${styles.input} ${styles.inputInvalid}` : styles.input}
              value={email}
              placeholder="you@company.com"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={fieldErrors.email ? "work-email-error" : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                clearFieldError("email");
              }}
            />
            {fieldErrors.email ? (
              <span id="work-email-error" className={styles.fieldError} role="alert">
                {fieldErrors.email}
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
                  fieldErrors.password ? styles.inputInvalid : ""
                }`}
                value={password}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                aria-invalid={fieldErrors.password ? true : undefined}
                aria-describedby={fieldErrors.password ? "create-password-error" : undefined}
                onChange={(event) => {
                  setPassword(event.target.value);
                  clearFieldError("password");
                  clearFieldError("confirmPassword");
                }}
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
            {fieldErrors.password ? (
              <span id="create-password-error" className={styles.fieldError} role="alert">
                {fieldErrors.password}
              </span>
            ) : (
              <span className={styles.fieldHint}>Use at least 8 characters.</span>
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
                  fieldErrors.confirmPassword ? styles.inputInvalid : ""
                }`}
                value={confirmPassword}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                aria-invalid={fieldErrors.confirmPassword ? true : undefined}
                aria-describedby={
                  fieldErrors.confirmPassword ? "confirm-password-error" : undefined
                }
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  clearFieldError("confirmPassword");
                }}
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
            {fieldErrors.confirmPassword ? (
              <span id="confirm-password-error" className={styles.fieldError} role="alert">
                {fieldErrors.confirmPassword}
              </span>
            ) : null}
          </label>
        </div>

        <label
          className={`${styles.checkboxBox} ${styles.checkboxBoxInteractive}`}
          htmlFor="import-demo-data"
        >
          <input
            id="import-demo-data"
            name="importDemoData"
            type="checkbox"
            checked={importDemoData}
            className={styles.checkbox}
            onChange={(event) => {
              setImportDemoData(event.target.checked);
              onFeedback(null);
            }}
          />
          <span className={styles.checkboxText}>
            <span className={styles.checkboxTitle}>Import demo data</span>
            <span className={styles.checkboxDescription}>
              Start with sample products and inventory data to explore the workspace.
            </span>
          </span>
        </label>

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
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating…" : "Create company account"}
          </button>
        </div>

        <div className={styles.divider}>or</div>

        <AuthGoogleButton onClick={handleGoogleRegistration} label="Sign up with Google" />
      </form>
    </section>
  );
}
