"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { toFieldErrors } from "@/lib/apiError";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { type TCompanyDetailsErrors, trimDetails, validateDetails } from "../settings-form";
import { useUpdateCompanySettings } from "../services/settings.service.hooks";
import type { TCompanyDetails, TCompanySettings } from "../settings.types";

type TCompanyDetailsSectionProps = {
  settings: TCompanySettings;
};

export function CompanyDetailsSection(props: TCompanyDetailsSectionProps) {
  const { settings } = props;
  // The server's copy is the saved one; the draft starts from it and the form resets when it changes.
  const saved: TCompanyDetails = {
    name: settings.name,
    address: settings.address ?? "",
    city: settings.city ?? "",
    phone: settings.phone ?? "",
    email: settings.email ?? "",
  };
  const [draft, setDraft] = useState(saved);
  const [errors, setErrors] = useState<TCompanyDetailsErrors>({});
  const update = useUpdateCompanySettings();

  const isChanged = (Object.keys(saved) as (keyof TCompanyDetails)[]).some(
    (field) => draft[field] !== saved[field],
  );

  const setField = (field: keyof TCompanyDetails, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateDetails(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const details = trimDetails(draft);
    update.mutate(
      { details },
      {
        onSuccess: () => {
          setDraft(details);
          toast.success("Company details saved");
        },
        onError: (error) => {
          setErrors(toFieldErrors(error));
          toast.error(error.message);
        },
      },
    );
  };

  const handleCancel = () => {
    setDraft(saved);
    setErrors({});
  };

  return (
    <section id="company" aria-labelledby="company-heading" className="scroll-mt-20">
      <Card>
        <form onSubmit={handleSubmit} noValidate>
          <CardHeader>
            <CardTitle id="company-heading">Company details</CardTitle>
            <CardDescription>Printed on every invoice your shops receive.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-md bg-primary text-on-primary">
              <div className="flex items-end justify-between gap-3 px-5 pt-4">
                <div className="pb-3">
                  <p className="text-title-md">{draft.name || "Company"}</p>
                  <p className="text-body-sm">{draft.city}</p>
                </div>
                <WarehouseArt name={draft.name || "Company"} goods={[]} className="w-24" />
              </div>
              <div className="road h-4" />
            </div>
            <TextField
              labelLeft
              idPrefix="company"
              name="name"
              placeholder="City Traders"
              label="Company name"
              value={draft.name}
              error={errors.name}
              onChange={setField}
            />
            <div className="flex flex-col gap-4">
              <TextField
                labelLeft
                idPrefix="company"
                name="address"
                placeholder="House 24, Road 7, Mirpur"
                label="Address (optional)"
                value={draft.address}
                error={errors.address}
                onChange={setField}
              />
              <TextField
                labelLeft
                idPrefix="company"
                name="city"
                placeholder="Dhaka"
                label="City (optional)"
                value={draft.city}
                error={errors.city}
                onChange={setField}
              />
              <TextField
                labelLeft
                idPrefix="company"
                name="phone"
                placeholder="01700000001"
                type="tel"
                label="Phone (optional)"
                value={draft.phone}
                error={errors.phone}
                onChange={setField}
              />
              <TextField
                labelLeft
                idPrefix="company"
                name="email"
                placeholder="accounts@example.com"
                type="email"
                label="Email (optional)"
                value={draft.email}
                error={errors.email}
                hint="Shops reply to this address."
                onChange={setField}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" size="sm" disabled={!isChanged || update.isPending}>
              {update.isPending ? "Saving…" : "Save changes"}
            </Button>
            {isChanged && (
              <Button variant="secondary" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}
