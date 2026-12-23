import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { checkCompany } from "../onboarding-form";
import type { TCompanyDraft, TErrors } from "../onboarding.types";

type TCompanyStepProps = {
  draft: TCompanyDraft;
  onChange: (draft: TCompanyDraft) => void;
  onNext: () => void;
};

const demoDataOptions = [
  { value: "yes", label: "Yes, add demo data", hint: "Example products, shops and orders to try." },
  { value: "no", label: "No, start empty", hint: "You add your own products and shops." },
] as const;

export function CompanyStep(props: TCompanyStepProps) {
  const { draft, onChange, onNext } = props;
  const [errors, setErrors] = useState<TErrors<TCompanyDraft>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = checkCompany(draft);
    setErrors(next);
    if (Object.keys(next).length === 0) onNext();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-md">Tell us about your company</h1>
        <p className="text-body-sm text-muted">Your 30-day trial starts as soon as you continue.</p>
      </div>
      <TextField
        idPrefix="company"
        name="name"
        placeholder="City Traders"
        label="Company name"
        value={draft.name}
        error={errors.name}
        onChange={(name, value) => onChange({ ...draft, [name]: value })}
      />
      <fieldset
        className="flex flex-col gap-3"
        aria-describedby={errors.wantsDemoData ? "company-demo-error" : undefined}
      >
        <legend className="mb-2 text-title-sm">Do you want demo data?</legend>
        {demoDataOptions.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-start gap-3 rounded-sm border border-hairline p-4 has-checked:border-ink"
          >
            <input
              type="radio"
              name="demo-data"
              value={option.value}
              checked={draft.wantsDemoData === option.value}
              onChange={() => onChange({ ...draft, wantsDemoData: option.value })}
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            <span className="flex flex-col">
              <span className="text-title-sm">{option.label}</span>
              <span className="text-body-sm text-muted">{option.hint}</span>
            </span>
          </label>
        ))}
        <FieldError id="company-demo-error">{errors.wantsDemoData}</FieldError>
      </fieldset>
      <Button type="submit" className="w-full sm:ml-auto sm:w-auto">
        Continue
      </Button>
    </form>
  );
}
