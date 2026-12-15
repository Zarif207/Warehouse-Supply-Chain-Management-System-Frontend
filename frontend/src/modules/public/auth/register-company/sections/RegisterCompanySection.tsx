"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthArrowIcon } from "@/modules/public/auth/components/AuthArrowIcon";
import { AuthDivider } from "@/modules/public/auth/components/AuthDivider";
import { AuthFeedback, type AuthFeedbackProps } from "@/modules/public/auth/components/AuthFeedback";
import { AuthField } from "@/modules/public/auth/components/AuthField";
import { AuthGoogleButton } from "@/modules/public/auth/components/AuthGoogleButton";
import { AuthPasswordField } from "@/modules/public/auth/components/AuthPasswordField";
import { AuthSubmitButton } from "@/modules/public/auth/components/AuthSubmitButton";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";

export function RegisterCompanySection() {
  const [importDemoData, setImportDemoData] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string>();
  const [feedback, setFeedback] = useState<AuthFeedbackProps | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setConfirmPasswordError(AUTH_MESSAGES.passwordMismatch);
      setFeedback(null);
      return;
    }

    setConfirmPasswordError(undefined);
    setFeedback({
      variant: "info",
      message: AUTH_MESSAGES.registrationUnavailable(importDemoData),
    });
  }

  function handleGoogleRegistration() {
    setFeedback({
      variant: "info",
      message: AUTH_MESSAGES.googleRegistrationUnavailable,
    });
  }

  function clearFeedback() {
    if (feedback) {
      setFeedback(null);
    }
  }

  function handlePasswordChange() {
    if (confirmPasswordError) {
      setConfirmPasswordError(undefined);
    }

    clearFeedback();
  }

  return (
    <section aria-labelledby="register-heading" className="w-full">
      <div className="mb-7">
        <p className="text-caption-sm font-semibold uppercase tracking-wider text-primary">
          Get started
        </p>

        <h1
          id="register-heading"
          className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl"
        >
          Create your company account
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Set up your company workspace and manage your warehouse operations
          from one place.
        </p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-md border border-hairline bg-surface-soft p-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-canvas text-primary">
          <TrialIcon />
        </div>

        <div>
          <p className="text-sm font-semibold text-ink">
            Start with a 30-day free trial
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Explore your company workspace during your free trial.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          id="companyName"
          name="companyName"
          label="Company name"
          placeholder="Enter your company name"
          autoComplete="organization"
          onChange={clearFeedback}
          required
        />

        <AuthField
          id="email"
          name="email"
          label="Work email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          onChange={clearFeedback}
          required
        />

        <AuthPasswordField
          id="password"
          name="password"
          label="Create password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          minLength={8}
          hint="Use at least 8 characters."
          onChange={handlePasswordChange}
          required
        />

        <AuthPasswordField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          minLength={8}
          error={confirmPasswordError}
          onChange={handlePasswordChange}
          required
        />

        <label
          htmlFor="importDemoData"
          className="flex cursor-pointer items-start gap-3 rounded-md border border-hairline p-4 transition-colors hover:bg-surface-soft"
        >
          <input
            id="importDemoData"
            name="importDemoData"
            type="checkbox"
            checked={importDemoData}
            onChange={(event) => {
              setImportDemoData(event.target.checked);
              setFeedback(null);
            }}
            className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-primary"
          />

          <span>
            <span className="block text-sm font-semibold text-ink">
              Import demo data
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-muted">
              Start with sample products and inventory data to explore the
              workspace.
            </span>
          </span>
        </label>

        <AuthSubmitButton icon={<AuthArrowIcon />}>
          Create company account
        </AuthSubmitButton>
      </form>

      <AuthDivider />

      <AuthGoogleButton
        onClick={handleGoogleRegistration}
        label="Sign up with Google"
      />

      <p className="mt-7 text-center text-sm text-muted">
        Already have an account?
        <Link
          href="/login"
          className="ml-1 rounded-sm font-semibold text-primary transition-colors hover:text-primary-active"
        >
          Sign in
        </Link>
      </p>

      {feedback ? <AuthFeedback {...feedback} /> : null}
    </section>
  );
}

function TrialIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
