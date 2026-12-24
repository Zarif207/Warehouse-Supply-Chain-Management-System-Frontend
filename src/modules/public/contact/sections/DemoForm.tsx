"use client";

import { useState, type ComponentProps, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import {
  demoRequestSchema,
  demoSlots,
  storeOptions,
  warehouseOptions,
  type TDemoRequest,
} from "@/schemas/public/demo-request.create.schema";

type TErrors = Partial<Record<keyof TDemoRequest, string[]>>;

const card =
  "flex flex-col gap-5 rounded-lg border border-hairline bg-canvas p-6 shadow-float sm:p-8";

// The backend has no demo request endpoint yet, so nothing is sent and the page says so.
export function DemoForm() {
  const [slot, setSlot] = useState<TDemoRequest["slot"]>(demoSlots[1]);
  const [errors, setErrors] = useState<TErrors>({});
  const [chosen, setChosen] = useState<TDemoRequest | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = demoRequestSchema.safeParse({ ...values, slot });
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setChosen(result.data);
  };

  if (chosen) {
    return (
      <div role="status" className={card}>
        <h2 className="text-display-lg">You picked {chosen.slot}.</h2>
        <p className="text-muted">
          Online booking is not connected yet, so nothing has been sent. Call 01700-555-000 or email
          hello@stockflow.example to confirm this time.
        </p>
        <Button variant="secondary" className="w-fit" onClick={() => setChosen(null)}>
          Pick another time
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className={card}>
      <h2 className="text-display-md">Pick a time</h2>
      <Field
        name="name"
        label="Your name"
        placeholder="Nusrat Akter"
        autoComplete="name"
        errors={errors}
      />
      <Field
        name="email"
        label="Work email"
        type="email"
        placeholder="you@company.com"
        autoComplete="email"
        errors={errors}
      />
      <Field
        name="company"
        label="Company"
        placeholder="Rahman Distribution"
        autoComplete="organization"
        errors={errors}
      />
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-warehouses">Warehouses</Label>
        <Select id="demo-warehouses" name="warehouses" defaultValue={warehouseOptions[1]}>
          {warehouseOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-stores">What do you store?</Label>
        <Select id="demo-stores" name="stores">
          {storeOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-caption text-muted">Available times (Dhaka)</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {demoSlots.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={slot === option}
              onClick={() => setSlot(option)}
              className={cn(
                "min-h-11 rounded-sm border px-2 text-caption font-semibold",
                slot === option ? "border-site bg-site text-canvas" : "border-border-strong",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>
      <Button type="submit" className="bg-site active:bg-site-strong">
        Book my demo
      </Button>
      <p className="text-caption-sm text-muted">We only use your details to arrange the demo.</p>
    </form>
  );
}

type TFieldProps = ComponentProps<typeof Input> & {
  name: "name" | "email" | "company";
  label: string;
  errors: TErrors;
};

function Field(props: TFieldProps) {
  const { name, label, errors, ...rest } = props;
  const id = `demo-${name}`;
  const message = errors[name]?.[0];

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        aria-invalid={Boolean(message)}
        aria-describedby={message ? `${id}-error` : undefined}
        {...rest}
      />
      <FieldError id={`${id}-error`}>{message}</FieldError>
    </div>
  );
}
