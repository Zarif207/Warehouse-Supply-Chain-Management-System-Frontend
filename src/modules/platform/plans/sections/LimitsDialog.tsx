import { type FormEvent, useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type TLimitField = {
  name: string;
  label: string;
  min: number;
  // A price: up to two decimals. Other fields are whole numbers.
  isMoney?: boolean;
};

export type TLimitValues = Record<string, number>;

type TLimitsDialogProps = {
  open: boolean;
  title: string;
  description: string;
  fields: TLimitField[];
  values: TLimitValues;
  onSave: (values: TLimitValues) => void;
  isSaving: boolean;
  onClose: () => void;
  saveLabel?: string;
  // Why the server refused the last save.
  error?: string;
};

export function LimitsDialog(props: TLimitsDialogProps) {
  const { open, title, description, onClose, ...form } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <LimitsForm {...form} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TLimitsFormProps = Pick<
  TLimitsDialogProps,
  "fields" | "values" | "onSave" | "isSaving" | "saveLabel" | "error"
> & { onCancel: () => void };

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function LimitsForm(props: TLimitsFormProps) {
  const { fields, values, onSave, isSaving, saveLabel = "Save", error, onCancel } = props;
  const [draft, setDraft] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.name, String(values[field.name] ?? "")])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(fields, draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave(Object.fromEntries(fields.map((field) => [field.name, Number(draft[field.name])])));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {fields.map((field) => {
        const fieldError = errors[field.name];
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <Label htmlFor={`limit-${field.name}`}>{field.label}</Label>
            <Input
              placeholder="0"
              id={`limit-${field.name}`}
              type="number"
              inputMode={field.isMoney ? "decimal" : "numeric"}
              min={field.min}
              value={draft[field.name]}
              aria-invalid={fieldError ? true : undefined}
              aria-describedby={fieldError ? `limit-${field.name}-error` : undefined}
              onChange={(event) =>
                setDraft((current) => ({ ...current, [field.name]: event.target.value }))
              }
            />
            <SmoothResizeWrapper>
              <FieldError id={`limit-${field.name}-error`}>{fieldError}</FieldError>
            </SmoothResizeWrapper>
          </div>
        );
      })}
      <SmoothResizeWrapper>
        <FieldError>{error}</FieldError>
      </SmoothResizeWrapper>
      <DialogFooter>
        <BaseButton variant="secondary" disabled={isSaving} onClick={onCancel}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={isSaving}>
          {saveLabel}
        </BaseButton>
      </DialogFooter>
    </form>
  );
}

function validate(fields: TLimitField[], draft: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const raw = draft[field.name].trim();
    const value = Number(raw);
    const isShaped = field.isMoney ? /^\d+(\.\d{1,2})?$/.test(raw) : Number.isInteger(value);
    if (raw === "" || !isShaped || value < field.min) {
      errors[field.name] = field.isMoney
        ? "Enter a price such as 500 or 499.50."
        : `Enter a whole number of at least ${field.min}.`;
    }
  }
  return errors;
}
