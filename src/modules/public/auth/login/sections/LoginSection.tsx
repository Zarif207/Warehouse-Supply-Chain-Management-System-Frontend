"use client";

import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FormError, TextField } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Checkbox } from "@/components/ui/checkbox";
import { isApiError } from "@/lib/apiError";
import { getHomeRoute, safeNextPath } from "@/modules/shared/session/home-route";
import { authErrorMessage } from "../../auth-errors";
import { AuthHeading } from "../../components/AuthHeading";
import { TextLink } from "../../components/TextLink";
import { pendingInvitationPath } from "../../invitation/pending-invitation";
import { readEmail, rememberEmail } from "../../pending-email";
import { useSignIn } from "../../services/auth.service.hooks";

type TLoginSectionProps = {
  // Shown above the form, for example after the password was changed.
  notice: string | null;
};

// Screen 2.3.
export function LoginSection(props: TLoginSectionProps) {
  const { notice } = props;
  const router = useRouter();
  const signIn = useSignIn();
  const draft = useDraft({ email: readEmail(), password: "" });
  const { email, password } = draft.values;
  const [rememberMe, setRememberMe] = useState(true);
  const [isUnconfirmed, setUnconfirmed] = useState(false);
  // Stays locked while the workspace opens.
  const isLeaving = signIn.isSuccess;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (signIn.isPending || isLeaving) return;
    setUnconfirmed(false);
    const address = email.trim();
    if (!address || !password) {
      draft.setErrors({
        ...(address ? {} : { email: "Enter your email." }),
        ...(password ? {} : { password: "Enter your password." }),
      });
      return;
    }
    signIn.mutate(
      { email: address, password, rememberMe },
      {
        onSuccess: (me) => {
          const next = safeNextPath(new URLSearchParams(window.location.search).get("next"));
          router.replace(next ?? pendingInvitationPath(me.user.email) ?? getHomeRoute(me));
        },
        onError: (error) => {
          if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") {
            rememberEmail(address);
            setUnconfirmed(true);
            return;
          }
          draft.setFormError(authErrorMessage(error));
        },
      },
    );
  };

  return (
    <>
      <AuthHeading title="Welcome back" line="Log in to your warehouse." />
      {notice ? (
        <p role="status" className="rounded-md bg-success-soft px-4 py-3 text-body-sm text-success">
          {notice}
        </p>
      ) : null}
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          autoFocus
          value={email}
          error={draft.errors.email}
          onChange={(value) => draft.set("email", value)}
        />
        <PasswordField
          label="Password"
          autoComplete="current-password"
          value={password}
          error={draft.errors.password}
          onChange={(value) => draft.set("password", value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2.5 text-body-sm">
            <Checkbox
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="accent-ink"
            />
            Keep me logged in
          </label>
          <span className="text-body-sm" onClickCapture={() => rememberEmail(email.trim())}>
            <TextLink href="/forgot-password">Forgot password?</TextLink>
          </span>
        </div>
        <FormError message={draft.formError} />
        {isUnconfirmed ? (
          <p
            role="alert"
            className="rounded-md bg-warning-soft px-4 py-3 text-body-sm text-warning"
          >
            Confirm your email first. <TextLink href="/verify-email">Send the link again</TextLink>
          </p>
        ) : null}
        <BaseButton
          type="submit"
          size="lg"
          className="w-full"
          isLoading={signIn.isPending || isLeaving}
        >
          Log in
        </BaseButton>
      </form>
      <p className="text-center text-body-sm text-muted">
        New to StockFlow? <TextLink href="/register-company">Start free trial</TextLink>
      </p>
    </>
  );
}
