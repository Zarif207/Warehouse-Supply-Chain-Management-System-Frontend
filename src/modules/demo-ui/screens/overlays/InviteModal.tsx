"use client";

import { UserPlus } from "lucide-react";
import type { ComponentProps } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { warehouses } from "../../demo.data";
import { Choice } from "../../kit/Choice";
import { TextField } from "../../kit/FormField";
import { FormStep } from "./FormStep";

type TInviteButtonProps = Pick<ComponentProps<typeof BaseButton>, "variant">;

export function InviteButton(props: TInviteButtonProps) {
  return (
    <MultipageModal>
      <Trigger {...props} />
      <MultipageModal.Page id="person" title="Who is it?">
        <FormStep next="role" label="Next: role">
          <TextField label="Name" defaultValue="Sadia" />
          <TextField
            label="Email"
            help="The invitation goes here."
            type="email"
            defaultValue="sadia@example.com"
          />
        </FormStep>
      </MultipageModal.Page>
      <MultipageModal.Page id="role" title="What will they do?">
        <FormStep next="place" label="Next: warehouse">
          <div className="flex flex-col gap-3" role="radiogroup" aria-label="Role">
            <Choice
              isBoxed
              type="radio"
              name="role"
              defaultChecked
              label="Manager"
              detail="Runs a warehouse: orders, stock and confirmation"
            />
            <Choice
              isBoxed
              type="radio"
              name="role"
              label="Warehouse staff"
              detail="Receives, picks, packs and delivers"
            />
          </div>
          <TextField
            label="Approves purchase orders up to (BDT)"
            help="Bigger orders come to you."
            inputMode="numeric"
            defaultValue="3,000"
          />
        </FormStep>
      </MultipageModal.Page>
      <MultipageModal.Page id="place" title="Where do they work?">
        <FormStep
          next={MODAL_KEYS.success}
          label="Send invitation"
          done={{
            title: "Invitation sent",
            message: "We emailed sadia@example.com a link that works for 7 days.",
          }}
        >
          <div className="flex flex-col gap-3" role="group" aria-label="Warehouses">
            {warehouses.map((warehouse, index) => (
              <Choice
                key={warehouse.name}
                isBoxed
                type="checkbox"
                defaultChecked={index === 0}
                label={warehouse.name}
                detail={warehouse.detail}
              />
            ))}
          </div>
        </FormStep>
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function Trigger(props: TInviteButtonProps) {
  const { open } = useMultipageModalSelector();
  return (
    <BaseButton {...props} onClick={() => open("person")}>
      <UserPlus aria-hidden="true" />
      Invite someone
    </BaseButton>
  );
}
