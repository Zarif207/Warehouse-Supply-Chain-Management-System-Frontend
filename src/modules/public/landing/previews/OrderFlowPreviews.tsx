import type { ReactNode } from "react";
import { formatTaka } from "@/lib/format";
import { cn } from "@/lib/cn";
import { StatusChip, type TStatusTone } from "@/modules/shared/status/StatusChip";

type TSampleOrder = {
  party: string;
  detail: string;
  amount: number;
  status: string;
  tone: TStatusTone;
};

const PURCHASE_ORDERS: TSampleOrder[] = [
  {
    party: "Sunline Beverages",
    detail: "PO-1046 · 100 cases",
    amount: 62000,
    status: "Reorder planner",
    tone: "neutral",
  },
  {
    party: "Golden Grain Mills",
    detail: "PO-1044 · 3 lines",
    amount: 118400,
    status: "Accepted",
    tone: "info",
  },
  {
    party: "Riverbank Dairy",
    detail: "PO-1043 · 2 lines",
    amount: 84000,
    status: "Partly received",
    tone: "warning",
  },
];

const SALES_ORDERS: TSampleOrder[] = [
  {
    party: "City Mart, Banani",
    detail: "SO-5541 · 4 lines",
    amount: 52605,
    status: "Reserved",
    tone: "warning",
  },
  {
    party: "Daily Bazar, Uttara",
    detail: "SO-5530 · 2 lines",
    amount: 22400,
    status: "Picking",
    tone: "info",
  },
  {
    party: "FreshCart Online",
    detail: "SO-5527 · 5 lines",
    amount: 36750,
    status: "Shipped",
    tone: "success",
  },
];

const PICK_LIST = [
  { shelf: "A-3-12", item: "Mango juice × 10", isPicked: true },
  { shelf: "B-2-31", item: "Rice 5kg × 60", isPicked: true },
  { shelf: "A-1-04", item: "Green tea × 20", isPicked: false },
];

// Both previews are decorative samples. The parent hides them from screen readers.
export function PurchasePreview() {
  return (
    <div>
      <OrderList title="All purchase orders" action="Approve PO-1046" orders={PURCHASE_ORDERS} />
      <StepCard title="Receiving" detail="GRN-222 · PO-1046 · Sunline Beverages">
        <div className="grid grid-cols-3 gap-2 text-center">
          <Count label="Arrived" value="100" className="bg-surface-soft" />
          <Count label="Good" value="96" className="bg-success-soft text-success" />
          <Count label="Damaged" value="4" className="bg-error-soft text-error-strong" />
        </div>
      </StepCard>
    </div>
  );
}

export function SalesPreview() {
  return (
    <div>
      <OrderList title="All sales orders" action="Send to pick list" orders={SALES_ORDERS} />
      <StepCard title="Pick list" detail="SO-5541 · in shelf order">
        <div className="flex flex-col gap-2">
          {PICK_LIST.map((line) => (
            <p
              key={line.shelf}
              className={cn(
                "flex justify-between gap-2 rounded-sm border px-2.5 py-2",
                line.isPicked ? "border-surface-soft bg-surface-soft" : "border-primary",
              )}
            >
              <span>
                <strong>{line.shelf}</strong> · {line.item}
              </span>
              {line.isPicked ? (
                <span className="font-semibold text-success">✓</span>
              ) : (
                <span className="font-semibold text-primary-active">Scanning</span>
              )}
            </p>
          ))}
        </div>
      </StepCard>
    </div>
  );
}

type TOrderListProps = {
  title: string;
  action: string;
  orders: TSampleOrder[];
};

function OrderList(props: TOrderListProps) {
  const { title, action, orders } = props;

  return (
    <div className="overflow-clip rounded-sm bg-canvas text-xs shadow-float sm:mr-10">
      <p className="flex items-center justify-between bg-ink px-4 py-2.5 text-sm font-semibold text-canvas">
        {title}
        <span className="rounded-sm bg-primary px-2.5 py-1 text-xs">+ New</span>
      </p>
      {orders.map((order) => (
        <div
          key={order.detail}
          className="flex items-center justify-between gap-3 border-b border-hairline-soft px-4 py-2.5"
        >
          <div>
            <p className="font-bold text-primary-active">{order.party}</p>
            <p className="text-muted">{order.detail}</p>
          </div>
          <div className="text-right">
            <p className="mb-1 font-bold">{formatTaka(order.amount)}</p>
            <StatusChip tone={order.tone}>{order.status}</StatusChip>
          </div>
        </div>
      ))}
      {/* Extra space at the bottom, where the next step's card overlaps */}
      <p className="px-4 pt-3 pb-10 text-right">
        <span className="inline-block rounded-sm bg-primary px-3.5 py-2 font-semibold text-on-primary">
          {action}
        </span>
      </p>
    </div>
  );
}

type TStepCardProps = {
  title: string;
  detail: string;
  children: ReactNode;
};

function StepCard(props: TStepCardProps) {
  const { title, detail, children } = props;

  return (
    <div className="relative -mt-6 ml-5 rounded-sm bg-canvas p-4 text-xs shadow-float sm:ml-20">
      <p className="text-lg font-bold">{title}</p>
      <p className="pb-3 text-muted">{detail}</p>
      {children}
    </div>
  );
}

type TCountProps = {
  label: string;
  value: string;
  className: string;
};

function Count(props: TCountProps) {
  const { label, value, className } = props;

  return (
    <p className={cn("rounded-sm p-2", className)}>
      {label}
      <strong className="block text-xl">{value}</strong>
    </p>
  );
}
