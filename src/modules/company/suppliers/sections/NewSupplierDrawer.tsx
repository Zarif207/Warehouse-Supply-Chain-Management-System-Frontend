"use client";

import { ChevronDown, Mail, Phone, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { useCreateSupplier } from "../services/suppliers.service.hooks";
import type { TSupplierFormValues } from "../suppliers.types";

type TNewSupplierDrawerProps = { isOpen: boolean; onClose: () => void };

export function NewSupplierDrawer(props: TNewSupplierDrawerProps) {
  const { isOpen, onClose } = props;
  // A new number gives the next supplier an empty form after "Save and add another".
  const [round, setRound] = useState(0);

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="form">
      <Drawer.Page
        id="form"
        title="New supplier"
        description="A name and a phone number are enough"
      >
        <NewSupplierForm key={round} onAddAnother={() => setRound((current) => current + 1)} />
      </Drawer.Page>
    </Drawer>
  );
}

const emptySupplier: TSupplierFormValues = {
  name: "",
  phone: "",
  contactPerson: "",
  city: "",
  address: "",
  email: "",
  leadTimeDays: "",
  paymentTermsDays: "",
};

const moreFields = [
  "contactPerson",
  "city",
  "address",
  "email",
  "leadTimeDays",
  "paymentTermsDays",
] as const;

function NewSupplierForm(props: { onAddAnother: () => void }) {
  const { onAddAnother } = props;
  const drawer = useDrawerSelector();
  const form = useDraft<TSupplierFormValues>(emptySupplier);
  const create = useCreateSupplier();
  const [isMoreOpen, setMoreOpen] = useState(false);
  const [isAnother, setAnother] = useState(false);
  useDirtyGuard(form.isDirty, drawer.setDirty);

  const save = (andAnother: boolean) => {
    const errors = validate(form.values);
    form.setErrors(errors);
    if (Object.keys(errors).length > 0) {
      // A message inside the closed part would never be seen.
      if (moreFields.some((field) => field in errors)) setMoreOpen(true);
      return;
    }
    setAnother(andAnother);
    create.mutate(form.values, {
      onSuccess: (supplier) => {
        toast.success(`${supplier.name} is saved.`);
        if (andAnother) onAddAnother();
        else drawer.close();
      },
      onError: (error) => {
        if (isApiError(error) && error.code === "SUPPLIER_EXISTS") {
          form.setErrors({ name: `You already have ${form.values.name.trim()}` });
          return;
        }
        form.fail(error);
      },
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    save(false);
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
      <Drawer.Body>
        <div className="overflow-hidden rounded-md bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-3 px-5 pt-5">
            <div className="pb-3">
              <p className="text-title-md">{form.values.name || "New supplier"}</p>
              <p className="text-body-sm">{form.values.city}</p>
            </div>
            <WarehouseArt name={form.values.name || "Supplier"} goods={[]} className="w-28" />
          </div>
          <div className="road h-4" />
        </div>
        <FormError message={form.formError} />
        <TextField
          placeholder="Padma Packaging"
          label="Company name"
          value={form.values.name}
          error={form.errors.name}
          onChange={(value) => form.set("name", value)}
          autoComplete="off"
          autoFocus
        />
        <TextField
          placeholder="01712345678"
          label="Phone"
          icon={Phone}
          type="tel"
          inputMode="tel"
          value={form.values.phone}
          error={form.errors.phone}
          onChange={(value) => form.set("phone", value)}
          autoComplete="off"
        />
        <div className="rounded-md border border-hairline">
          <button
            type="button"
            aria-expanded={isMoreOpen}
            onClick={() => setMoreOpen((open) => !open)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-5 py-4 text-left text-title-sm font-semibold"
          >
            More, if you know it
            <ChevronDown
              className={cn(
                "size-5 shrink-0 transition-transform motion-reduce:transition-none",
                isMoreOpen && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
          <SmoothResizeWrapper>
            <ShowIf condition={isMoreOpen}>
              <div className="flex flex-col gap-5 px-5 pb-5">
                <FieldRow>
                  <TextField
                    placeholder="Abdul Karim"
                    label="Contact person"
                    isOptional
                    icon={UserRound}
                    value={form.values.contactPerson}
                    error={form.errors.contactPerson}
                    onChange={(value) => form.set("contactPerson", value)}
                    autoComplete="off"
                  />
                  <TextField
                    placeholder="Dhaka"
                    label="City"
                    isOptional
                    value={form.values.city}
                    error={form.errors.city}
                    onChange={(value) => form.set("city", value)}
                  />
                </FieldRow>
                <TextField
                  placeholder="12 Station Road, Tejgaon"
                  label="Address"
                  isOptional
                  value={form.values.address}
                  error={form.errors.address}
                  onChange={(value) => form.set("address", value)}
                />
                <TextField
                  placeholder="sales@company.com"
                  label="Email"
                  isOptional
                  icon={Mail}
                  type="email"
                  hint="Needed only to invite them to the portal"
                  value={form.values.email}
                  error={form.errors.email}
                  onChange={(value) => form.set("email", value)}
                  autoComplete="off"
                />
                <FieldRow>
                  <TextField
                    placeholder="3"
                    label="Delivers in"
                    isOptional
                    unitAfter="days"
                    inputMode="numeric"
                    value={form.values.leadTimeDays}
                    error={form.errors.leadTimeDays}
                    onChange={(value) => form.set("leadTimeDays", value)}
                  />
                  <TextField
                    placeholder="30"
                    label="We pay within"
                    isOptional
                    unitAfter="days"
                    inputMode="numeric"
                    value={form.values.paymentTermsDays}
                    error={form.errors.paymentTermsDays}
                    onChange={(value) => form.set("paymentTermsDays", value)}
                  />
                </FieldRow>
              </div>
            </ShowIf>
          </SmoothResizeWrapper>
        </div>
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton
          variant="secondary"
          onClick={() => save(true)}
          isLoading={create.isPending && isAnother}
          disabled={create.isPending}
        >
          Save and add another
        </BaseButton>
        <BaseButton
          type="submit"
          isLoading={create.isPending && !isAnother}
          disabled={create.isPending}
        >
          Save supplier
        </BaseButton>
      </Drawer.Footer>
    </form>
  );
}

function validate(values: TSupplierFormValues) {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors.name = "Enter the company name.";
  if (!/^\+?\d{6,15}$/.test(values.phone.replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a phone number, digits only.";
  }
  const email = values.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Check the email address.";
  for (const field of ["leadTimeDays", "paymentTermsDays"] as const) {
    const days = values[field].trim();
    if (days && !(/^\d{1,3}$/.test(days) && Number(days) <= 365)) {
      errors[field] = "Use a number from 0 to 365.";
    }
  }
  return errors;
}
