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
import { isEmail, isNumberAtLeast, isPhone, isWholeNumberAtLeast } from "@/lib/validation";
import { defaultPaymentDays, type TShop, type TShopFormValues } from "../shops.types";

type TShopFormDialogProps = {
  open: boolean;
  // The shop being edited, or null when adding a new one.
  shop: TShop | null;
  // Phone numbers of the other shops: two shops must not share one.
  otherPhones: string[];
  // Only the owner and managers set credit terms. An SR adds the shop with default terms.
  canSetCredit: boolean;
  onSave: (values: TShopFormValues) => void;
  onClose: () => void;
};

export function ShopFormDialog(props: TShopFormDialogProps) {
  const { open, shop, otherPhones, canSetCredit, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{shop ? "Edit shop" : "Add shop"}</DialogTitle>
          <DialogDescription>
            A shop buys from you but does not log in. Its phone number must be different from every
            other shop.
          </DialogDescription>
        </DialogHeader>
        <ShopForm
          shop={shop}
          otherPhones={otherPhones}
          canSetCredit={canSetCredit}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TDraft = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  area: string;
  creditLimit: string;
  paymentDays: string;
};

type TErrors = Partial<Record<keyof TDraft, string>>;

type TShopFormProps = Omit<TShopFormDialogProps, "open" | "onClose"> & { onCancel: () => void };

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function ShopForm(props: TShopFormProps) {
  const { shop, otherPhones, canSetCredit, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => toDraft(shop));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft, otherPhones, canSetCredit);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      contactPerson: draft.contactPerson.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      area: draft.area.trim(),
      creditLimit: Number(draft.creditLimit),
      paymentDays: Number(draft.paymentDays),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="shop"
        name="name"
        label="Shop name"
        value={draft.name}
        error={errors.name}
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="shop"
          name="contactPerson"
          label="Contact person"
          value={draft.contactPerson}
          error={errors.contactPerson}
          onChange={setField}
        />
        <TextField
          idPrefix="shop"
          name="phone"
          type="tel"
          label="Phone"
          value={draft.phone}
          error={errors.phone}
          onChange={setField}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="shop"
          name="area"
          label="Area"
          value={draft.area}
          error={errors.area}
          onChange={setField}
        />
        <TextField
          idPrefix="shop"
          name="email"
          type="email"
          label="Email (optional)"
          value={draft.email}
          error={errors.email}
          hint="Used for recall emails. Without it, staff call the phone."
          onChange={setField}
        />
      </div>
      {canSetCredit && (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            idPrefix="shop"
            name="creditLimit"
            type="number"
            label="Credit limit (BDT)"
            value={draft.creditLimit}
            error={errors.creditLimit}
            onChange={setField}
          />
          <TextField
            idPrefix="shop"
            name="paymentDays"
            type="number"
            label="Payment days after delivery"
            value={draft.paymentDays}
            error={errors.paymentDays}
            onChange={setField}
          />
        </div>
      )}
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{shop ? "Save changes" : "Add shop"}</Button>
      </DialogFooter>
    </form>
  );
}

function toDraft(shop: TShop | null): TDraft {
  return {
    name: shop?.name ?? "",
    contactPerson: shop?.contactPerson ?? "",
    phone: shop?.phone ?? "",
    email: shop?.email ?? "",
    area: shop?.area ?? "",
    creditLimit: String(shop?.creditLimit ?? 0),
    paymentDays: String(shop?.paymentDays ?? defaultPaymentDays),
  };
}

function normalizePhone(raw: string) {
  return raw.replace(/[\s-]/g, "");
}

function validate(draft: TDraft, otherPhones: string[], canSetCredit: boolean) {
  const errors: TErrors = {};
  if (!draft.name.trim()) errors.name = "Enter the shop name.";
  if (!draft.contactPerson.trim()) errors.contactPerson = "Enter a contact person.";
  if (!draft.area.trim()) errors.area = "Enter the area.";
  if (!isPhone(draft.phone)) {
    errors.phone = "Enter a valid phone number.";
  } else if (otherPhones.some((phone) => normalizePhone(phone) === normalizePhone(draft.phone))) {
    errors.phone = "Another shop already uses this phone number.";
  }
  if (draft.email.trim() && !isEmail(draft.email)) errors.email = "Enter a valid email address.";
  if (canSetCredit) {
    if (!isNumberAtLeast(draft.creditLimit, 0)) errors.creditLimit = "Enter a limit of 0 or more.";
    if (!isWholeNumberAtLeast(draft.paymentDays, 1))
      errors.paymentDays = "Enter a whole number of at least 1.";
  }
  return errors;
}
