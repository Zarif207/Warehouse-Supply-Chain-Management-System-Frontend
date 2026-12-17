"use client";

import { useState } from "react";
import { AuthField, type AuthFieldProps } from "@/modules/public/auth/components/AuthField";

type AuthPasswordFieldProps = Omit<AuthFieldProps, "type" | "trailing"> & {
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
};

export function AuthPasswordField({
  showPasswordLabel = "Show password",
  hidePasswordLabel = "Hide password",
  ...fieldProps
}: AuthPasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <AuthField
      {...fieldProps}
      type={isVisible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? hidePasswordLabel : showPasswordLabel}
          aria-controls={fieldProps.id}
          aria-pressed={isVisible}
          className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-primary"
        >
          {isVisible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      }
    />
  );
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6 0 9.5 7 9.5 7a15 15 0 0 1-3.1 3.8" />
      <path d="M6.2 6.2C3.9 7.7 2.5 12 2.5 12s3.5 7 9.5 7c1.2 0 2.3-.3 3.3-.7" />
    </svg>
  );
}
