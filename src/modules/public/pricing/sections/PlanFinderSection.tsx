"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";

type TPlanFinderSectionProps = {
  plans: TPublicPlan[];
};

type TStepperProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

function Stepper(props: TStepperProps) {
  const { label, value, min, max, onChange } = props;

  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-hairline p-4">
      <span className="text-title-sm">{label}</span>
      <span className="flex items-center gap-3">
        <Button
          variant="icon"
          size="icon"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          <Minus aria-hidden="true" />
        </Button>
        <span className="w-8 text-center text-title-md" aria-live="polite">
          {value}
        </span>
        <Button
          variant="icon"
          size="icon"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          <Plus aria-hidden="true" />
        </Button>
      </span>
    </div>
  );
}

export function PlanFinderSection(props: TPlanFinderSectionProps) {
  const { plans } = props;
  const [starter, business] = plans;
  const [warehouses, setWarehouses] = useState(2);
  const [users, setUsers] = useState(8);

  const fitsStarter = warehouses <= starter.maxWarehouses && users <= starter.maxUsers;
  const fits = fitsStarter ? starter : business;
  const beyondBusiness = warehouses > business.maxWarehouses || users > business.maxUsers;

  return (
    <section aria-labelledby="finder-heading" className="border-t border-hairline bg-surface-soft">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-3">
          <p className="text-caption text-primary-active">Plan finder</p>
          <h2 id="finder-heading" className="text-display-lg">
            Tell us your size. We&apos;ll tell you the plan.
          </h2>
          <p className="text-body-md text-muted">
            Change the numbers; the price updates as you go.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Stepper
            label="Warehouses"
            value={warehouses}
            min={1}
            max={20}
            onChange={setWarehouses}
          />
          <Stepper label="People using it" value={users} min={1} max={80} onChange={setUsers} />
          <div className="flex items-center justify-between gap-4 rounded-md bg-ink p-5 text-canvas">
            <span className="flex flex-col">
              <span className="text-caption-sm text-border-strong">Your plan</span>
              <span className="text-title-md">
                {beyondBusiness ? `${business.name}, ask us about more` : fits.name}
              </span>
            </span>
            <span className="flex items-baseline gap-1">
              <span className="text-display-md">{formatMoney(fits.monthlyPrice)}</span>
              <span className="text-body-sm text-border-strong">a month</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
