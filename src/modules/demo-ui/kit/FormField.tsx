"use client";

import { CircleAlert } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

type TFieldAttributes = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
};

type TFormFieldProps = {
  label: string;
  // Read before typing, so it sits above the field and stays when an error appears.
  help?: string;
  error?: string;
  // Most fields are required. Mark the few that are not.
  isOptional?: boolean;
  className?: string;
  children: (field: TFieldAttributes) => ReactNode;
};

// Label, help, field, error, always in this order, and tied together for screen readers.
export function FormField(props: TFormFieldProps) {
  const { label, help, error, isOptional = false, className, children } = props;
  const id = useId();
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <div className="flex flex-col gap-0.5">
        <Label htmlFor={id}>
          {label}
          <ShowIf condition={isOptional}>
            <span className="font-normal text-muted"> (optional)</span>
          </ShowIf>
        </Label>
        <ShowIf condition={help !== undefined}>
          <p id={helpId} className="text-caption font-normal text-muted">
            {help}
          </p>
        </ShowIf>
      </div>
      {children({
        id,
        "aria-describedby": [helpId, errorId].filter(Boolean).join(" ") || undefined,
        "aria-invalid": error ? true : undefined,
      })}
      <FieldError id={errorId} className="flex items-start gap-1.5">
        {error ? (
          <>
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {error}
          </>
        ) : null}
      </FieldError>
    </div>
  );
}

type TTextFieldProps = Omit<ComponentProps<typeof Input>, "children"> &
  Pick<TFormFieldProps, "label" | "help" | "error" | "isOptional">;

export function TextField(props: TTextFieldProps) {
  const { label, help, error, isOptional, className, ...rest } = props;
  return (
    <FormField {...{ label, help, error, isOptional, className }}>
      {(field) => <Input {...field} {...rest} />}
    </FormField>
  );
}
