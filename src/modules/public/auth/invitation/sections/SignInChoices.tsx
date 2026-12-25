"use client";

import { User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { FormError, TextField } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { Rules } from "@/components/form/Rules";
import { useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { isApiError } from "@/lib/apiError";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { isOwnDetail, signUpSchema } from "@/schemas/auth/sign-up.create.schema";
import { authErrorMessage } from "../../auth-errors";
import { rememberEmail } from "../../pending-email";
import { useSendVerificationEmail, useSignIn, useSignUp } from "../../services/auth.service.hooks";

type TStep = "choose" | "new" | "confirm" | "login";

// A person who is not signed in: ask first, then show the fields for their answer. The email is the
// invited one and cannot be changed.
export function SignInChoices(props: { email: string }) {
  const { email } = props;
  const [step, setStep] = useState<TStep>("choose");

  if (step === "new") {
    return (
      <NewPersonForm
        email={email}
        onDone={() => setStep("confirm")}
        onBack={() => setStep("choose")}
      />
    );
  }
  if (step === "confirm") return <ConfirmEmail email={email} onDone={() => setStep("login")} />;
  if (step === "login") {
    return (
      <LoginForm
        email={email}
        onUnconfirmed={() => setStep("confirm")}
        onBack={() => setStep("choose")}
      />
    );
  }
  return (
    <>
      <BaseButton size="lg" className="w-full" onClick={() => setStep("new")}>
        I am new here
      </BaseButton>
      <BaseButton size="lg" variant="secondary" className="w-full" onClick={() => setStep("login")}>
        I already have a login
      </BaseButton>
    </>
  );
}

export function NewPersonForm(props: { email: string; onDone: () => void; onBack: () => void }) {
  const { email, onDone, onBack } = props;
  const signUp = useSignUp();
  const draft = useDraft({ name: "", password: "" });
  const { name, password } = draft.values;
  const rules = [
    { label: "12 characters or more", isMet: password.length >= passwordMinLength },
    {
      label: "Not your name or email",
      isMet: password !== "" && !isOwnDetail(password, name, email),
    },
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = signUpSchema.safeParse({ name, email, password });
    if (!result.success) {
      const fields = z.flattenError(result.error).fieldErrors;
      draft.setErrors(
        Object.fromEntries(Object.entries(fields).map(([key, list]) => [key, list?.[0] ?? ""])),
      );
      return;
    }
    signUp.mutate(result.data, {
      onSuccess: () => {
        rememberEmail(email);
        onDone();
      },
      onError: (error) => draft.setFormError(authErrorMessage(error)),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <TextField
        label="Your name"
        icon={User}
        autoComplete="name"
        autoFocus
        maxLength={120}
        value={name}
        error={draft.errors.name}
        onChange={(value) => draft.set("name", value)}
      />
      <PasswordField
        label="Password"
        autoComplete="new-password"
        maxLength={128}
        value={password}
        error={draft.errors.password}
        onChange={(value) => draft.set("password", value)}
      />
      <Rules rules={rules} />
      <FormError message={draft.formError} />
      <BaseButton type="submit" size="lg" className="w-full" isLoading={signUp.isPending}>
        Create my account
      </BaseButton>
      <BaseButton variant="tertiary" size="sm" className="w-fit self-center" onClick={onBack}>
        Back
      </BaseButton>
    </form>
  );
}

export function ConfirmEmail(props: { email: string; onDone: () => void }) {
  const { email, onDone } = props;
  const send = useSendVerificationEmail();

  return (
    <>
      <p role="status" className="rounded-md bg-surface-soft px-4 py-3 text-body-sm">
        Confirm your email: open the link we sent to{" "}
        <strong className="wrap-anywhere">{email}</strong>, then come back here.
      </p>
      <BaseButton size="lg" className="w-full" onClick={onDone}>
        I have confirmed, log in
      </BaseButton>
      <BaseButton
        variant="tertiary"
        size="sm"
        className="w-fit self-center"
        isLoading={send.isPending}
        disabled={send.isSuccess}
        onClick={() => send.mutate(email)}
      >
        {send.isSuccess ? "Link sent again" : "Send the link again"}
      </BaseButton>
      <FormError message={send.isError ? authErrorMessage(send.error) : ""} />
    </>
  );
}

function LoginForm(props: { email: string; onUnconfirmed: () => void; onBack: () => void }) {
  const { email, onUnconfirmed, onBack } = props;
  const signIn = useSignIn();
  const draft = useDraft({ password: "" });
  const { password } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      draft.setErrors({ password: "Enter your password." });
      return;
    }
    signIn.mutate(
      { email, password, rememberMe: true },
      {
        onError: (error) => {
          if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") return onUnconfirmed();
          draft.setFormError(authErrorMessage(error));
        },
      },
    );
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <PasswordField
        label="Password"
        autoComplete="current-password"
        autoFocus
        value={password}
        error={draft.errors.password}
        onChange={(value) => draft.set("password", value)}
      />
      <FormError message={draft.formError} />
      <BaseButton
        type="submit"
        size="lg"
        className="w-full"
        isLoading={signIn.isPending || signIn.isSuccess}
      >
        Log in
      </BaseButton>
      <BaseButton variant="tertiary" size="sm" className="w-fit self-center" onClick={onBack}>
        Back
      </BaseButton>
    </form>
  );
}
