"use client";

import { Boxes, HandCoins, PackageCheck, PackageOpen, PackageX, Printer } from "lucide-react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ConfirmButton } from "../kit/ConfirmButton";
import { StatCards, TagFacts } from "../kit/Facts";
import { PanelHeading } from "../kit/Headings";
import { IconTile } from "../kit/IconTile";
import { Notice } from "../kit/Notice";
import { Panel } from "../kit/Panel";
import { Status } from "../kit/Status";
import { History } from "./History";
import { ScreenHeader } from "./ScreenHeader";

export function OrderPage() {
  return (
    <>
      <ScreenHeader
        icon={PackageOpen}
        tone="amber"
        trail="Purchase orders"
        title="PO-2041"
        below={
          <>
            <Status tone="progress">Partly received</Status>
            <span>Surma Rice Mill</span>
            <span>Dhaka warehouse</span>
          </>
        }
        actions={
          <>
            <BaseButton variant="ghost" onClick={() => window.print()}>
              <Printer aria-hidden="true" />
              Print
            </BaseButton>
            <ConfirmButton
              trigger={{ children: "Close order" }}
              title="Close PO-2041?"
              consequence="60 bags have not arrived. Surma Rice Mill stops sending them, and you pay BDT 174,200 for the 520 good ones."
              keepLabel="Keep waiting"
              confirmLabel="Close order"
              onConfirm={() => toast.success("PO-2041 closed")}
            />
          </>
        }
      />
      <Notice tone="warning" title="60 bags are 2 days late">
        They were promised for 23 December. Call Rahim, 01711 000 000.
      </Notice>
      <Panel>
        <StatCards
          items={[
            { icon: Boxes, tone: "blue", label: "Ordered", value: "600" },
            { icon: PackageCheck, tone: "green", label: "Arrived good", value: "520" },
            {
              icon: PackageX,
              tone: "red",
              label: "Damaged",
              value: "20",
              note: "In quarantine, Q-01",
            },
            {
              icon: HandCoins,
              tone: "amber",
              label: "You owe (BDT)",
              value: "174,200",
              note: "Only for the good ones",
            },
          ]}
        />
        <div className="flex flex-col gap-3">
          <div className="flex h-3 gap-1 overflow-hidden rounded-full" aria-hidden="true">
            <span className="flex-52 bg-success" />
            <span className="flex-2 bg-error-strong" />
            <span className="flex-6 bg-surface-strong" />
          </div>
          <p className="text-body-sm text-muted">
            520 good, 20 damaged and 60 still to come, of 600 bags
          </p>
        </div>
      </Panel>
      <div className="grid items-start gap-6 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <PanelHeading title="Goods" count={1} />
          <div className="flex items-center gap-4">
            <IconTile icon={Boxes} tone="amber" className="size-14" />
            <div className="flex flex-col">
              <span className="text-display-sm">Miniket rice 5 kg</span>
              <span className="text-body-md text-muted">600 bags, BDT 335 each</span>
            </div>
          </div>
          <TagFacts
            items={[
              { term: "SKU", value: "MR-5K" },
              { term: "Order total", value: "BDT 201,000" },
              { term: "Shelf", value: "B-02-01" },
              { term: "Batch", value: "MR-2612, ends 30 June 2027" },
              { term: "Receipt", value: "GRN-236, by Jamal" },
            ]}
          />
        </Panel>
        <Panel>
          <PanelHeading title="History" />
          <History
            steps={[
              { title: "Sadia made the order", detail: "14 December, 10:05" },
              { title: "Shakil approved it", detail: "14 December, 11:30" },
              { title: "Surma Rice Mill accepted", detail: "15 December, for the 23rd" },
              { title: "Jamal received 540 bags", detail: "23 December, 20 were damaged" },
              { title: "Waiting for 60 bags", detail: "2 days late", isWaiting: true },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}
