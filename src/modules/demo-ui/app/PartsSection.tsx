"use client";

import { MousePointerClick } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { members } from "../demo.data";
import { ChoiceSpecimen } from "../forms/ChoiceSpecimen";
import { DateSpecimen } from "../forms/DateSpecimen";
import { OrderForm } from "../forms/OrderForm";
import { SelectSpecimen } from "../forms/SelectSpecimen";
import { ConfirmButton } from "../kit/ConfirmButton";
import { PanelHeading } from "../kit/Headings";
import { Panel } from "../kit/Panel";
import { ScreenHeader } from "./ScreenHeader";
import { RequestStockButton } from "../overlays/RequestStockModal";
import { FinishButton } from "../screens/overlays/FinishModal";
import { InviteButton } from "../screens/overlays/InviteModal";
import { MemberButton } from "../screens/overlays/MemberDrawer";
import { NewCompanyButton } from "../screens/overlays/NewCompanyModal";
import { OpenCompanyButton } from "../screens/overlays/OpenCompanyModal";
import { AddProductButton } from "../screens/overlays/ProductDrawer";
import { ResendButton } from "../screens/overlays/ResendModal";

const activeMember = members.find((member) => member.name === "Sadia");
const invitedMember = members.find((member) => member.status === "Invited");

// Every button, modal, drawer and field, one below the other.
export function PartsSection() {
  return (
    <>
      <ScreenHeader
        icon={MousePointerClick}
        tone="pink"
        title="Buttons, modals, drawers and inputs"
        below="Open and press each one"
      />
      <Panel>
        <PanelHeading title="Buttons" />
        <div className="flex flex-wrap items-center gap-3">
          <BaseButton onClick={() => toast.success("Order saved")}>Save order</BaseButton>
          <BaseButton variant="soft" onClick={() => toast.success("Draft saved")}>
            Save draft
          </BaseButton>
          <BaseButton variant="ghost" onClick={() => window.print()}>
            Print
          </BaseButton>
          <DeleteDraftButton variant="danger" />
          <BaseButton isLoading>Save order</BaseButton>
          <BaseButton disabled>Save order</BaseButton>
        </div>
      </Panel>
      <Panel>
        <PanelHeading title="Modals" />
        <ul className="flex flex-col divide-y divide-hairline-soft">
          <Row name="Request stock, 2 steps">
            <RequestStockButton />
          </Row>
          <Row name="Invite someone, 3 steps">
            <InviteButton />
          </Row>
          <Row name="New company">
            <NewCompanyButton />
          </Row>
          <Row name="Choose a warehouse">
            <OpenCompanyButton company="City Traders" isPrimary={false} />
          </Row>
          <Row name="Save opening stock">
            <FinishButton />
          </Row>
          {invitedMember ? (
            <Row name="New invitation link">
              <ResendButton member={invitedMember} />
            </Row>
          ) : null}
          <Row name="Delete, asks first">
            <DeleteDraftButton variant="soft" />
          </Row>
        </ul>
      </Panel>
      <Panel>
        <PanelHeading title="Drawers" />
        <ul className="flex flex-col divide-y divide-hairline-soft">
          {activeMember ? (
            <Row name="What a person can do">
              <MemberButton member={activeMember} />
            </Row>
          ) : null}
          <Row name="Add a product">
            <AddProductButton />
          </Row>
        </ul>
      </Panel>
      <Panel>
        <PanelHeading title="Inputs" />
        <OrderForm />
      </Panel>
      <SelectSpecimen />
      <ChoiceSpecimen />
      <DateSpecimen />
      <Panel>
        <PanelHeading title="Toasts" />
        <div className="flex flex-wrap gap-3">
          <BaseButton variant="soft" onClick={() => toast.success("Order saved")}>
            Success
          </BaseButton>
          <BaseButton
            variant="soft"
            onClick={() =>
              toast.error("Not saved", { description: "The connection dropped. Try again." })
            }
          >
            Error
          </BaseButton>
        </div>
      </Panel>
    </>
  );
}

function DeleteDraftButton(props: { variant: "soft" | "danger" }) {
  return (
    <ConfirmButton
      trigger={{ variant: props.variant, children: "Delete draft" }}
      title="Delete PO-2048?"
      consequence="The draft and its 4 products are gone for good. The supplier has not seen it."
      keepLabel="Keep draft"
      confirmLabel="Delete draft"
      isDanger
      onConfirm={() => toast.success("PO-2048 deleted")}
    />
  );
}

function Row(props: { name: string; children: ReactNode }) {
  return (
    <li className="flex min-h-18 flex-wrap items-center justify-between gap-3 py-3">
      <span className="text-title-md">{props.name}</span>
      {props.children}
    </li>
  );
}
