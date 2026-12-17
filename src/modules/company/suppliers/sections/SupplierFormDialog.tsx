import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { isEmail, isPhone } from "@/lib/validation";
import type { TSupplier, TSupplierFormValues } from "../suppliers.types";

type TSupplierFormDialogProps = {
  open: boolean;
  // The supplier being edited, or null when adding a new one.
  supplier: TSupplier | null;
  onSave: (values: TSupplierFormValues) => void;
  onClose: () => void;
};

export function SupplierFormDialog(props: TSupplierFormDialogProps) {
  const { open, supplier, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{supplier ? "Edit supplier" : "Add supplier"}</DialogTitle>
          <DialogDescription>
            A supplier who does not log in is called by phone, and you record the answer on the
            order.
          </DialogDescription>
        </DialogHeader>
        <SupplierForm supplier={supplier} onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TDraft = TSupplierFormValues;
type TErrors = Partial<Record<keyof TDraft, string>>;

type TSupplierFormProps = {
  supplier: TSupplier | null;
  onSave: (values: TSupplierFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function SupplierForm(props: TSupplierFormProps) {
  const { supplier, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => toDraft(supplier));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string | boolean) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      contactPerson: draft.contactPerson.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      address: draft.address.trim(),
      usesPortal: draft.usesPortal,
    });
  };

  const text = (name: Exclude<keyof TDraft, "usesPortal">) => draft[name];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="supplier"
        name="name"
        label="Business name"
        value={text("name")}
        error={errors.name}
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="supplier"
          name="contactPerson"
          label="Contact person"
          value={text("contactPerson")}
          error={errors.contactPerson}
          onChange={setField}
        />
        <TextField
          idPrefix="supplier"
          name="phone"
          type="tel"
          label="Phone"
          value={text("phone")}
          error={errors.phone}
          onChange={setField}
        />
      </div>
      <TextField
        idPrefix="supplier"
        name="email"
        type="email"
        label="Email"
        value={text("email")}
        error={errors.email}
        hint={
          draft.usesPortal ? "Needed so the supplier can be invited to the portal." : "Optional."
        }
        onChange={setField}
      />
      <TextField
        idPrefix="supplier"
        name="address"
        label="Address (optional)"
        value={text("address")}
        onChange={setField}
      />
      <div className="flex items-start gap-3">
        <Checkbox
          id="supplier-usesPortal"
          checked={draft.usesPortal}
          onChange={(event) => setField("usesPortal", event.target.checked)}
          className="mt-0.5"
        />
        <div className="flex flex-col">
          <Label htmlFor="supplier-usesPortal" className="text-body-md text-ink">
            Supplier logs in to answer orders
          </Label>
          <span className="text-body-sm text-muted">
            Turn this off for a supplier who answers by phone.
          </span>
        </div>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{supplier ? "Save changes" : "Add supplier"}</Button>
      </DialogFooter>
    </form>
  );
}

function toDraft(supplier: TSupplier | null): TDraft {
  return {
    name: supplier?.name ?? "",
    contactPerson: supplier?.contactPerson ?? "",
    phone: supplier?.phone ?? "",
    email: supplier?.email ?? "",
    address: supplier?.address ?? "",
    usesPortal: supplier?.usesPortal ?? false,
  };
}

function validate(draft: TDraft) {
  const errors: TErrors = {};
  if (!draft.name.trim()) errors.name = "Enter the business name.";
  if (!draft.contactPerson.trim()) errors.contactPerson = "Enter a contact person.";
  if (!isPhone(draft.phone)) errors.phone = "Enter a valid phone number.";
  if (draft.usesPortal && !draft.email.trim()) {
    errors.email = "Enter an email so the supplier can log in.";
  } else if (draft.email.trim() && !isEmail(draft.email)) {
    errors.email = "Enter a valid email address.";
  }
  return errors;
}
