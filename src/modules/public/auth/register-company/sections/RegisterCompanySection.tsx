"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { AuthArrowIcon } from "@/modules/public/auth/components/AuthArrowIcon";
import { AuthDivider } from "@/modules/public/auth/components/AuthDivider";
import {
  AuthFeedback,
  type AuthFeedbackProps,
} from "@/modules/public/auth/components/AuthFeedback";
import { AuthField } from "@/modules/public/auth/components/AuthField";
import { AuthGoogleButton } from "@/modules/public/auth/components/AuthGoogleButton";
import { AuthPasswordField } from "@/modules/public/auth/components/AuthPasswordField";
import { AuthSubmitButton } from "@/modules/public/auth/components/AuthSubmitButton";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import { useSignUp } from "@/modules/public/auth/register-company/services/register-company.service.hooks";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { signUpSchema } from "@/schemas/auth/sign-up.create.schema";

type TErrors = Partial<Record<"name" | "email" | "password" | "confirmPassword", string[]>>;

// Creates the user account. The company comes after the first sign-in, so it is not asked for here.
export function RegisterCompanySection() {
  const [errors, setErrors] = useState<TErrors>({});
  const [feedback, setFeedback] = useState<AuthFeedbackProps | null>(null);
  const signUp = useSignUp();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = signUpSchema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});

    const { name, email, password } = result.data;
    signUp.mutate(
      { name, email, password },
      { onError: (error) => setFeedback({ variant: "error", message: error.message }) },
    );
  }

  function handleGoogleRegistration() {
    setFeedback({
      variant: "info",
      message: AUTH_MESSAGES.googleRegistrationUnavailable,
    });
  }

  function clearErrors() {
    setErrors({});
    setFeedback(null);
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
          Create your account
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Confirm your email and sign in. Your company workspace is the next step.
        </p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-md border border-hairline bg-surface-soft p-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-canvas text-primary">
          <TrialIcon />
        </div>

        <div>
          <p className="text-sm font-semibold text-ink">Start with a 30-day free trial</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Explore your company workspace during your free trial.
          </p>
        </div>
      </div>

      {signUp.isSuccess ? (
        <AuthFeedback
          variant="success"
          title="Check your email"
          message={AUTH_MESSAGES.checkEmail}
        />
      ) : (
        <>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <AuthField
              id="name"
              name="name"
              label="Your name"
              placeholder="Enter your full name"
              autoComplete="name"
              maxLength={120}
              error={errors.name?.[0]}
              onChange={clearErrors}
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
              error={errors.email?.[0]}
              onChange={clearErrors}
              required
            />

            <AuthPasswordField
              id="password"
              name="password"
              label="Create password"
              placeholder={`At least ${passwordMinLength} characters`}
              autoComplete="new-password"
              hint={`Use at least ${passwordMinLength} characters.`}
              error={errors.password?.[0]}
              onChange={clearErrors}
              required
            />

            <AuthPasswordField
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              error={errors.confirmPassword?.[0]}
              onChange={clearErrors}
              required
            />

            <AuthSubmitButton icon={<AuthArrowIcon />} loading={signUp.isPending}>
              Create account
            </AuthSubmitButton>
          </form>

          <AuthDivider />

          <AuthGoogleButton onClick={handleGoogleRegistration} label="Sign up with Google" />
        </>
      )}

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
