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
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { isEmail, isNumberAtLeast, isPhone, isWholeNumberAtLeast } from "@/lib/validation";
import { defaultPaymentDays, type TShop, type TShopFormValues } from "../shops.types";

type TShopFormDialogProps = {
  open: boolean;
  // The shop being edited, or null when adding a new one.
  shop: TShop | null;
  // Warehouses the user works in; the new shop gets one of them as its home warehouse.
  warehouses: { id: string; name: string; code: string }[];
  // Only the owner and managers set credit terms. An SR adds the shop with default terms.
  canSetCredit: boolean;
  saving: boolean;
  // Field messages from the backend (422, or 409 DUPLICATE_PHONE), keyed like the form fields.
  serverErrors: Record<string, string>;
  onSave: (values: TShopFormValues) => void;
  onClose: () => void;
};

export function ShopFormDialog(props: TShopFormDialogProps) {
  const { open, shop, warehouses, canSetCredit, saving, serverErrors, onSave, onClose } = props;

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
          warehouses={warehouses}
          canSetCredit={canSetCredit}
          saving={saving}
          serverErrors={serverErrors}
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
  homeWarehouseId: string;
  creditLimit: string;
  paymentDays: string;
};

type TErrors = Partial<Record<keyof TDraft, string>>;

type TShopFormProps = Omit<TShopFormDialogProps, "open" | "onClose"> & { onCancel: () => void };

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function ShopForm(props: TShopFormProps) {
  const { shop, warehouses, canSetCredit, saving, serverErrors, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => toDraft(shop, warehouses));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft, canSetCredit);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      contactPerson: draft.contactPerson.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      area: draft.area.trim(),
      homeWarehouseId: draft.homeWarehouseId,
      // An SR cannot set credit terms: the backend applies its defaults.
      ...(canSetCredit
        ? {
            creditLimit: Number(draft.creditLimit).toFixed(2),
            paymentTermsDays: Number(draft.paymentDays),
          }
        : {}),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="shop"
        name="name"
        placeholder="Karim Store"
        label="Shop name"
        value={draft.name}
        error={errors.name ?? serverErrors.name}
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="shop"
          name="contactPerson"
          placeholder="Abdul Karim"
          label="Contact person"
          value={draft.contactPerson}
          error={errors.contactPerson ?? serverErrors.contactPerson}
          onChange={setField}
        />
        <TextField
          idPrefix="shop"
          name="phone"
          placeholder="01700000001"
          type="tel"
          label="Phone"
          value={draft.phone}
          error={errors.phone ?? serverErrors.phone}
          onChange={setField}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="shop"
          name="area"
          placeholder="Mirpur"
          label="Area"
          value={draft.area}
          error={errors.area ?? serverErrors.area}
          onChange={setField}
        />
        <TextField
          idPrefix="shop"
          name="email"
          placeholder="shop@example.com"
          type="email"
          label="Email (optional)"
          value={draft.email}
          error={errors.email ?? serverErrors.email}
          hint="Used for recall emails. Without it, staff call the phone."
          onChange={setField}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="shop-homeWarehouseId">Home warehouse</Label>
        <Select
          id="shop-homeWarehouseId"
          value={draft.homeWarehouseId}
          onChange={(event) => setField("homeWarehouseId", event.target.value)}
          aria-invalid={Boolean(errors.homeWarehouseId ?? serverErrors.homeWarehouseId)}
        >
          {warehouses.map((warehouse) => (
            <option key={warehouse.id} value={warehouse.id}>
              {warehouse.name} ({warehouse.code})
            </option>
          ))}
        </Select>
        {(errors.homeWarehouseId ?? serverErrors.homeWarehouseId) && (
          <p className="text-body-sm text-error-strong">
            {errors.homeWarehouseId ?? serverErrors.homeWarehouseId}
          </p>
        )}
      </div>
      {canSetCredit && (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            idPrefix="shop"
            name="creditLimit"
            placeholder="30000"
            type="number"
            label="Credit limit (BDT)"
            value={draft.creditLimit}
            error={errors.creditLimit ?? serverErrors.creditLimit}
            onChange={setField}
          />
          <TextField
            idPrefix="shop"
            name="paymentDays"
            placeholder="15"
            type="number"
            label="Payment days after delivery"
            value={draft.paymentDays}
            error={errors.paymentDays ?? serverErrors.paymentTermsDays}
            onChange={setField}
          />
        </div>
      )}
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {shop ? "Save changes" : "Add shop"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function toDraft(shop: TShop | null, warehouses: { id: string }[]): TDraft {
  return {
    name: shop?.name ?? "",
    contactPerson: shop?.contactPerson ?? "",
    phone: shop?.phone ?? "",
    email: shop?.email ?? "",
    area: shop?.area ?? "",
    homeWarehouseId: shop?.homeWarehouse?.id ?? warehouses[0]?.id ?? "",
    creditLimit: shop?.creditLimit ?? "0.00",
    paymentDays: String(shop?.paymentTermsDays ?? defaultPaymentDays),
  };
}

function validate(draft: TDraft, canSetCredit: boolean) {
  const errors: TErrors = {};
  if (!draft.name.trim()) errors.name = "Enter the shop name.";
  if (!draft.contactPerson.trim()) errors.contactPerson = "Enter a contact person.";
  if (!draft.area.trim()) errors.area = "Enter the area.";
  if (!isPhone(draft.phone)) errors.phone = "Enter a valid phone number.";
  if (!draft.homeWarehouseId) errors.homeWarehouseId = "Pick a home warehouse.";
  if (draft.email.trim() && !isEmail(draft.email)) errors.email = "Enter a valid email address.";
  if (canSetCredit) {
    if (!isNumberAtLeast(draft.creditLimit, 0)) errors.creditLimit = "Enter a limit of 0 or more.";
    if (!isWholeNumberAtLeast(draft.paymentDays, 1))
      errors.paymentDays = "Enter a whole number of at least 1.";
  }
  return errors;
}
