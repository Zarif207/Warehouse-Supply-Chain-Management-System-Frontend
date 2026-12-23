"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { isApiError } from "@/lib/apiError";
import {
  AuthFeedback,
  type AuthFeedbackProps,
} from "@/modules/public/auth/components/AuthFeedback";
import { AuthPasswordField } from "@/modules/public/auth/components/AuthPasswordField";
import { AuthSubmitButton } from "@/modules/public/auth/components/AuthSubmitButton";
import { useResetPassword } from "@/modules/public/auth/reset-password/services/reset-password.service.hooks";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { resetPasswordSchema } from "@/schemas/auth/password.reset.schema";

type TErrors = Partial<Record<"password" | "confirmPassword", string[]>>;

const linkMessage = "This reset link is not valid any more. Ask for a new one.";

export function ResetPasswordSection() {
  const [errors, setErrors] = useState<TErrors>({});
  const [feedback, setFeedback] = useState<AuthFeedbackProps | null>(null);
  const reset = useResetPassword();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = resetPasswordSchema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});

    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setFeedback({ variant: "error", message: linkMessage });
      return;
    }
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

  function clearErrors() {
    setErrors({});
    setFeedback(null);
  }

  return (
    <section aria-labelledby="reset-password-heading" className="w-full">
      <div className="mb-8">
        <p className="text-caption-sm font-semibold uppercase tracking-wider text-primary">
          Account recovery
        </p>
        <h1
          id="reset-password-heading"
          className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-3xl"
        >
          Choose a new password
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Your old password stops working, and you are signed out on every device.
        </p>
      </div>

      {reset.isSuccess ? (
        <AuthFeedback variant="success" message="Your password is changed. You can sign in now." />
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <AuthPasswordField
            id="password"
            name="password"
            label="New password"
            autoComplete="new-password"
            hint={`Use at least ${passwordMinLength} characters.`}
            error={errors.password?.[0]}
            onChange={clearErrors}
            required
          />
          <AuthPasswordField
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm new password"
            autoComplete="new-password"
            error={errors.confirmPassword?.[0]}
            onChange={clearErrors}
            required
          />
          <AuthSubmitButton loading={reset.isPending}>Save new password</AuthSubmitButton>
        </form>
      )}

      {feedback ? <AuthFeedback {...feedback} /> : null}

      <div className="mt-8 flex justify-center gap-6 text-sm font-semibold text-ink">
        <Link href="/login" className="rounded-sm transition-colors hover:text-primary">
          Go to sign in
        </Link>
        {reset.isSuccess ? null : (
          <Link href="/forgot-password" className="rounded-sm transition-colors hover:text-primary">
            Ask for a new link
          </Link>
        )}
      </div>
    </section>
  );
}
