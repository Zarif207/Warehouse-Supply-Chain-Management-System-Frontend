"use client";

import type { LucideIcon } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/cn";

type TSwitchRowProps = {
  label: string;
  // Says what turning it on does.
  explanation: string;
  isOn: boolean;
  onChange: (isOn: boolean) => void;
  icon?: LucideIcon;
  disabled?: boolean;
};

// An on and off choice with its own explanation; the whole row is the switch (1.3).
export function SwitchRow(props: TSwitchRowProps) {
  const { label, explanation, isOn, onChange, icon: Icon, disabled } = props;
  const id = useId();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-labelledby={`${id}-label`}
      aria-describedby={`${id}-explanation`}
      disabled={disabled}
      onClick={() => onChange(!isOn)}
      className="flex w-full cursor-pointer items-center gap-3 rounded-md border border-hairline px-4 py-3 text-left disabled:cursor-not-allowed disabled:opacity-60"
    >
      {Icon ? <Icon className="size-5 shrink-0 text-muted" aria-hidden="true" /> : null}
      <span className="min-w-0 flex-1">
        <span id={`${id}-label`} className="block text-caption font-semibold">
          {label}
        </span>
        <span id={`${id}-explanation`} className="block text-body-sm text-muted">
          {explanation}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors motion-reduce:transition-none",
          isOn ? "bg-primary" : "bg-border-strong",
        )}
      >
        <span
          className={cn(
            "size-5 rounded-full bg-canvas transition-transform motion-reduce:transition-none",
            isOn && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}
