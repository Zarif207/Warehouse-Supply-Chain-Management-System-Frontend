import { Archive, Bell, Package, Pencil, Plus, Trash2, Truck } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { Facts } from "../kit/Facts";
import { PageHeading } from "../kit/Headings";
import { Notice } from "../kit/Notice";
import { Status } from "../kit/Status";
import { Example, Specimen } from "../lab/Specimen";
import { ContrastTable } from "./ContrastTable";

export function FoundationsHomeLayout() {
  return (
    <>
      <PageHeading title="Foundations" />
      <TypeSpecimen />
      <ColourSpecimen />
      <SurfaceSpecimen />
      <SpacingSpecimen />
      <RadiusSpecimen />
      <IconSpecimen />
      <ThemeSpecimen />
    </>
  );
}

const typeRoles = [
  { role: "Page title", style: "text-display-xl", size: "30 bold", sample: "Purchase orders" },
  {
    role: "Section, modal and drawer title",
    style: "text-display-lg",
    size: "24 bold",
    sample: "Opening stock and dues",
  },
  { role: "Group inside a section", style: "text-display-md", size: "20 bold", sample: "Goods" },
  { role: "Small group", style: "text-display-sm", size: "18 semibold", sample: "With shops" },
  {
    role: "Name in a row, notice title",
    style: "text-title-md",
    size: "16 semibold",
    sample: "Mango juice 250 ml",
  },
  {
    role: "Button, tab, choice",
    style: "text-title-sm",
    size: "16 medium",
    sample: "Send for approval",
  },
  {
    role: "Description, reading text",
    style: "text-body-md",
    size: "16 regular",
    sample: "Write down what you have today. You do this once.",
  },
  {
    role: "Table cell, second line",
    style: "text-body-sm",
    size: "15 regular",
    sample: "Dhaka, shelf A-01-03",
  },
  {
    role: "Table heading, help text",
    style: "text-caption",
    size: "14 medium",
    sample: "Ordered pieces",
  },
];

function TypeSpecimen() {
  return (
    <Specimen
      ids={["F1"]}
      title="Type"
      rule="Every step down is smaller and lighter. Titles are bold, never medium. Nothing is under 13 pixels."
    >
      <ul className="flex flex-col divide-y divide-hairline-soft">
        {typeRoles.map((item) => (
          <li
            key={item.style}
            className="flex flex-col gap-1 py-3.5 md:flex-row md:items-baseline md:gap-6"
          >
            <span className={cn(item.style, "min-w-0 flex-1 break-words")}>{item.sample}</span>
            <span className="text-body-sm text-muted md:w-64">{item.role}</span>
            <span className="text-body-sm text-muted tabular-nums md:w-28">{item.size}</span>
          </li>
        ))}
      </ul>
    </Specimen>
  );
}

function ColourSpecimen() {
  return (
    <Specimen
      ids={["F2", "F3"]}
      title="Text and accent colours"
      rule="Two text colours: ink for what people read, muted for what supports it. Pink marks the main action. The ratios are measured from this page, in the theme you are looking at."
    >
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <Example title="Text levels" className="flex flex-col gap-1">
            <p className="text-title-md">PO-2041 from Meghna Beverages</p>
            <p className="text-body-md text-muted">Due 28 December, to the Dhaka warehouse</p>
            <button type="button" disabled className="w-fit text-body-md text-muted-soft">
              Only for controls that are switched off
            </button>
          </Example>
          <Example title="Pink behind white text" className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col items-start gap-2">
              <span className="lab-before">
                <BaseButton>Save order</BaseButton>
              </span>
              <span className="text-body-sm text-muted">Today: 3.5 to 1, too weak</span>
            </div>
            <div className="flex flex-col items-start gap-2">
              <BaseButton>Save order</BaseButton>
              <span className="text-body-sm text-muted">Proposed: above 4.5 to 1</span>
            </div>
          </Example>
        </div>
        <ContrastTable />
      </div>
    </Specimen>
  );
}

