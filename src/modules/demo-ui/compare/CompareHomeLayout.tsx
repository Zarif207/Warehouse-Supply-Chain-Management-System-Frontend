import {
  Boxes,
  Check,
  CircleX,
  Package,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  Truck,
} from "lucide-react";
import type { ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { Facts, StatStrip } from "../kit/Facts";
import { PageHeading, SectionHeading } from "../kit/Headings";
import { Status } from "../kit/Status";
import { Specimen } from "../lab/Specimen";

export function CompareHomeLayout() {
  return (
    <>
      <PageHeading title="Good and bad" />
      <Hierarchy />
      <Decoration />
      <Spacing />
      <Contrast />
      <Tables />
      <Actions />
      <Generic />
    </>
  );
}

type TPairProps = {
  bad: ReactNode;
  good: ReactNode;
  badWhy: string;
  goodWhy: string;
  // Shows the bad side with today's tokens instead of the proposed ones.
  isBefore?: boolean;
};

function Pair(props: TPairProps) {
  const { bad, good, badWhy, goodWhy, isBefore = false } = props;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <figure className="flex min-w-0 flex-col gap-3">
        <div
          inert
          className={cn(
            "flex flex-1 flex-col justify-center overflow-hidden rounded-md border border-hairline-soft bg-surface-soft p-5 text-ink",
            isBefore && "lab-before",
          )}
        >
          {bad}
        </div>
        <figcaption className="flex items-start gap-2 text-body-md">
          <CircleX className="mt-0.5 size-5 shrink-0 text-error-strong" aria-hidden="true" />
          <span>
            <strong className="font-semibold">Avoid.</strong> {badWhy}
          </span>
        </figcaption>
      </figure>
      <figure className="flex min-w-0 flex-col gap-3">
        <div
          inert
          className="flex flex-1 flex-col justify-center overflow-hidden rounded-md border border-hairline-soft bg-surface-soft p-5"
        >
          {good}
        </div>
        <figcaption className="flex items-start gap-2 text-body-md">
          <Check className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
          <span>
            <strong className="font-semibold">Do.</strong> {goodWhy}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

function Hierarchy() {
  return (
    <Specimen
      ids={["F1"]}
      title="Weak or strong hierarchy"
      rule="The eye should land on the title first."
    >
      <Pair
        isBefore
        bad={
          <div className="flex items-start justify-between gap-4 rounded-md bg-canvas p-5">
            <div className="flex flex-col gap-1">
              <p className="text-display-lg">Opening stock and dues</p>
              <p className="text-body-sm text-muted">
                Write down what you have today. You do this once.
              </p>
            </div>
            <BaseButton>Save</BaseButton>
          </div>
        }
        badWhy="The title is large but thin, and the line under it is small. The button wins."
        good={
          <div className="rounded-md bg-canvas p-5">
            <SectionHeading
              title="Opening stock and dues"
              description="Write down what you have today. You do this once."
              actions={<BaseButton>Save</BaseButton>}
            />
          </div>
        }
        goodWhy="Bold title, readable line, then the button. Size and weight agree."
      />
    </Specimen>
  );
}

function Decoration() {
  return (
    <Specimen
      ids={["F4", "F7"]}
      title="Decorated or restrained"
      rule="If you can remove it and nobody misses anything, remove it."
    >
      <Pair
        bad={
          <div className="flex flex-col gap-3 rounded-xl border border-luxe bg-canvas p-5 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-lg bg-linear-to-br from-luxe to-primary text-on-primary">
                <Sparkles className="size-6" />
              </span>
              <div className="flex flex-col">
                <span className="text-title-md">Meghna Beverages</span>
                <span className="text-body-sm text-muted">Trusted supplier partner</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">Active</Badge>
              <Badge variant="outline">Juice</Badge>
              <Badge variant="outline">Water</Badge>
              <Badge>4 days</Badge>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-hairline p-3 shadow-float">
                <p className="text-caption text-muted">Orders</p>
                <p className="text-title-md">12</p>
              </div>
              <div className="rounded-lg border border-hairline p-3 shadow-float">
                <p className="text-caption text-muted">You owe</p>
                <p className="text-title-md">BDT 91,800</p>
              </div>
            </div>
          </div>
        }
        badWhy="Gradient, shadows, four badges and boxes in a box, for three facts."
        good={
          <div className="flex flex-col gap-2 rounded-md bg-canvas p-5">
            <p className="text-display-md">Meghna Beverages</p>
            <Facts
              items={[
                { term: "Open orders", value: "12" },
                { term: "Usual delivery", value: "4 days" },
                { term: "You owe", value: "BDT 91,800" },
              ]}
            />
          </div>
        }
        goodWhy="The same facts, in one place, in the order people ask for them."
      />
    </Specimen>
  );
}

const orderLines = [
  { name: "Mango juice", pieces: "240" },
  { name: "Orange juice", pieces: "120" },
  { name: "Lychee drink", pieces: "60" },
];

function Spacing() {
  return (
    <Specimen
      ids={["F6"]}
      title="Loose or balanced spacing"
      rule="Equal gaps everywhere hide what belongs together."
    >
      <Pair
        bad={
          <div className="flex flex-col gap-8 rounded-md bg-canvas p-10">
            <p className="text-title-md">Goods</p>
            {orderLines.map((line) => (
              <div key={line.name} className="flex flex-col gap-8">
                <p className="text-body-md">{line.name}</p>
              </div>
            ))}
          </div>
        }
        badWhy="Everything is 32 apart, so four lines fill the screen and the numbers fell off."
        good={
          <div className="flex flex-col gap-2 rounded-md bg-canvas p-5">
            <p className="text-display-md">Goods</p>
            <ul className="flex flex-col divide-y divide-hairline-soft">
              {orderLines.map((line) => (
                <li key={line.name} className="flex justify-between py-3 text-body-md">
                  {line.name}
                  <span className="tabular-nums">{line.pieces}</span>
                </li>
              ))}
            </ul>
          </div>
        }
        goodWhy="8 between title and list, 24 between rows. Twice as much fits, and it reads faster."
      />
    </Specimen>
  );
}

function Contrast() {
  return (
    <Specimen
      ids={["F2", "F3"]}
      title="Pale or readable"
      rule="Warehouses are bright, and phones are cheap. Quiet text still has to be read."
    >
      <Pair
        bad={
          <div className="lab-before flex flex-col items-start gap-3 rounded-md bg-canvas p-5 text-ink">
            <p className="text-title-md">Shelf A-01-03</p>
            <p className="text-body-sm text-muted-soft">90 pieces, ends 14 March 2027</p>
            <BaseButton>Move goods</BaseButton>
          </div>
        }
        badWhy="Grey text at 3.1 to 1 and white on pink at 3.5. Both are under the 4.5 minimum."
        good={
          <div className="flex flex-col items-start gap-3 rounded-md bg-canvas p-5">
            <p className="text-title-md">Shelf A-01-03</p>
            <p className="text-body-sm text-muted">90 pieces, ends 14 March 2027</p>
            <BaseButton>Move goods</BaseButton>
          </div>
        }
        goodWhy="Still quieter than the title, but above 4.5 in both places."
      />
    </Specimen>
  );
}

const tableRows = [
  { id: "PO-2047", supplier: "Padma Foods", status: "Waiting for approval", total: "126,000" },
  { id: "PO-2044", supplier: "Meghna Beverages", status: "Accepted", total: "91,800" },
  { id: "PO-2040", supplier: "Sylhet Tea House", status: "Received", total: "35,600" },
];

function Tables() {
  return (
    <Specimen
      ids={["D1", "H4"]}
      title="Cluttered or organised table"
      rule="Lines for reading across, alignment for reading down."
    >
      <Pair
        bad={
          <table className="w-full border border-hairline bg-canvas text-center text-caption-sm">
            <thead className="bg-ink text-canvas">
              <tr>
                {["ID", "SUPPLIER", "STATUS", "TOTAL", "ACTION"].map((heading) => (
                  <th key={heading} className="border border-hairline p-2">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, index) => (
                <tr key={row.id} className={index % 2 === 0 ? "bg-surface-strong" : undefined}>
                  <td className="border border-hairline p-2">{row.id}</td>
                  <td className="border border-hairline p-2">{row.supplier}</td>
                  <td className="border border-hairline p-2">
                    <Badge variant="primary">{row.status}</Badge>
                  </td>
                  <td className="border border-hairline p-2">BDT {row.total}</td>
                  <td className="border border-hairline p-2 text-primary underline">View Edit</td>
                </tr>
              ))}
            </tbody>
          </table>
        }
        badWhy="Boxes, stripes, capitals and a pink badge in every row. Centred numbers cannot be compared."
        good={
          <table className="w-full rounded-md bg-canvas text-left text-body-sm">
            <thead className="border-b border-hairline text-muted">
              <tr>
                <th className="p-3 text-caption">Order</th>
                <th className="p-3 text-caption">Status</th>
                <th className="p-3 text-right text-caption">Total (BDT)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline-soft">
              {tableRows.map((row) => (
                <tr key={row.id}>
                  <td className="p-3">
                    <p className="text-title-md">{row.id}</p>
                    <p className="text-muted">{row.supplier}</p>
                  </td>
                  <td className="p-3">
                    <Status
                      isInColumn
                      tone={
                        row.status === "Received"
                          ? "done"
                          : row.status === "Accepted"
                            ? "progress"
                            : "waiting"
                      }
                    >
                      {row.status}
                    </Status>
                  </td>
                  <td className="p-3 text-right tabular-nums">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        }
        goodWhy="One badge, on the row that waits for you. The currency is said once, in the heading."
      />
    </Specimen>
  );
}

function Actions() {
  return (
    <Specimen
      ids={["H1", "O4"]}
      title="Misleading or clear actions"
      rule="The button that destroys something must not look like the one that saves it."
    >
      <Pair
        bad={
          <div className="flex flex-col gap-4 rounded-md bg-canvas p-5">
            <p className="text-title-md">Are you sure?</p>
            <p className="text-body-md">This action cannot be undone.</p>
            <div className="flex gap-3">
              <BaseButton>No</BaseButton>
              <BaseButton>Yes</BaseButton>
            </div>
          </div>
        }
        badWhy="Two equal pink buttons, and you have to remember what you were asked."
        good={
          <div className="flex flex-col gap-4 rounded-md bg-canvas p-5">
            <p className="text-display-md">Delete PO-2048?</p>
            <p className="text-body-md">
              The draft and its 4 products are gone for good. The supplier has not seen it.
            </p>
            <div className="flex gap-3">
              <BaseButton variant="soft">Keep draft</BaseButton>
              <BaseButton variant="danger">Delete draft</BaseButton>
            </div>
          </div>
        }
        goodWhy="Each button makes sense on its own, and red means one thing only."
      />
    </Specimen>
  );
}

const genericStats = [
  { icon: Package, label: "Total Products", value: "1,284" },
  { icon: Truck, label: "Active Orders", value: "42" },
  { icon: Boxes, label: "Stock Items", value: "9,820" },
  { icon: TrendingUp, label: "Growth", value: "+24.5%" },
];

function Generic() {
  return (
    <Specimen
      ids={["D5", "H5"]}
      title="Generic or made for this job"
      rule="A manager opens the dashboard to find out what to do now."
    >
      <Pair
        bad={
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-title-md">Welcome back, Sadia! 👋</p>
              <p className="text-body-sm text-muted">
                Here’s what’s happening with your business today.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {genericStats.map((stat) => (
                <div key={stat.label} className="rounded-lg bg-canvas p-4 shadow-float">
                  <span className="flex size-10 items-center justify-center rounded-md bg-primary-soft text-primary">
                    <stat.icon className="size-5" />
                  </span>
                  <p className="pt-3 text-body-sm text-muted">{stat.label}</p>
                  <p className="text-display-md">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        }
        badWhy="Four equal cards of totals. Nothing here tells anyone what to do next."
        good={
          <div className="flex flex-col gap-6 rounded-md bg-canvas p-5">
            <p className="flex items-center gap-2 text-display-md">
              <TriangleAlert className="size-5 text-warning" aria-hidden="true" />2 products run out
              today
            </p>
            <StatStrip
              items={[
                { label: "Orders to pack", value: "18" },
                { label: "Trucks arriving", value: "3" },
              ]}
            />
          </div>
        }
        goodWhy="The problem first, then today’s work. Totals live in the reports."
      />
    </Specimen>
  );
}
