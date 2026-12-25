"use client";

import { useState } from "react";
import { Select } from "@/components/ui/select";
import { Combobox } from "../kit/Combobox";
import { FormField } from "../kit/FormField";
import { Specimen } from "../lab/Specimen";
import { areas, suppliers } from "./form.data";

export function SelectSpecimen() {
  const [supplier, setSupplier] = useState(["padma"]);
  const [chosenAreas, setChosenAreas] = useState(["Mirpur", "Uttara"]);
  return (
    <Specimen
      ids={["E4"]}
      title="Choosing from a list"
      rule="Under ten options, a plain list. From ten, one you can type in. When several can be chosen they stay visible under the field, each with its own remove button."
    >
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <FormField label="Payment">
          {(field) => (
            <Select {...field}>
              <option>Cash</option>
              <option>bKash</option>
              <option>Bank transfer</option>
            </Select>
          )}
        </FormField>
        <FormField label="Supplier">
          {(field) => (
            <Combobox
              {...field}
              options={suppliers}
              values={supplier}
              onChange={setSupplier}
              placeholder="Type a name"
            />
          )}
        </FormField>
        <FormField label="Delivery areas">
          {(field) => (
            <Combobox
              {...field}
              isMultiple
              options={areas}
              values={chosenAreas}
              onChange={setChosenAreas}
              placeholder="Add an area"
            />
          )}
        </FormField>
      </div>
    </Specimen>
  );
}
