import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { Heading } from "@/modules/shared/site/Heading";

const buyPoints = [
  "Draft orders from the reorder planner",
  "Manager approval limits set by the owner",
  "Good, damaged and missing at the dock",
  "Batch and expiry recorded on arrival",
  "Pay suppliers only for good pieces",
];
const sellPoints = [
  "Stock reserved the moment you confirm",
  "Pick lists in shelf order",
  "Scan to pick, wrong batch rejected",
  "6-digit delivery code at the shop",
  "Dues, part payments and returns in one place",
];

type TRow = [name: string, detail: string, value: string, status: string];

// Sample rows from the design; the statuses are the PRD names.
const purchaseRows: TRow[] = [
  ["Sunline Beverages", "PO-1046 · 100 cases", "৳62,000", "Reorder planner"],
  ["Golden Grain Mills", "PO-1044 · 3 lines", "৳1,18,400", "Accepted"],
  ["Riverbank Dairy", "PO-1043 · 2 lines", "৳84,000", "Partly received"],
];
const salesRows: TRow[] = [
  ["City Mart, Banani", "SO-5541 · 4 lines", "৳52,605", "Confirmed"],
  ["Daily Bazar, Uttara", "SO-5530 · 2 lines", "৳22,400", "Picking"],
  ["FreshCart Online", "SO-5527 · 5 lines", "৳36,750", "Out for delivery"],
];

export function DemoSection() {
  return (
    <section aria-labelledby="demo-heading" className="py-24">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <Heading id="demo-heading" eyebrow="See it work" align="center">
          Everything you need, from <span className="site-underline">purchase to delivery</span>
        </Heading>

        <DemoRow
          title="Buy on time, check what arrives"
          text="Approve a purchase order, check the delivery at the dock, and watch the stock update itself, all in one flow."
          points={buyPoints}
          href="/features#receive"
        >
          <OrderList title="All purchase orders" rows={purchaseRows} action="Approve PO-1046" />
          <Screen kicker="Receiving" note="GRN-222 · PO-1046 · Sunline Beverages">
            <Numbers
              items={[
                ["Arrived", "100"],
                ["Good", "96"],
                ["Damaged", "4"],
              ]}
            />
            <p>✓ Packaging intact</p>
            <p>✓ Expiry more than 60 days away</p>
          </Screen>
          <Screen kicker="Stock updated" note="Mango juice 1L · Shelf A-3-12" stamp="RECEIVED">
            <Numbers
              items={[
                ["On hand", "192"],
                ["Reserved", "34"],
                ["Available", "158"],
              ]}
            />
            <p className="text-muted">Ledger entry · +96 · Rafi H. · 10:42</p>
          </Screen>
        </DemoRow>

        <DemoRow
          title="Sell what you have, ship it fast"
          text="Confirming an order reserves its stock and sends it to the pick list. The shop's 6-digit code marks it delivered."
          points={sellPoints}
          href="/features#reserve"
          reverse
        >
          <OrderList title="All sales orders" rows={salesRows} action="Send to pick list" />
          <Screen kicker="Pick list" note="SO-5541 · in shelf order">
            <p>A-3-12 · Mango juice × 10 ✓</p>
            <p>B-2-31 · Rice 5kg × 60 ✓</p>
            <p>A-1-04 · Green tea × 20 · Scanning</p>
          </Screen>
          <Screen
            kicker="Shipment"
            note="SO-5541 · City Mart, Banani · van DM-12"
            stamp="DELIVERED"
          >
            <p>Packed → Out for delivery → Delivered</p>
            <p className="text-muted">Delivery code entered by Habib · 15:42</p>
          </Screen>
        </DemoRow>
      </div>
    </section>
  );
}

type TDemoRowProps = {
  title: string;
  text: string;
  points: string[];
  href: string;
  reverse?: boolean;
  // Three screens that take turns.
  children: ReactNode;
};

function DemoRow(props: TDemoRowProps) {
  const { title, text, points, href, reverse, children } = props;

  return (
    <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">
      <div
        aria-hidden="true"
        className={cn("rounded-lg bg-surface-soft p-4 sm:p-8", reverse && "lg:order-2")}
      >
        <div className="grid *:col-start-1 *:row-start-1">{children}</div>
      </div>
      <div className="flex flex-col gap-5">
        <h3 className="text-display-md">{title}</h3>
        <p className="text-lead text-muted">{text}</p>
        <ul className="flex flex-col gap-3">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-site" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <Link href={href} className="w-fit font-semibold text-site-strong">
          Learn more →
        </Link>
      </div>
    </div>
  );
}

type TOrderListProps = {
  title: string;
  rows: TRow[];
  action: string;
};

function OrderList(props: TOrderListProps) {
  const { title, rows, action } = props;

  return (
    <div className="site-turn flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-5 text-body-sm">
      <p className="font-bold">{title}</p>
      {rows.map(([name, detail, value, status]) => (
        <p key={name} className="flex justify-between gap-3 border-t border-hairline-soft pt-3">
          <span>
            <strong className="block">{name}</strong>
            <span className="text-muted">{detail}</span>
          </span>
          <span className="text-right">
            <strong className="block">{value}</strong>
            <span className="text-muted">{status}</span>
          </span>
        </p>
      ))}
      <span className="w-fit self-end rounded-sm bg-site px-4 py-2 font-semibold text-canvas">
        {action}
      </span>
    </div>
  );
}

type TScreenProps = {
  kicker: string;
  note: string;
  stamp?: string;
  children: ReactNode;
};

function Screen(props: TScreenProps) {
  const { kicker, note, stamp, children } = props;

  return (
    <div className="site-turn relative flex flex-col justify-center gap-3 rounded-md border border-hairline bg-canvas p-5 text-body-sm">
      <p>
        <span className="block font-bold uppercase">{kicker}</span>
        <span className="text-muted">{note}</span>
      </p>
      {children}
      {stamp && (
        <span className="absolute right-4 bottom-4 -rotate-12 rounded-sm border-3 border-success px-3 py-1 font-bold text-success">
          {stamp}
        </span>
      )}
    </div>
  );
}

function Numbers(props: { items: [label: string, value: string][] }) {
  const { items } = props;

  return (
    <p className="grid grid-cols-3 gap-2 text-center">
      {items.map(([label, value]) => (
        <span key={label} className="rounded-sm bg-surface-soft p-3">
          <span className="block text-muted">{label}</span>
          <strong className="text-display-sm">{value}</strong>
        </span>
      ))}
    </p>
  );
}
