"use client";

import { Minus, Plus } from "lucide-react";

type TQuantityStepperProps = {
  value: number;
  max: number;
  label: string;
  onChange: (value: number) => void;
};

// Big targets for a thumb; the number can also be typed.
export function QuantityStepper(props: TQuantityStepperProps) {
  const { value, max, label, onChange } = props;
  const keep = (next: number) => onChange(Math.min(max, Math.max(1, Math.trunc(next) || 1)));
  const side =
    "flex w-16 shrink-0 cursor-pointer items-center justify-center hover:bg-surface-soft disabled:cursor-not-allowed disabled:text-muted-soft";

  return (
    <div className="flex h-16 overflow-hidden rounded-sm border border-border-strong bg-canvas focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
      <button
        type="button"
        aria-label="One less"
        disabled={value <= 1}
        onClick={() => keep(value - 1)}
        className={`${side} border-r border-hairline`}
      >
        <Minus className="size-6" aria-hidden="true" />
      </button>
      <input
        placeholder="0"
        inputMode="numeric"
        aria-label={label}
        value={value}
        onChange={(event) => keep(Number(event.target.value.replace(/\D/g, "")))}
        onFocus={(event) => event.target.select()}
        className="min-w-0 flex-1 bg-transparent text-center text-display-lg font-semibold tabular-nums outline-none"
      />
      <button
        type="button"
        aria-label="One more"
        disabled={value >= max}
        onClick={() => keep(value + 1)}
        className={`${side} border-l border-hairline`}
      >
        <Plus className="size-6" aria-hidden="true" />
      </button>
    </div>
  );
}
