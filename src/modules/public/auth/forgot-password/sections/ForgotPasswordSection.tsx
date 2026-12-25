"use client";

import { ArrowLeft, Mail, MailCheck } from "lucide-react";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { FormError, TextField } from "@/components/form/FormField";
import { useDraft } from "@/components/form/useDraft";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { authErrorMessage } from "../../auth-errors";
import { AuthHeading } from "../../components/AuthHeading";
import { readEmail, rememberEmail } from "../../pending-email";
import { useRequestPasswordReset } from "../../services/auth.service.hooks";
import { useCountdown } from "../../useCountdown";

const WAIT_SECONDS = 30;
const neverChanges = () => () => {};

// Screen 2.4. The answer is the same for known and unknown addresses.
export function ForgotPasswordSection() {
  // The email typed on the log in page is filled in.
  const startEmail = useSyncExternalStore(neverChanges, readEmail, () => "");
  return <ForgotPasswordForm key={startEmail} startEmail={startEmail} />;
}

function ForgotPasswordForm(props: { startEmail: string }) {
  const request = useRequestPasswordReset();
  const draft = useDraft({ email: props.startEmail });
  const { email } = draft.values;
  const [sentTo, setSentTo] = useState("");
  const wait = useCountdown(WAIT_SECONDS, false);

  const send = (address: string) => {
    draft.setFormError("");
    request.mutate(address, {
      onSuccess: () => {
        setSentTo(address);
        wait.restart();
      },
      onError: (error) => draft.setFormError(authErrorMessage(error)),
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (!address) {
      draft.setErrors({ email: "Enter your email." });
      return;
    }
    rememberEmail(address);
    send(address);
  };

  return (
    <SmoothResizeWrapper>
      <div className="flex flex-col gap-6">
        {sentTo ? (
          <>
            <span className="flex size-14 items-center justify-center rounded-full bg-picture-pink text-primary">
              <MailCheck className="size-6" aria-hidden="true" />
            </span>
            <AuthHeading
              title="Check your email"
              line={`If ${sentTo} has an account, the link is on its way. It works once, for one hour.`}
            />
            <FormError message={draft.formError} />
            <BaseButton
              variant="secondary"
              size="lg"
              className="w-full"
              disabled={wait.left > 0}
              isLoading={request.isPending}
              onClick={() => send(sentTo)}
            >
              {wait.left > 0 ? `Send again in ${wait.left} s` : "Send again"}
            </BaseButton>
          </>
        ) : (
          <>
            <AuthHeading
              title="Forgot your password?"
              line="Type your email. We send a link to choose a new one."
            />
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
              <FormError message={draft.formError} />
              <BaseButton type="submit" size="lg" className="w-full" isLoading={request.isPending}>
                Send the link
              </BaseButton>
            </form>
          </>
        )}
        <Link
          href="/login"
          className="mx-auto flex items-center gap-2 rounded-full px-3 py-1 text-title-sm hover:underline"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
          Back to log in
        </Link>
      </div>
    </SmoothResizeWrapper>
  );
}
