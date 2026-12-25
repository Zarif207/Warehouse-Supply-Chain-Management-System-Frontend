"use client";

import { Link2Off } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { FormError } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { Rules } from "@/components/form/Rules";
import { useDraft } from "@/components/form/useDraft";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/apiError";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { authErrorMessage } from "../../auth-errors";
import { AuthHeading } from "../../components/AuthHeading";
import { useResetPassword } from "../../services/auth.service.hooks";

const DIFFERENT = "The two passwords are different";

// Screen 2.5.
export function ResetPasswordSection() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const reset = useResetPassword();
  const draft = useDraft({ password: "", again: "" });
  const { password, again } = draft.values;

  const isDead =
    reset.error !== null && isApiError(reset.error) && reset.error.code === "INVALID_TOKEN";
  if (!token || isDead) {
    return (
      <DeadLink title={token ? "This link was used or is too old" : "This link is incomplete"} />
    );
  }

  // Shown as soon as the second typing goes another way than the first.
  const differs = again !== "" && !password.startsWith(again);
  const rules = [
    { label: "12 characters or more", isMet: password.length >= passwordMinLength },
    { label: "Typed the same twice", isMet: password !== "" && password === again },
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < passwordMinLength) {
      draft.setErrors({ password: `Use at least ${passwordMinLength} characters.` });
      return;
    }
    if (password !== again) {
      draft.setErrors({ again: DIFFERENT });
      return;
    }
    reset.mutate(
      { token, newPassword: password },
      {
        onSuccess: () => router.replace("/login?reset=1"),
        onError: (error) => draft.setFormError(authErrorMessage(error)),
      },
    );
  };

  return (
    <>
      <AuthHeading title="Choose a new password" />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <PasswordField
          label="New password"
          autoComplete="new-password"
          autoFocus
          maxLength={128}
          value={password}
          error={draft.errors.password}
          onChange={(value) => draft.set("password", value)}
        />
        <Rules rules={rules} />
        <PasswordField
          label="Type it again"
          autoComplete="new-password"
          maxLength={128}
          value={again}
          error={draft.errors.again ?? (differs ? DIFFERENT : undefined)}
          onChange={(value) => draft.set("again", value)}
        />
        <FormError message={draft.formError} />
        <BaseButton
          type="submit"
          size="lg"
          className="mt-2 w-full"
          isLoading={reset.isPending || reset.isSuccess}
        >
          Save and log in
        </BaseButton>
      </form>
    </>
  );
}

function DeadLink(props: { title: string }) {
  return (
    <>
      <span className="flex size-14 items-center justify-center rounded-full bg-picture-pink text-primary">
        <Link2Off className="size-6" aria-hidden="true" />
      </span>
      <AuthHeading title={props.title} line="Ask for a new one. It takes a minute." />
      <Button asChild size="lg" className="w-full">
        <Link href="/forgot-password">Get a new link</Link>
      </Button>
    </>
  );
}
