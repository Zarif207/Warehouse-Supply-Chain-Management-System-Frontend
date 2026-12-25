"use client";

import type { LucideIcon } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { fieldStyles } from "@/components/ui/field-styles";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

export type TFieldAttributes = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
};

type TFormFieldProps = {
  label: string;
  // Below the field; an error takes its place.
  hint?: ReactNode;
  error?: string;
  // Most fields are required. Mark the few that are not.
  isOptional?: boolean;
  className?: string;
  children: (field: TFieldAttributes) => ReactNode;
};

// Label, field, hint or error, tied together for screen readers (UI-07).
export function FormField(props: TFormFieldProps) {
  const { label, hint, error, isOptional = false, className, children } = props;
  const id = useId();
  const noteId = error || hint ? `${id}-note` : undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <Label htmlFor={id} className="font-semibold text-ink">
        {label}
        {isOptional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </Label>
      {children({ id, "aria-describedby": noteId, "aria-invalid": error ? true : undefined })}
      <SmoothResizeWrapper>
        {error ? (
          <p id={noteId} role="alert" className="text-body-sm text-error-strong">
            {error}
          </p>
        ) : hint ? (
          <p id={noteId} className="text-body-sm text-muted">
            {hint}
          </p>
        ) : null}
      </SmoothResizeWrapper>
    </div>
  );
}

type TTextFieldProps = Omit<ComponentProps<typeof Input>, "children" | "prefix" | "onChange"> &
  Pick<TFormFieldProps, "label" | "hint" | "error" | "isOptional"> & {
    onChange: (value: string) => void;
    // A unit inside the field: "BDT" at the left, "pieces" at the right.
    unit?: string;
    unitAfter?: string;
    icon?: LucideIcon;
    // A small button at the right, such as the eye of a password.
    end?: ReactNode;
  };

export function TextField(props: TTextFieldProps) {
  const { label, hint, error, isOptional, className, onChange, unit, unitAfter, ...more } = props;
  const { icon: Icon, end, ...rest } = more;

  return (
    <FormField {...{ label, hint, error, isOptional, className }}>
      {(field) =>
        unit || unitAfter || Icon || end ? (
          <div
            className={cn(
              fieldStyles,
              "flex h-field cursor-text items-center gap-2.5 focus-within:border-ink focus-within:ring-1 focus-within:ring-ink",
              field["aria-invalid"] && "border-error ring-1 ring-error",
              end && "pr-2",
            )}
          >
            {Icon ? <Icon className="size-5 shrink-0 text-muted" aria-hidden="true" /> : null}
            {unit ? <span className="text-muted">{unit}</span> : null}
            <input
              {...field}
              {...rest}
              onChange={(event) => onChange(event.target.value)}
              className="h-full min-w-0 flex-1 bg-transparent tabular-nums outline-none focus-visible:outline-none"
            />
            {unitAfter ? <span className="text-body-sm text-muted">{unitAfter}</span> : null}
            {end}
          </div>
        ) : (
          <Input {...field} {...rest} onChange={(event) => onChange(event.target.value)} />
        )
      }
    </FormField>
  );
}

// At most two fields in one row; one per row on a phone (R2).
export function FieldRow(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", className)} {...rest} />;
}

// The message for a failure that belongs to no single field.
export function FormError(props: { message: string }) {
  const { message } = props;
  return (
    <SmoothResizeWrapper>
      {message ? (
        <p role="alert" className="rounded-sm bg-error-soft px-4 py-3 text-body-sm text-error-strong">
          {message}
        </p>
      ) : null}
    </SmoothResizeWrapper>
  );
}
