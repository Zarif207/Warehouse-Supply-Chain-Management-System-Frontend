"use client";

import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Facts } from "../../kit/Facts";
import { Notice } from "../../kit/Notice";
import { FormStep } from "./FormStep";

export function FinishButton() {
  return (
    <MultipageModal>
      <Trigger />
      <MultipageModal.Page id="confirm" title="Save opening stock?">
        <FormStep
          next={MODAL_KEYS.success}
          label="Save and lock"
          done={{
            title: "Opening stock saved",
            message: "3 products worth BDT 22,620 are now in stock. You can start selling.",
          }}
        >
          <Facts
            items={[
              { term: "Products", value: "3" },
              { term: "Pieces", value: "630" },
              { term: "Value", value: "BDT 22,620" },
            ]}
          />
          <Notice tone="warning" title="You cannot change these numbers later">
            To correct a mistake after saving, count the stock again.
          </Notice>
        </FormStep>
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function Trigger() {
  const { open } = useMultipageModalSelector();
  return <BaseButton onClick={() => open("confirm")}>Save and finish</BaseButton>;
}
