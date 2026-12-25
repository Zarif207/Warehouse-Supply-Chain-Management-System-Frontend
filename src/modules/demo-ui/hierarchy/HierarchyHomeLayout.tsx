"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { Disclosure } from "../kit/Disclosure";
import { Facts, StatStrip } from "../kit/Facts";
import { FilterChip } from "../kit/FilterChip";
import { PageHeading, SectionHeading } from "../kit/Headings";
import { Notice } from "../kit/Notice";
import { Status, type TStatusTone } from "../kit/Status";
import { Example, Specimen } from "../lab/Specimen";

export function HierarchyHomeLayout() {
  return (
    <>
      <PageHeading title="Hierarchy" />
      <ButtonSpecimen />
      <SelectionSpecimen />
      <StatusSpecimen />
      <NumberSpecimen />
      <DetailSpecimen />
    </>
  );
}

function ButtonSpecimen() {
  return (
    <Specimen
      ids={["H1", "H3"]}
      title="Buttons"
      rule="One pink button in a view: the step most people take next. The rest are grey, or only text. Red is kept for what cannot be undone, and its label names the thing."
    >
      <div className="rounded-md bg-surface-soft p-5">
        <SectionHeading
          title="PO-2041"
          actions={
            <>
              <BaseButton variant="ghost">Print</BaseButton>
              <BaseButton variant="soft">Save draft</BaseButton>
              <BaseButton>Send for approval</BaseButton>
            </>
          }
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-2xl text-left">
          <thead className="text-muted">
            <tr>
              {["Role", "Normal", "Saving", "Switched off"].map((heading) => (
                <th key={heading} className="pb-2 text-caption">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {buttonRoles.map((role) => (
              <tr key={role.name} className="border-t border-hairline-soft">
                <td className="py-3 pr-6">
                  <p className="text-title-md">{role.name}</p>
                  <p className="text-body-sm text-muted">{role.use}</p>
                </td>
                <td className="py-3 pr-6">
                  <BaseButton variant={role.variant}>{role.label}</BaseButton>
                </td>
                <td className="py-3 pr-6">
                  <BaseButton variant={role.variant} isLoading>
                    {role.label}
                  </BaseButton>
                </td>
                <td className="py-3">
                  <BaseButton variant={role.variant} disabled>
                    {role.label}
                  </BaseButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="max-w-3xl text-body-md text-muted">
        A button that is switched off never leaves people guessing: say next to it what is missing,
        or leave it on and explain after the click.
      </p>
    </Specimen>
  );
}

const buttonRoles = [
  { name: "Main", use: "The next step", variant: "primary", label: "Save order" },
  { name: "Second", use: "Other real choices", variant: "soft", label: "Save draft" },
  { name: "Quiet", use: "Row and toolbar actions", variant: "ghost", label: "Print" },
  { name: "Delete", use: "Cannot be undone", variant: "danger", label: "Delete draft" },
] as const;

function SelectionSpecimen() {
  const [chips, setChips] = useState(["Dhaka"]);
  const [row, setRow] = useState("PO-2041");
  const toggle = (name: string) =>
    setChips((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );

  return (
    <Specimen
      ids={["H2"]}
      title="Selected, not selected, switched off"
      rule="Selected is ink on grey with heavier text and a tick. It never borrows the pink of the main button, so a filter cannot look like an action."
    >
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <Example title="Filters" className="flex flex-wrap gap-2">
          {["Dhaka", "Chattogram", "Narayanganj"].map((name) => (
            <FilterChip key={name} isOn={chips.includes(name)} onClick={() => toggle(name)}>
              {name}
            </FilterChip>
          ))}
        </Example>
        <Example title="Rows" className="flex flex-col gap-1">
          {["PO-2041", "PO-2040", "PO-2039"].map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === row}
              disabled={id === "PO-2039"}
              onClick={() => setRow(id)}
              className={cn(
                "flex min-h-12 items-center justify-between rounded-sm px-4 text-left text-body-md disabled:text-muted-soft",
                id === row ? "bg-surface-strong font-semibold" : "enabled:hover:bg-surface-soft",
              )}
            >
              {id}
              {id === "PO-2039" ? <span className="text-body-sm">Closed</span> : null}
            </button>
          ))}
        </Example>
      </div>
    </Specimen>
  );
}

const statuses: { label: string; tone: TStatusTone; meaning: string }[] = [
  { label: "Draft", tone: "neutral", meaning: "Nothing has happened yet" },
  { label: "Accepted", tone: "progress", meaning: "Moving, nobody has to act" },
  { label: "Received", tone: "done", meaning: "Finished well" },
  { label: "Cancelled", tone: "stopped", meaning: "Finished, and not coming back" },
  { label: "Waiting for approval", tone: "waiting", meaning: "Someone must decide" },
  { label: "Declined", tone: "problem", meaning: "Something went wrong" },
];

function StatusSpecimen() {
  return (
    <Specimen
      ids={["H4"]}
      title="Status"
      rule="An icon and a word, so the meaning survives without colour. Only the two that ask someone to act get a filled background."
    >
      <ul className="grid gap-x-12 sm:grid-cols-2">
        {statuses.map((status) => (
          <li
            key={status.label}
            className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 border-t border-hairline-soft py-2"
          >
            <Status tone={status.tone}>{status.label}</Status>
            <span className="text-body-sm text-muted">{status.meaning}</span>
          </li>
        ))}
      </ul>
    </Specimen>
  );
}

function NumberSpecimen() {
  return (
    <Specimen
      ids={["H5"]}
      title="Important numbers"
      rule="The number is the largest thing, its name is small and muted. A note appears only when the number needs one, and only a real problem is coloured."
    >
      <StatStrip
        items={[
          { label: "Stock value (BDT)", value: "1,420,000" },
          { label: "Orders to pack", value: "18" },
          {
            label: "Running low",
            value: "6",
            note: <Status tone="waiting">2 run out today</Status>,
          },
          { label: "Shops owe you (BDT)", value: "86,400", note: "12,000 is late" },
        ]}
      />
      <Notice
        tone="warning"
        title="Mango juice 250 ml runs out today"
        action={
          <BaseButton variant="soft" size="sm" className="self-start bg-canvas sm:self-center">
            <Plus aria-hidden="true" />
            Order more
          </BaseButton>
        }
      >
        90 pieces left, 120 sold on a normal day.
      </Notice>
    </Specimen>
  );
}

function DetailSpecimen() {
  return (
    <Specimen
      ids={["H6"]}
      title="Details on request"
      rule="Show what everyone needs. Put the rest one click away, and name what is hidden."
    >
      <div className="max-w-xl">
        <Facts
          items={[
            { term: "Supplier", value: "Meghna Beverages" },
            { term: "Arrives", value: "28 December" },
            { term: "Total", value: "BDT 48,600" },
          ]}
        />
        <Disclosure label="Who changed what">
          <Facts
            items={[
              { term: "Created", value: "Sadia, 20 December 10:12" },
              { term: "Sent for approval", value: "Sadia, 20 December 10:40" },
              { term: "Approved", value: "Shakil, 21 December 09:05" },
            ]}
          />
        </Disclosure>
        <div className="border-t border-hairline-soft pt-4">
          <BaseButton variant="ghost" className="-ml-6">
            <Trash2 aria-hidden="true" />
            Cancel order
          </BaseButton>
        </div>
      </div>
    </Specimen>
  );
}
