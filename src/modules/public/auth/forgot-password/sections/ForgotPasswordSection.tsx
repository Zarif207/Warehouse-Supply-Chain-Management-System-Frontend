"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AuthFeedback,
  type AuthFeedbackProps,
} from "@/modules/public/auth/components/AuthFeedback";
import { AuthField } from "@/modules/public/auth/components/AuthField";
import { AuthSubmitButton } from "@/modules/public/auth/components/AuthSubmitButton";
import { useRequestPasswordReset } from "@/modules/public/auth/forgot-password/services/forgot-password.service.hooks";

export function ForgotPasswordSection() {
  const [feedback, setFeedback] = useState<AuthFeedbackProps | null>(null);
  const reset = useRequestPasswordReset();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    reset.mutate(email, {
      onSuccess: () =>
        setFeedback({
          variant: "success",
          message: "If that email has an account, a reset link is on its way.",
        }),
      onError: (error) => setFeedback({ variant: "error", message: error.message }),
    });
  }

  return (
    <section aria-labelledby="forgot-password-heading" className="w-full">
      <div className="mb-8">
        <div className="mb-6 flex size-12 items-center justify-center rounded-full bg-surface-soft text-primary">
          <MailIcon />
        </div>

        <p className="text-caption-sm font-semibold uppercase tracking-wider text-primary">
          Account recovery
        </p>

        <h1
          id="forgot-password-heading"
          className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-3xl"
        >
          Forgot your password?
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          No worries. Enter your registered work email address and we&apos;ll help you recover
          access to your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <AuthField
          id="email"
          name="email"
          label="Work email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          onChange={() => setFeedback(null)}
          required
        />

        <AuthSubmitButton loading={reset.isPending}>Continue</AuthSubmitButton>
      </form>

      {feedback ? <AuthFeedback {...feedback} /> : null}

      <Link
        href="/login"
        className="mt-8 flex items-center justify-center gap-2 rounded-sm text-sm font-semibold text-ink transition-colors hover:text-primary"
      >
        <span aria-hidden="true">&larr;</span>
        Back to sign in
      </Link>
    </section>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
