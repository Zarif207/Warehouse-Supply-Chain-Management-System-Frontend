"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { TextField } from "./FormField";

type TPasswordFieldProps = Omit<ComponentProps<typeof TextField>, "type" | "icon" | "end">;

// A password with its lock and the eye that shows what was typed.
export function PasswordField(props: TPasswordFieldProps) {
  const [isVisible, setVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <TextField
      {...props}
      type={isVisible ? "text" : "password"}
      icon={Lock}
      end={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-strong hover:text-ink"
        >
          <Icon className="size-5" aria-hidden="true" />
        </button>
      }
    />
  );
}
