"use client";

import { Plus } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { TextField } from "../../kit/FormField";
import { FormStep } from "./FormStep";

export function NewCompanyButton() {
  return (
    <MultipageModal>
      <Trigger />
      <MultipageModal.Page id="company" title="New company" description="You become the owner.">
        <FormStep next="warehouse" label="Next: first warehouse">
          <TextField label="Company name" autoComplete="organization" />
          <TextField label="Phone number" type="tel" autoComplete="tel" />
        </FormStep>
      </MultipageModal.Page>
      <MultipageModal.Page id="warehouse" title="First warehouse">
        <FormStep
          next={MODAL_KEYS.success}
          label="Create company"
          done={{
            title: "Company created",
            message: "Your 30-day trial has started. Next, add your opening stock.",
          }}
        >
          <TextField label="Warehouse name" />
          <TextField label="Address" autoComplete="street-address" />
        </FormStep>
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function Trigger() {
  const { open } = useMultipageModalSelector();
  return (
    <BaseButton variant="soft" onClick={() => open("company")}>
      <Plus aria-hidden="true" />
      New company
    </BaseButton>
  );
}
