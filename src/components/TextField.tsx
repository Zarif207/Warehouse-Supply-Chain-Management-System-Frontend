import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TTextFieldProps<TName extends string> = {
  // Prefix keeps ids unique when two forms exist on one page.
  idPrefix: string;
  name: TName;
  label: string;
  value: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  type?: "text" | "number" | "email" | "tel";
  onChange: (name: TName, value: string) => void;
};

export function TextField<TName extends string>(props: TTextFieldProps<TName>) {
  const { idPrefix, name, label, value, error, hint, placeholder, type = "text", onChange } = props;
  const id = `${idPrefix}-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        inputMode={type === "number" ? "decimal" : undefined}
        value={value}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(name, event.target.value)}
      />
      {hint && !error && (
        <span id={`${id}-hint`} className="text-body-sm text-muted">
          {hint}
        </span>
      )}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
