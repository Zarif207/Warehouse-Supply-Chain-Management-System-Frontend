"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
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
import { type TCompanyDetailsErrors, trimDetails, validateDetails } from "../settings-form";
import type { TCompanyDetails } from "../settings.types";

type TCompanyDetailsSectionProps = {
  initialDetails: TCompanyDetails;
};

export function CompanyDetailsSection(props: TCompanyDetailsSectionProps) {
  const { initialDetails } = props;
  const [saved, setSaved] = useState(initialDetails);
  const [draft, setDraft] = useState(initialDetails);
  const [errors, setErrors] = useState<TCompanyDetailsErrors>({});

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
    setSaved(details);
    setDraft(details);
    toast.success("Company details saved");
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
            <TextField
              idPrefix="company"
              name="name"
              label="Company name"
              value={draft.name}
              error={errors.name}
              onChange={setField}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                idPrefix="company"
                name="address"
                label="Address (optional)"
                value={draft.address}
                error={errors.address}
                onChange={setField}
              />
              <TextField
                idPrefix="company"
                name="city"
                label="City (optional)"
                value={draft.city}
                error={errors.city}
                onChange={setField}
              />
              <TextField
                idPrefix="company"
                name="phone"
                type="tel"
                label="Phone (optional)"
                value={draft.phone}
                error={errors.phone}
                onChange={setField}
              />
              <TextField
                idPrefix="company"
                name="email"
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
            <Button type="submit" size="sm" disabled={!isChanged}>
              Save changes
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
