import { type FormEvent, type ReactNode, useState } from "react";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isWholeNumberAtLeast } from "@/lib/validation";
import type { TZone } from "../warehouses.types";

// The three small dialogs of the structure screen: add a zone, add a rack, add shelves.
export const maxShelvesAtOnce = 50;

type TDialogShellProps = {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  children: ReactNode;
};

function DialogShell(props: TDialogShellProps) {
  const { open, title, description, onClose, children } = props;
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

type TAddZoneDialogProps = {
  open: boolean;
  saving: boolean;
  serverError?: string;
  onSave: (name: string) => void;
  onClose: () => void;
};

export function AddZoneDialog(props: TAddZoneDialogProps) {
  const { open, saving, serverError, onSave, onClose } = props;
  return (
    <DialogShell
      open={open}
      title="Add zone"
      description="A zone is an area of the warehouse, such as a cold room."
      onClose={onClose}
    >
      <SingleFieldForm
        idPrefix="zone"
        label="Zone name"
        submitLabel="Add zone"
        saving={saving}
        serverError={serverError}
        validate={(value) => (value ? undefined : "Enter the zone name.")}
        onSave={onSave}
        onCancel={onClose}
      />
    </DialogShell>
  );
}

type TAddRackDialogProps = {
  // The zone that receives the rack, or null when closed.
  zone: TZone | null;
  saving: boolean;
  serverError?: string;
  onSave: (code: string) => void;
  onClose: () => void;
};

export function AddRackDialog(props: TAddRackDialogProps) {
  const { zone, saving, serverError, onSave, onClose } = props;
  return (
    <DialogShell
      open={zone !== null}
      title={`Add rack to ${zone?.name ?? ""}`}
      description="A rack holds shelves. Use a short code, such as A-03."
      onClose={onClose}
    >
      <SingleFieldForm
        idPrefix="rack"
        label="Rack code"
        submitLabel="Add rack"
        saving={saving}
        serverError={serverError}
        validate={(value) => (value ? undefined : "Enter the rack code.")}
        onSave={onSave}
        onCancel={onClose}
      />
    </DialogShell>
  );
}

type TAddShelvesDialogProps = {
  // The rack code that receives the shelves, or null when closed.
  rackCode: string | null;
  saving: boolean;
  serverError?: string;
  onSave: (count: number) => void;
  onClose: () => void;
};

export function AddShelvesDialog(props: TAddShelvesDialogProps) {
  const { rackCode, saving, serverError, onSave, onClose } = props;
  return (
    <DialogShell
      open={rackCode !== null}
      title={`Add shelves to ${rackCode ?? ""}`}
      description="New shelves get the next codes in this rack and start empty."
      onClose={onClose}
    >
      <SingleFieldForm
        idPrefix="shelves"
        label="How many shelves?"
        submitLabel="Add shelves"
        type="number"
        initialValue="1"
        saving={saving}
        serverError={serverError}
        validate={(value) =>
          isWholeNumberAtLeast(value, 1) && Number(value) <= maxShelvesAtOnce
            ? undefined
            : `Enter a whole number from 1 to ${maxShelvesAtOnce}.`
        }
        onSave={(value) => onSave(Number(value))}
        onCancel={onClose}
      />
    </DialogShell>
  );
}

type TSingleFieldFormProps = {
  idPrefix: string;
  label: string;
  submitLabel: string;
  type?: "text" | "number";
  initialValue?: string;
  saving: boolean;
  // A message the backend sent back for this field.
  serverError?: string;
  // Returns an error message, or nothing when the value is fine.
  validate: (value: string) => string | undefined;
  onSave: (value: string) => void;
  onCancel: () => void;
};

// Lives inside the dialog content, so it starts fresh every time the dialog opens.
function SingleFieldForm(props: TSingleFieldFormProps) {
  const {
    idPrefix,
    label,
    submitLabel,
    type = "text",
    initialValue = "",
    saving,
    serverError,
    validate,
    onSave,
    onCancel,
  } = props;
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = validate(value.trim());
    setError(message);
    if (!message) onSave(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix={idPrefix}
        name="value"
        type={type}
        label={label}
        value={value}
        error={error ?? serverError}
        onChange={(_, next) => setValue(next)}
      />
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  );
}
