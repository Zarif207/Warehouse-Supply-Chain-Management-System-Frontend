"use client";

import { Mail, User } from "lucide-react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { z } from "zod";
import { FormError, TextField } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { Rules } from "@/components/form/Rules";
import { useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { isOwnDetail, signUpSchema } from "@/schemas/auth/sign-up.create.schema";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { authErrorMessage } from "../../auth-errors";
import { AuthHeading } from "../../components/AuthHeading";
import { TextLink } from "../../components/TextLink";
import { rememberEmail } from "../../pending-email";
import { useSignUp } from "../../services/auth.service.hooks";

// Screen 2.1. It creates the person; the company is asked for once, after the email is confirmed.
export function SignUpSection() {
  const router = useRouter();
  const signUp = useSignUp();
  const draft = useDraft({ name: "", email: "", password: "" });
  const { name, email, password } = draft.values;
  const rules = [
    { label: "12 characters or more", isMet: password.length >= passwordMinLength },
    {
      label: "Not your name or email",
      isMet: password !== "" && !isOwnDetail(password, name, email),
    },
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = signUpSchema.safeParse(draft.values);
    if (!result.success) {
      const fields = z.flattenError(result.error).fieldErrors;
      draft.setErrors(
        Object.fromEntries(Object.entries(fields).map(([key, list]) => [key, list?.[0] ?? ""])),
      );
      return;
    }
    signUp.mutate(result.data, {
      onSuccess: () => {
        rememberEmail(result.data.email);
        router.push("/verify-email");
      },
      onError: (error) => draft.setFormError(authErrorMessage(error)),
    });
  };

  return (
    <>
      <AuthHeading title="Know your stock from day one" line="Your trial is free for 30 days." />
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
        <TextField
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          value={email}
          error={draft.errors.email}
          onChange={(value) => draft.set("email", value)}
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
      </form>
      <p className="text-center text-body-sm text-muted">
        Already have an account? <TextLink href="/login">Log in</TextLink>
      </p>
    </>
  );
}
