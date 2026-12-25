"use client";

import { Bell, CircleHelp, Copy, MoreHorizontal, Pencil, Printer } from "lucide-react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { members } from "../demo.data";
import { ConfirmButton } from "../kit/ConfirmButton";
import { Facts } from "../kit/Facts";
import { Popover, PopoverContent, PopoverTrigger, Tooltip } from "../kit/Floating";
import { PageHeading } from "../kit/Headings";
import { Example, Specimen } from "../lab/Specimen";
import { InviteButton } from "../screens/overlays/InviteModal";
import { MemberButton } from "../screens/overlays/MemberDrawer";
import { AddProductButton } from "../screens/overlays/ProductDrawer";
import { RequestStockButton } from "./RequestStockModal";

export function OverlaysHomeLayout() {
  return (
    <>
      <PageHeading title="Overlays" />
      <Specimen
        ids={["O1", "O3"]}
        title="Modal"
        rule="For a task with an end. Back, a bold title and a ringed close button on top, actions at the bottom, and only the middle scrolls. Steps slide in the direction you go."
      >
        <div className="flex flex-wrap gap-3">
          <RequestStockButton />
          <InviteButton variant="soft" />
        </div>
      </Specimen>
      <Specimen
        ids={["O2"]}
        title="Drawer"
        rule="For looking at one record, or picking from a list, while the page stays in view. The same header, footer and steps as a modal."
      >
        <div className="flex flex-wrap items-center gap-3">
          <AddProductButton />
          <p className="ml-4 text-body-md">{members[1]?.name}, Manager</p>
          {members[1] ? <MemberButton member={members[1]} /> : null}
        </div>
      </Specimen>
      <ConfirmSpecimen />
      <SmallSpecimen />
      <ResultSpecimen />
    </>
  );
}

function ConfirmSpecimen() {
  return (
    <Specimen
      ids={["O4"]}
      title="Asking first"
      rule="Ask only when something is lost. The title names it, the text says what happens, and both buttons say what they do: never “Yes”, “No” or “OK”."
    >
      <div className="flex flex-wrap gap-3">
        <ConfirmButton
          trigger={{ variant: "soft", children: "Delete draft" }}
          title="Delete PO-2048?"
          consequence="The draft and its 4 products are gone for good. The supplier has not seen it."
          keepLabel="Keep draft"
          confirmLabel="Delete draft"
          isDanger
          onConfirm={() => toast.success("PO-2048 deleted")}
        />
        <ConfirmButton
          trigger={{ variant: "soft", children: "Close order" }}
          title="Close PO-2041?"
          consequence="60 pieces have not arrived. The supplier stops sending them, and you pay only for what came."
          keepLabel="Keep waiting"
          confirmLabel="Close order"
          onConfirm={() => toast.success("PO-2041 closed")}
        />
      </div>
    </Specimen>
  );
}

function SmallSpecimen() {
  return (
    <Specimen
      ids={["O5"]}
      title="Menu, popover and tooltip"
      rule="A menu holds actions. A popover holds a little content or a few controls. A tooltip only names an icon, and nothing important hides in it."
    >
      <div className="grid gap-8 sm:grid-cols-3">
        <Example title="Menu">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <BaseButton variant="soft">
                More
                <MoreHorizontal aria-hidden="true" />
              </BaseButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onSelect={() => toast.info("Opening the editor")}>
                <Pencil className="size-5 text-muted" aria-hidden="true" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => toast.success("Copied into a new draft")}>
                <Copy className="size-5 text-muted" aria-hidden="true" />
                Copy as new
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                <Printer className="size-5" aria-hidden="true" />
                Print
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-error-strong"
                onSelect={() => toast.success("Order cancelled")}
              >
                Cancel order
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Example>
        <Example title="Popover">
          <Popover>
            <PopoverTrigger asChild>
              <BaseButton variant="soft">
                <CircleHelp aria-hidden="true" />
                How is this counted?
              </BaseButton>
            </PopoverTrigger>
            <PopoverContent align="start">
              <h3 className="text-title-md">Ready to sell</h3>
              <Facts
                items={[
                  { term: "On the shelf", value: "240" },
                  { term: "Promised to shops", value: "− 90" },
                  { term: "Ready to sell", value: "150" },
                ]}
              />
            </PopoverContent>
          </Popover>
        </Example>
        <Example title="Tooltip" className="flex gap-1">
          <Tooltip text="Alerts">
            <BaseButton variant="ghost" size="icon" aria-label="Alerts">
              <Bell aria-hidden="true" />
            </BaseButton>
          </Tooltip>
          <Tooltip text="Print the order">
            <BaseButton variant="ghost" size="icon" aria-label="Print the order">
              <Printer aria-hidden="true" />
            </BaseButton>
          </Tooltip>
        </Example>
      </div>
    </Specimen>
  );
}

function ResultSpecimen() {
  return (
    <Specimen
      ids={["O6"]}
      title="Result of a flow"
      rule="After several steps people get a full answer: what happened, what comes next. A small save only needs a toast."
    >
      <MultipageModal>
        <ResultButtons />
        {successErrorModalPages()}
      </MultipageModal>
    </Specimen>
  );
}

function ResultButtons() {
  const { open } = useMultipageModalSelector();
  return (
    <div className="flex flex-wrap gap-3">
      <BaseButton
        variant="soft"
        onClick={() =>
          open(MODAL_KEYS.success, {
            title: "Invitation sent",
            message: "We emailed sadia@example.com a link that works for 7 days.",
          })
        }
      >
        It worked
      </BaseButton>
      <BaseButton
        variant="soft"
        onClick={() =>
          open(MODAL_KEYS.error, {
            title: "Invitation not sent",
            message: "sadia@example.com already works here. Open Team to change what they can do.",
          })
        }
      >
        It failed
      </BaseButton>
    </div>
  );
}
