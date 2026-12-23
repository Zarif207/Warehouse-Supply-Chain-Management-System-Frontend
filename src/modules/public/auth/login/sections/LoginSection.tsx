"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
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
import { useSignIn } from "@/modules/public/auth/login/services/login.service.hooks";
import { getHomeRoute, safeNextPath } from "@/modules/shared/session/home-route";

export function LoginSection() {
  const [feedback, setFeedback] = useState<AuthFeedbackProps | null>(null);
  const router = useRouter();
  const signIn = useSignIn();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    signIn.mutate(
      { email: String(form.get("email") ?? ""), password: String(form.get("password") ?? "") },
      {
        onSuccess: (me) => {
          const next = safeNextPath(new URLSearchParams(window.location.search).get("next"));
          const home = getHomeRoute(me);
          if (home === "/login") setFeedback({ variant: "info", message: AUTH_MESSAGES.noCompany });
          else router.replace(next ?? home);
        },
        onError: (error) => setFeedback({ variant: "error", message: error.message }),
      },
    );
  }

  function clearFeedback() {
    if (feedback) {
      setFeedback(null);
    }
  }

  function handleGoogleSignIn() {
    setFeedback({
      variant: "info",
      message: AUTH_MESSAGES.googleUnavailable,
    });
  }

  return (
    <section aria-labelledby="login-heading" className="w-full">
      <div className="mb-8">
        <p className="text-caption-sm font-semibold uppercase tracking-wider text-primary">
          Welcome back
        </p>

        <h1
          id="login-heading"
          className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl"
        >
          Sign in to your workspace
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Enter your account details to access your inventory, purchasing and warehouse operations.
        </p>
      </div>

      <Suspense fallback={null}>
        <EmailLinkNotice />
      </Suspense>

      <form onSubmit={handleSubmit} className="space-y-5">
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
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          onChange={clearFeedback}
          required
        />

        <div className="-mt-1 flex justify-end">
          <Link
            href="/forgot-password"
            className="rounded-sm text-sm font-semibold text-primary transition-colors hover:text-primary-active"
          >
            Forgot password?
          </Link>
        </div>

        <AuthSubmitButton icon={<AuthArrowIcon />} loading={signIn.isPending}>
          Sign in
        </AuthSubmitButton>
      </form>

      <AuthDivider />

      <AuthGoogleButton onClick={handleGoogleSignIn} />

      <p className="mt-8 text-center text-sm text-muted">
        New to StockFlow?
        <Link
          href="/register-company"
          className="ml-1 rounded-sm font-semibold text-primary transition-colors hover:text-primary-active"
        >
          Create your company account
        </Link>
      </p>

      {feedback ? <AuthFeedback {...feedback} /> : null}
    </section>
  );
}

// The confirmation email returns here with `?verified=1`, plus `&error=` when the link is too old.
function EmailLinkNotice() {
  const searchParams = useSearchParams();
  if (!searchParams.has("verified")) return null;
  const failed = searchParams.has("error");
  return (
    <div className="-mt-3 mb-6">
      <AuthFeedback
        variant={failed ? "error" : "success"}
        message={failed ? AUTH_MESSAGES.emailLinkInvalid : AUTH_MESSAGES.emailConfirmed}
      />
    </div>
  );
}
