import { ChevronRight } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Facts, StatStrip } from "../kit/Facts";
import { PageHeading, SectionHeading } from "../kit/Headings";
import { Initials } from "../kit/Rows";
import { Status, type TStatusTone } from "../kit/Status";
import { Example, Specimen } from "../lab/Specimen";
import { OrdersTable } from "./OrdersTable";

export function DataHomeLayout() {
  return (
    <>
      <PageHeading title="Data" />
      <Specimen
        ids={["D1", "D2", "D3", "D6"]}
        title="Table"
        rule="Names on the left, numbers on the right in even digits, lines instead of boxes. Tick a row and the search row turns into its actions. On a phone the table becomes a list."
      >
        <OrdersTable />
      </Specimen>
      <ListSpecimen />
      <SummarySpecimen />
      <LongTextSpecimen />
    </>
  );
}

const tasks: { name: string; detail: string; due: string; tone: TStatusTone; status: string }[] = [
  {
    name: "Pick SO-0118",
    detail: "14 pieces, zone C",
    due: "11:00",
    tone: "waiting",
    status: "Late",
  },
  {
    name: "Put away GRN-0042",
    detail: "6 cartons, zone A",
    due: "13:00",
    tone: "progress",
    status: "Started",
  },
  {
    name: "Count shelf A-01-03",
    detail: "Mango juice",
    due: "16:00",
    tone: "neutral",
    status: "Not started",
  },
];

function ListSpecimen() {
  return (
    <Specimen
      ids={["D4"]}
      title="List"
      rule="For things people open one by one. The whole row is the target, and lines split the rows, not cards."
    >
      <ul className="flex flex-col divide-y divide-hairline-soft">
        {tasks.map((task) => (
          <li key={task.name}>
            <button
              type="button"
              className="relative isolate flex min-h-18 w-full items-center gap-4 rounded-sm py-3 text-left before:absolute before:-inset-x-3 before:inset-y-0 before:-z-10 before:rounded-sm hover:before:bg-surface-soft"
            >
              <span className="w-14 text-title-md tabular-nums">{task.due}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center">
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-title-md">{task.name}</span>
                  <span className="text-body-sm text-muted">{task.detail}</span>
                </span>
                <Status tone={task.tone}>{task.status}</Status>
              </span>
              <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </Specimen>
  );
}

const lastOrders = [
  { id: "PO-2048", tone: "neutral", status: "Draft", total: "BDT 48,600" },
  { id: "PO-2044", tone: "progress", status: "Accepted", total: "BDT 91,800" },
  { id: "PO-2032", tone: "done", status: "Received", total: "BDT 60,400" },
  { id: "PO-2021", tone: "done", status: "Received", total: "BDT 38,900" },
] as const;

function SummarySpecimen() {
  return (
    <Specimen
      ids={["D5", "D8"]}
      title="Numbers and record details"
      rule="Four numbers at most, in one strip. The facts of a record are a list of names and values, not a grid of small boxes."
    >
      <StatStrip
        items={[
          { label: "Open orders", value: "8" },
          { label: "Arriving this week", value: "3" },
          { label: "On the way (BDT)", value: "342,000" },
          {
            label: "Waiting for you",
            value: "2",
            note: <Status tone="waiting">Oldest 3 days</Status>,
          },
        ]}
      />
      <div className="grid gap-x-12 gap-y-8 border-t border-hairline-soft pt-8 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <SectionHeading title="Meghna Beverages" />
          <Facts
            items={[
              { term: "Contact", value: "Rafiq Hasan" },
              { term: "Phone", value: "01711 000 000" },
              { term: "Usual delivery", value: "4 days" },
              { term: "You owe", value: "BDT 91,800" },
            ]}
          />
        </div>
        <div className="flex flex-col gap-3">
          <SectionHeading title="Last orders" />
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {lastOrders.map((order) => (
              <li key={order.id} className="flex items-center gap-4 py-3">
                <span className="w-20 text-title-sm">{order.id}</span>
                <span className="flex-1">
                  <Status tone={order.tone}>{order.status}</Status>
                </span>
                <span className="text-body-sm tabular-nums">{order.total}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Specimen>
  );
}

const longName = "Jamuna Consumer Products and Distribution Limited, Chattogram Export Zone Branch";

function LongTextSpecimen() {
  return (
    <Specimen
      ids={["D7"]}
      title="Long text"
      rule="Names wrap where there is room. In a table row they are cut with dots, and the full name shows on hover and on the record. Numbers and statuses are never cut."
    >
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <Example title="In a row" className="flex items-center gap-4">
          <Initials name="Jamuna Consumer" />
          <span className="min-w-0 flex-1 truncate text-body-md" title={longName}>
            {longName}
          </span>
          <span className="text-body-md whitespace-nowrap tabular-nums">BDT 126,000</span>
        </Example>
        <Example title="In a title" className="flex items-start justify-between gap-4">
          <p className="min-w-0 text-display-md text-balance">{longName}</p>
          <BaseButton variant="soft">Edit</BaseButton>
        </Example>
      </div>
    </Specimen>
  );
}
