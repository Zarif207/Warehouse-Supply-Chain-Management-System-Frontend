"use client";

import { ClipboardCheck, MapPin, Phone, ReceiptText, Truck, Warehouse } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { isApiError } from "@/lib/apiError";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import { authErrorMessage } from "../../auth-errors";
import { AuthHeading } from "../../components/AuthHeading";
import { TextLink } from "../../components/TextLink";
import { rememberCity } from "../new-company-city";
import { useCreateCompany } from "../services/company.service.hooks";

type TCreateCompanySectionProps = {
  // The person's current workspace, when they are adding another company.
  backHref: string | null;
};

// Screen 3.1.
export function CreateCompanySection(props: TCreateCompanySectionProps) {
  const { backHref } = props;
  const create = useCreateCompany();
  const signOut = useSignOut();
  const draft = useDraft({ name: "", address: "", city: "", phone: "" });
  const { name, address, city, phone } = draft.values;
  // Stays locked until the browser has moved on, so only one company is made.
  const [isLeaving, setLeaving] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (create.isPending || isLeaving) return;
    if (name.trim() === "") {
      draft.setErrors({ name: "Enter the company name." });
      return;
    }
    create.mutate(
      {
        name: name.trim(),
        address: address.trim() || undefined,
        city: city.trim() || undefined,
        phone: phone.trim() || undefined,
      },
      {
        onSuccess: (company) => {
          setLeaving(true);
          rememberCity(city.trim());
          const path = `/workspace/${company.slug}/onboarding`;
          window.location.assign(new URL(path, window.location.origin).href);
        },
        onError: (error) => {
          if (isApiError(error) && error.status === 503) {
            draft.setFormError("Nothing was saved, try again.");
          } else if (isApiError(error) && error.kind === "server") {
            draft.setFormError(authErrorMessage(error));
          } else {
            draft.fail(error, "name");
          }
        },
      },
    );
  };

  return (
    <>
      <AuthHeading
        eyebrow="Step 1 of 3"
        title="Name your company"
        line="The trial begins when you press the button."
      />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Company name"
          autoComplete="organization"
          autoFocus
          maxLength={120}
          value={name}
          error={draft.errors.name}
          onChange={(value) => draft.set("name", value)}
        />
        <TextField
          label="Address"
          isOptional
          icon={MapPin}
          autoComplete="street-address"
          maxLength={500}
          value={address}
          error={draft.errors.address}
          onChange={(value) => draft.set("address", value)}
        />
        <FieldRow>
          <TextField
            label="City"
            isOptional
            autoComplete="address-level2"
            maxLength={80}
            value={city}
            error={draft.errors.city}
            onChange={(value) => draft.set("city", value)}
          />
          <TextField
            label="Phone"
            isOptional
            type="tel"
            icon={Phone}
            autoComplete="tel"
            maxLength={20}
            value={phone}
            error={draft.errors.phone}
            onChange={(value) => draft.set("phone", value)}
          />
        </FieldRow>
        <FormError message={draft.formError} />
        <BaseButton
          type="submit"
          size="lg"
          className="mt-2 w-full"
          isLoading={create.isPending || isLeaving}
        >
          Create company and start trial
        </BaseButton>
      </form>
      <p className="text-center text-body-sm text-muted">
        {backHref ? (
          <TextLink href={backHref}>Back to my workspace</TextLink>
        ) : (
          <button
            type="button"
            onClick={() => signOut.mutate()}
            className="cursor-pointer font-semibold underline underline-offset-4"
          >
            Log out
          </button>
        )}
      </p>
    </>
  );
}

const points = [
  { icon: Warehouse, title: "Warehouses and shelves", line: "Codes made for you" },
  {
    icon: ClipboardCheck,
    title: "Purchase orders and approval",
    line: "With limits for each manager",
  },
  { icon: Truck, title: "Picking, packing and delivery", line: "On your team’s own phones" },
  { icon: ReceiptText, title: "Invoices and shop dues", line: "Who owes what, and since when" },
];

// The dark half of screen 3.1.
export function TrialStory() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <p className="text-4xl font-bold text-balance">30 days to try everything</p>
        <ul className="divide-y divide-ink-dot border-y border-ink-dot">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <li key={point.title} className="flex items-center gap-4 py-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-ink-dot">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-title-md">{point.title}</span>
                  <span className="text-body-sm text-border-strong">{point.line}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="text-body-sm text-border-strong">After 30 days your records stay readable.</p>
    </>
  );
}
