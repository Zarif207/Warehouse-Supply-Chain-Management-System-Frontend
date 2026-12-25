"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { FilterChip } from "../kit/FilterChip";
import { FormField } from "../kit/FormField";
import { Specimen } from "../lab/Specimen";

const presets = [
  { label: "This week", from: "2026-12-20", to: "2026-12-26" },
  { label: "This month", from: "2026-12-01", to: "2026-12-31" },
  { label: "Last month", from: "2026-11-01", to: "2026-11-30" },
];

export function DateSpecimen() {
  const [day, setDay] = useState("2026-12-28");
  const [range, setRange] = useState({ from: "2026-12-01", to: "2026-12-31" });
  return (
    <Specimen
      ids={["E6"]}
      title="Dates"
      rule="A period is two date fields that keep each other in order, with the common periods one click away. The month is always written as a word."
    >
      <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-3">
        <FormField label="Arrives">
          {(field) => (
            <Input
              {...field}
              type="date"
              value={day}
              onChange={(event) => setDay(event.target.value)}
            />
          )}
        </FormField>
        <div className="flex flex-col gap-4 lg:col-span-2" role="group" aria-label="Report period">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="From">
              {(field) => (
                <Input
                  {...field}
                  type="date"
                  max={range.to}
                  value={range.from}
                  onChange={(event) => setRange({ ...range, from: event.target.value })}
                />
              )}
            </FormField>
            <FormField label="To">
              {(field) => (
                <Input
                  {...field}
                  type="date"
                  min={range.from}
                  value={range.to}
                  onChange={(event) => setRange({ ...range, to: event.target.value })}
                />
              )}
            </FormField>
          </div>
          <div className="flex flex-wrap gap-2">
            {presets.map(({ label, from, to }) => (
              <FilterChip
                key={label}
                isOn={range.from === from && range.to === to}
                onClick={() => setRange({ from, to })}
              >
                {label}
              </FilterChip>
            ))}
          </div>
        </div>
      </div>
    </Specimen>
  );
}
