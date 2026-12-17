import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";

type TStep = {
  title: string;
  text: string;
  points: string[];
  // Sample rows for the small preview card. Real data comes from the app.
  caption: string;
  rows: { name: string; detail: string; value: string; status: string }[];
};

// Copy and sample rows follow docs/design Home, "See it work".
const steps: TStep[] = [
  {
    title: "Buy on time, check what arrives",
    text: "Approve a purchase order, check the delivery at the dock, and watch the stock update itself, all in one flow.",
    points: [
      "Draft orders from the reorder planner",
      "Manager approval limits set by the owner",
      "Good, damaged and missing at the dock",
      "Batch and expiry recorded on arrival",
      "Pay suppliers only for good pieces",
    ],
    caption: "All purchase orders",
    rows: [
      {
        name: "Sunline Beverages",
        detail: "PO-1046 · 100 cases",
        value: "৳62,000",
        status: "Reorder planner",
      },
      {
        name: "Golden Grain Mills",
        detail: "PO-1044 · 3 lines",
        value: "৳1,18,400",
        status: "Accepted",
      },
      {
        name: "Riverbank Dairy",
        detail: "PO-1043 · 2 lines",
        value: "৳84,000",
        status: "Partly received",
      },
    ],
  },
  {
    title: "Sell what you have, ship it fast",
    text: "Confirming an order reserves its stock and sends it to the pick list. The shop's 6-digit code marks it delivered.",
    points: [
      "Stock reserved the moment you confirm",
      "Pick lists in shelf order",
      "Scan to pick, wrong batch rejected",
      "6-digit delivery code at the shop",
      "Dues, part payments and returns in one place",
    ],
    caption: "All sales orders",
    rows: [
      {
        name: "City Mart, Banani",
        detail: "SO-5541 · 4 lines",
        value: "৳52,605",
        status: "Reserved",
      },
      {
        name: "Daily Bazar, Uttara",
        detail: "SO-5530 · 2 lines",
        value: "৳22,400",
        status: "Picking",
      },
      {
        name: "FreshCart Online",
        detail: "SO-5527 · 5 lines",
        value: "৳36,750",
        status: "Shipped",
      },
    ],
  },
];

export function WorkflowSection() {
  return (
    <section id="how-it-works" aria-labelledby="workflow-heading" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-caption text-primary-active">See it work</p>
          <h2 id="workflow-heading" className="text-display-lg">
            Everything you need, from purchase to delivery
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-16">
          {steps.map((step, index) => (
            <div key={step.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <h3 className="text-display-md">{step.title}</h3>
                <p className="mt-3 text-body-md text-muted">{step.text}</p>
                <ul className="mt-6 flex flex-col gap-3 text-body-md">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <Card className="overflow-hidden">
                <p className="border-b border-hairline px-5 py-4 text-title-md">{step.caption}</p>
                <ul className="divide-y divide-hairline">
                  {step.rows.map((row) => (
                    <li
                      key={row.name}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <span className="flex flex-col">
                        <strong className="text-title-sm">{row.name}</strong>
                        <span className="text-body-sm text-muted">{row.detail}</span>
                      </span>
                      <span className="flex flex-col items-end">
                        <strong className="text-title-sm">{row.value}</strong>
                        <span className="text-body-sm text-muted">{row.status}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
