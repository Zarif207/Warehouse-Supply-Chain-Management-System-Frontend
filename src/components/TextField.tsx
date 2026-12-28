import { cn } from "@/lib/cn";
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
  labelLeft?: boolean;
  placeholder?: string;
  type?: "text" | "number" | "email" | "tel";
  onChange: (name: TName, value: string) => void;
};

export function TextField<TName extends string>(props: TTextFieldProps<TName>) {
  const {
    idPrefix,
    name,
    label,
    value,
    error,
    hint,
    placeholder,
    type = "text",
    onChange,
    labelLeft = false,
  } = props;
  const id = `${idPrefix}-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        labelLeft && "sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-x-4",
      )}
    >
      <Label htmlFor={id} className={labelLeft ? "sm:pt-3" : undefined}>
        {label}
      </Label>
      <div className="flex min-w-0 flex-col gap-1">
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
    </div>
  );
}
