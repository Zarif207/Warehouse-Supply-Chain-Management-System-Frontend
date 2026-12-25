import type { ComponentProps, ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";

type TChoiceProps = Omit<ComponentProps<"input">, "type"> & {
  type: "checkbox" | "radio";
  label: ReactNode;
  detail?: ReactNode;
  // A box around the option, for a decision that needs a description. Leave it out in long lists.
  isBoxed?: boolean;
};

// The whole row is the label, so a click anywhere in it selects the option.
export function Choice(props: TChoiceProps) {
  const { label, detail, isBoxed = false, className, disabled, ...rest } = props;
  return (
    <label
      className={cn(
        "flex min-h-10 items-center gap-3",
        disabled ? "cursor-not-allowed text-muted-soft" : "cursor-pointer",
        isBoxed &&
          "rounded-md border border-hairline px-4 py-3 has-checked:border-ink has-checked:bg-surface-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink",
        className,
      )}
    >
      <input
        disabled={disabled}
        className={cn("size-5 shrink-0 accent-primary", isBoxed && "outline-none")}
        {...rest}
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-title-sm">{label}</span>
        <ShowIf condition={detail !== undefined}>
          <span className={cn("text-body-sm", !disabled && "text-muted")}>{detail}</span>
        </ShowIf>
      </span>
    </label>
  );
}

// For a setting that applies at once, without a Save button.
export function Switch(props: Omit<ComponentProps<"input">, "type"> & { label: string }) {
  const { label, ...rest } = props;
  return (
    <label className="flex min-h-10 cursor-pointer items-center justify-between gap-4 has-disabled:cursor-not-allowed has-disabled:text-muted-soft">
      <span className="text-title-sm">{label}</span>
      <input type="checkbox" role="switch" className="peer sr-only" {...rest} />
      <span
        aria-hidden="true"
        className="flex h-7 w-12 shrink-0 rounded-full bg-field-border p-0.5 transition-colors peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-disabled:opacity-50 peer-checked:*:translate-x-5"
      >
        <span className="size-6 rounded-full bg-on-primary transition-transform motion-reduce:transition-none" />
      </span>
    </label>
  );
}
