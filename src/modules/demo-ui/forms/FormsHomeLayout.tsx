"use client";

import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Facts } from "../kit/Facts";
import { FormField, TextField } from "../kit/FormField";
import { PageHeading } from "../kit/Headings";
import { Example, Specimen } from "../lab/Specimen";
import { ChoiceSpecimen } from "./ChoiceSpecimen";
import { DateSpecimen } from "./DateSpecimen";
import { OrderForm } from "./OrderForm";
import { SelectSpecimen } from "./SelectSpecimen";

export function FormsHomeLayout() {
  return (
    <>
      <PageHeading title="Forms" />
      <FieldSpecimen />
      <Specimen
        ids={["E2", "E8"]}
        title="A whole form"
        rule="Label, help, field, error, always in that order. Errors appear after the first try to save, say how to fix it, and take you to the first one. Press the button to see it."
      >
        <OrderForm />
      </Specimen>
      <SelectSpecimen />
      <ChoiceSpecimen />
      <DateSpecimen />
      <LockedSpecimen />
    </>
  );
}

function FieldSpecimen() {
  return (
    <Specimen
      ids={["E1", "E3"]}
      title="Field and button"
      rule="Fields and buttons are the same height and equally round, so they sit on one line. The border is dark enough to find the field without the label."
    >
      <form className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <TextField
          label="Product or barcode"
          placeholder="Scan or type"
          className="flex-1"
          autoComplete="off"
        />
        <FormField label="Warehouse" className="sm:w-52">
          {(field) => (
            <Select {...field}>
              <option>Dhaka</option>
              <option>Chattogram</option>
            </Select>
          )}
        </FormField>
        <BaseButton>Find</BaseButton>
      </form>
    </Specimen>
  );
}

function LockedSpecimen() {
  return (
    <Specimen
      ids={["E7"]}
      title="Read-only and switched off"
      rule="A value nobody can edit is plain text, not a grey field. A field is switched off only when something else on the page can switch it on, and it says what."
    >
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <Example title="Read-only">
          <Facts
            items={[
              { term: "Order number", value: "PO-2048" },
              { term: "Made by", value: "Sadia Rahman" },
            ]}
          />
        </Example>
        <Example title="Switched off">
          <FormField label="Shelf" help="Choose a warehouse first.">
            {(field) => <Input {...field} disabled placeholder="No warehouse chosen" />}
          </FormField>
        </Example>
      </div>
    </Specimen>
  );
}
