import type { InputHTMLAttributes, ReactNode } from "react";

export type AuthFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  trailing?: ReactNode;
  hint?: string;
  error?: string;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "name" | "type" | "className"
>;

export function AuthField(props: AuthFieldProps) {
  const {
    id,
    name,
    label,
    type = "text",
    trailing,
    hint,
    error,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    ...inputProps
  } = props;

  const describedBy = [
    ariaDescribedBy,
    hint ? `${id}-hint` : undefined,
    error ? `${id}-error` : undefined,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className="w-full space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {inputProps.required ? (
          <span className="ml-1 text-primary" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <div
        className="auth-field-control flex h-14 w-full items-center gap-3 rounded-md border border-hairline px-4 transition-colors"
        data-invalid={error ? "true" : undefined}
      >
        <input
          {...inputProps}
          id={id}
          name={name}
          type={type}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalid}
          className="auth-field-input h-full min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted"
        />

        {trailing ? <div className="flex shrink-0 items-center">{trailing}</div> : null}
      </div>

      {hint ? (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs leading-relaxed text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
