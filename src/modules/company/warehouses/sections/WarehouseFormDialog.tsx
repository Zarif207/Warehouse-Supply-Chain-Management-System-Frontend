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
  existingNames: string[];
  onSave: (values: TWarehouseFormValues) => void;
  onClose: () => void;
};

export function WarehouseFormDialog(props: TWarehouseFormDialogProps) {
  const { open, existingNames, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add warehouse</DialogTitle>
          <DialogDescription>
            You add zones, racks and shelves on the warehouse page after you save it.
          </DialogDescription>
        </DialogHeader>
        <WarehouseForm existingNames={existingNames} onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TDraft = TWarehouseFormValues;
type TErrors = Partial<Record<keyof TDraft, string>>;

type TWarehouseFormProps = {
  existingNames: string[];
  onSave: (values: TWarehouseFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function WarehouseForm(props: TWarehouseFormProps) {
  const { existingNames, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>({ name: "", city: "", address: "" });
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft, existingNames);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({ name: draft.name.trim(), city: draft.city.trim(), address: draft.address.trim() });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="warehouse"
        name="name"
        label="Warehouse name"
        value={draft.name}
        error={errors.name}
        onChange={setField}
      />
      <TextField
        idPrefix="warehouse"
        name="city"
        label="City"
        value={draft.city}
        error={errors.city}
        onChange={setField}
      />
      <TextField
        idPrefix="warehouse"
        name="address"
        label="Address"
        value={draft.address}
        error={errors.address}
        onChange={setField}
      />
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Add warehouse</Button>
      </DialogFooter>
    </form>
  );
}

function validate(draft: TDraft, existingNames: string[]) {
  const errors: TErrors = {};
  const name = draft.name.trim().toLowerCase();
  if (!name) {
    errors.name = "Enter the warehouse name.";
  } else if (existingNames.some((existing) => existing.toLowerCase() === name)) {
    errors.name = "Another warehouse already has this name.";
  }
  if (!draft.city.trim()) errors.city = "Enter the city.";
  if (!draft.address.trim()) errors.address = "Enter the address.";
  return errors;
}