function SurfaceSpecimen() {
  return (
    <Specimen
      ids={["F4", "F7"]}
      title="Surfaces and shadow"
      rule="Grey page, white panel, and a grey inset for one thing inside it. Never a card inside a card. Only something that floats above the page has a shadow."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md bg-surface-soft p-5">
          <p className="pb-3 text-body-sm text-muted">Page</p>
          <div className="flex flex-col gap-4 rounded-md bg-canvas p-5">
            <p className="text-body-sm text-muted">Panel</p>
            <p className="rounded-sm bg-surface-strong p-4 text-body-sm">
              Inset, for a code, a link or a total
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center rounded-md bg-surface-soft p-5">
          <div className="w-56 rounded-md border border-hairline bg-canvas p-2 shadow-float">
            {["Open order", "Copy as new", "Print"].map((item, index) => (
              <p
                key={item}
                className={cn(
                  "rounded-sm px-3 py-2 text-body-sm",
                  index === 0 && "bg-surface-soft",
                )}
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Specimen>
  );
}

const spaces = [
  { size: "4", bar: "w-1", use: "Title and its description" },
  { size: "8", bar: "w-2", use: "Label and field, icon and text" },
  { size: "12", bar: "w-3", use: "Buttons side by side" },
  { size: "24", bar: "w-6", use: "Fields in a form, groups in a panel, panels on a page" },
  { size: "32", bar: "w-8", use: "Panel padding (20 on a phone)" },
];

function SpacingSpecimen() {
  return (
    <Specimen
      ids={["F6"]}
      title="Spacing"
      rule="The gap says what belongs together: small inside a group, large between groups. Five steps cover every screen."
    >
      <ul className="flex flex-col divide-y divide-hairline-soft">
        {spaces.map((space) => (
          <li key={space.size} className="flex items-center gap-3 py-3">
            <span className="w-8 shrink-0 text-title-md tabular-nums">{space.size}</span>
            <span className="w-12 shrink-0">
              <span className={cn("block h-6 rounded-xs bg-ink", space.bar)} />
            </span>
            <span className="text-body-md text-muted">{space.use}</span>
          </li>
        ))}
      </ul>
    </Specimen>
  );
}

const corners = [
  { style: "h-12 w-28 rounded-full", name: "Full", use: "Buttons, fields, chips" },
  { style: "h-20 w-28 rounded-lg", name: "16", use: "Modals" },
  { style: "h-20 w-28 rounded-md", name: "12", use: "Panels, menus, notices" },
  { style: "h-12 w-28 rounded-sm", name: "8", use: "Rows and insets inside them" },
];

function RadiusSpecimen() {
  return (
    <Specimen
      ids={["F5"]}
      title="Corners"
      rule="Round means “you can press or type here”. Containers stay calm, so the round controls are easy to find."
    >
      <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {corners.map((corner) => (
          <li key={corner.name} className="flex flex-col justify-end gap-3">
            <span className={cn("border border-field-border bg-surface-soft", corner.style)} />
            <span className="flex flex-col">
              <span className="text-title-md">{corner.name}</span>
              <span className="text-body-sm text-muted">{corner.use}</span>
            </span>
          </li>
        ))}
      </ul>
    </Specimen>
  );
}

function IconSpecimen() {
  return (
    <Specimen
      ids={["F8"]}
      title="Icons"
      rule="16 pixels inside text, 20 in controls, 24 in an empty state. One line weight. An icon without words always has a name for screen readers and a tooltip."
    >
      <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
        <p className="flex items-center gap-1.5 text-body-sm">
          <Truck className="size-4 text-muted" aria-hidden="true" /> Arrives 28 December
        </p>
        <BaseButton variant="soft">
          <Plus aria-hidden="true" /> Add product
        </BaseButton>
        <div className="flex gap-1">
          {[Pencil, Archive, Trash2, Bell].map((Icon, index) => (
            <span key={index} className="flex size-10 items-center justify-center">
              <Icon className="size-5" aria-hidden="true" />
            </span>
          ))}
        </div>
        <span className="flex size-12 items-center justify-center rounded-full bg-surface-strong">
          <Package className="size-6 text-muted" aria-hidden="true" />
        </span>
      </div>
    </Specimen>
  );
}

function ThemeSpecimen() {
  return (
    <Specimen
      ids={["F9"]}
      title="Light and dark"
      rule="The same components with other token values. Dark panels are lighter than the page, because a shadow does not show there. The moon in the sidebar switches this whole lab."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {["lab-light", "lab-dark"].map((theme) => (
          <div
            key={theme}
            className={cn(theme, "min-w-0 rounded-md bg-surface-soft p-3 text-ink sm:p-6")}
          >
            <div className="flex flex-col gap-5 rounded-md bg-canvas p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-display-md">PO-2041</p>
                <Status tone="waiting">Waiting for approval</Status>
              </div>
              <Facts
                items={[
                  { term: "Supplier", value: "Meghna Beverages" },
                  { term: "Total", value: "BDT 48,600" },
                ]}
              />
              <Notice tone="warning" title="Above your limit">
                The owner must approve it.
              </Notice>
              <div className="flex gap-3">
                <BaseButton>Send</BaseButton>
                <BaseButton variant="soft">Save draft</BaseButton>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Specimen>
  );
}
