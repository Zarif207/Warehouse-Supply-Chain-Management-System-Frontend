import { type FormEvent, useState } from "react";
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
import type { TWarehouseFormValues } from "../warehouses.types";

type TWarehouseFormDialogProps = {
  open: boolean;
  saving: boolean;
  // Field messages from the backend (422), keyed like the form fields.
  serverErrors: Record<string, string>;
  onSave: (values: TWarehouseFormValues) => void;
  onClose: () => void;
};

export function WarehouseFormDialog(props: TWarehouseFormDialogProps) {
  const { open, saving, serverErrors, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add warehouse</DialogTitle>
          <DialogDescription>
            You add zones, racks and shelves on the warehouse page after you save it.
          </DialogDescription>
        </DialogHeader>
        <WarehouseForm
          saving={saving}
          serverErrors={serverErrors}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TDraft = TWarehouseFormValues;
type TErrors = Partial<Record<keyof TDraft, string>>;

type TWarehouseFormProps = {
  saving: boolean;
  serverErrors: Record<string, string>;
  onSave: (values: TWarehouseFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function WarehouseForm(props: TWarehouseFormProps) {
  const { saving, serverErrors, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>({ name: "", code: "", city: "", address: "" });
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      code: draft.code.trim().toUpperCase(),
      city: draft.city.trim(),
      address: draft.address.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="warehouse"
        name="name"
        placeholder="Dhaka Main"
        label="Warehouse name"
        value={draft.name}
        error={errors.name ?? serverErrors.name}
        onChange={setField}
      />
      <TextField
        idPrefix="warehouse"
        name="code"
        placeholder="DHK"
        label="Code"
        hint="A short unique code, for example DHK."
        value={draft.code}
        error={errors.code ?? serverErrors.code}
        onChange={setField}
      />
      <TextField
        idPrefix="warehouse"
        name="city"
        placeholder="Dhaka"
        label="City"
        value={draft.city}
        error={errors.city ?? serverErrors.city}
        onChange={setField}
      />
      <TextField
        idPrefix="warehouse"
        name="address"
        placeholder="Plot 12, Tejgaon Industrial Area"
        label="Address"
        value={draft.address}
        error={errors.address ?? serverErrors.address}
        onChange={setField}
      />
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Add warehouse
        </Button>
      </DialogFooter>
    </form>
  );
}

function validate(draft: TDraft) {
  const errors: TErrors = {};
  if (!draft.name.trim()) errors.name = "Enter the warehouse name.";
  if (!draft.code.trim()) errors.code = "Enter a short code.";
  if (!draft.city.trim()) errors.city = "Enter the city.";
  if (!draft.address.trim()) errors.address = "Enter the address.";
  return errors;
}
