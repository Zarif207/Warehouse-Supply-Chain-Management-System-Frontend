import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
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
};

export function LimitsDialog(props: TLimitsDialogProps) {
  const { open, title, description, fields, values, onSave, isSaving, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <LimitsForm
          fields={fields}
          values={values}
          onSave={onSave}
          isSaving={isSaving}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TLimitsFormProps = {
  fields: TLimitField[];
  values: TLimitValues;
  onSave: (values: TLimitValues) => void;
  isSaving: boolean;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function LimitsForm(props: TLimitsFormProps) {
  const { fields, values, onSave, isSaving, onCancel } = props;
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
        const error = errors[field.name];
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <Label htmlFor={`limit-${field.name}`}>{field.label}</Label>
            <Input
              id={`limit-${field.name}`}
              type="number"
              inputMode="numeric"
              min={field.min}
              value={draft[field.name]}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `limit-${field.name}-error` : undefined}
              onChange={(event) =>
                setDraft((current) => ({ ...current, [field.name]: event.target.value }))
              }
            />
            <FieldError id={`limit-${field.name}-error`}>{error}</FieldError>
          </div>
        );
      })}
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function validate(fields: TLimitField[], draft: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const raw = draft[field.name].trim();
    const value = Number(raw);
    if (raw === "" || !Number.isInteger(value) || value < field.min) {
      errors[field.name] = `Enter a whole number of at least ${field.min}.`;
    }
  }
  return errors;
}
