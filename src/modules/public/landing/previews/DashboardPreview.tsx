import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const MENU = ["Stock ›", "Sales ›", "Purchases ›", "Warehouses", "Reports", "AI assistant"];

const SALES_ACTIVITY = [
  { value: "228", unit: "Qty", label: "To be packed", className: "text-primary" },
  { value: "6", unit: "Pkgs", label: "To be shipped", className: "text-primary" },
  { value: "10", unit: "Pkgs", label: "To be delivered", className: "text-success" },
  { value: "474", unit: "Qty", label: "To be paid", className: "text-warning" },
];

const PRODUCT_DETAILS = [
  { label: "Low stock items", value: "7", className: "text-warning" },
  { label: "All categories", value: "39" },
  { label: "All items", value: "214" },
  { label: "Expiring in 30 days", value: "12", className: "text-warning" },
];

const TOP_ITEMS = [
  { name: "Mango juice", sold: "231 cs" },
  { name: "Rice 5kg", sold: "2,940" },
  { name: "Green tea", sold: "412" },
];

const ORDER_COLUMNS = ["Entered by", "Pending", "Confirmed", "Packed", "On the way"];
const ORDER_ROWS = [
  ["SRs", "2", "12", "8", "6"],
  ["Phone", "1", "9", "4", "5"],
];

// Decorative sample of the owner's dashboard in a laptop. The parent hides it from screen readers.
export function DashboardPreview() {
  return (
    <div>
      <div className="mx-auto rounded-t-3xl bg-ink px-3 pt-3 text-ink shadow-float sm:px-4 sm:pt-4 lg:w-11/12">
        <div className="flex overflow-clip rounded-t-sm bg-surface-soft text-xs">
          <div className="hidden w-40 shrink-0 flex-col gap-1 bg-ink p-3 text-on-dark md:flex">
            <p className="flex items-center gap-2 pb-3 text-sm font-bold text-canvas">
              <span className="size-5 rounded-sm bg-primary" />
              StockFlow
            </p>
            <p className="rounded-sm bg-primary px-2.5 py-2 font-semibold text-on-primary">Home</p>
            {MENU.map((item) => (
              <p key={item} className="px-2.5 py-2">
                {item}
              </p>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3 border-b border-hairline bg-canvas px-4 py-2.5">
              <span className="flex size-5 items-center justify-center rounded-full bg-primary text-on-primary">
                +
              </span>
              <span className="hidden w-60 rounded-full border border-hairline px-3 py-1 text-muted sm:block">
                Search
              </span>
              <span className="ml-auto font-semibold">Rahman Distribution ▾</span>
              <span className="size-5.5 rounded-full bg-primary-soft" />
            </div>
            <div className="grid gap-3 p-3 sm:p-4 lg:grid-cols-6">
              <div className="lg:col-span-4">
                <p className="pb-2 text-sm font-semibold">Sales activity</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SALES_ACTIVITY.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-sm border border-hairline bg-canvas px-1 py-2.5 text-center"
                    >
                      <p className={cn("text-2xl", item.className)}>{item.value}</p>
                      <p className="text-muted">{item.unit}</p>
                      <p className="font-semibold">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-2">
                <p className="pb-2 text-sm font-semibold">Inventory summary</p>
                <div className="flex flex-col gap-2">
                  <PreviewRow boxed label="Quantity in hand" value="13,215" />
                  <PreviewRow boxed label="To be received" value="168" />
                </div>
              </div>
              <PreviewCard title="Product details">
                <div className="flex flex-col gap-1.5">
                  {PRODUCT_DETAILS.map((item) => (
                    <PreviewRow key={item.label} {...item} />
                  ))}
                </div>
              </PreviewCard>
              <PreviewCard title="Top selling items">
                <div className="grid grid-cols-3 gap-2 text-center">
                  {TOP_ITEMS.map((item) => (
                    <div key={item.name}>
                      <span className="mx-auto mb-1.5 block size-9 rounded-sm bg-primary-soft" />
                      <p className="text-muted">{item.name}</p>
                      <p className="text-sm font-bold">{item.sold}</p>
                    </div>
                  ))}
                </div>
              </PreviewCard>
              <PreviewCard title="Purchase orders · this month" className="text-center">
                <p className="text-muted">Quantity ordered</p>
                <p className="text-2xl font-semibold text-primary">652</p>
              </PreviewCard>
              <PreviewCard title="Sales orders" className="hidden sm:block">
                <div className="grid grid-cols-5 gap-y-1.5">
                  {ORDER_COLUMNS.map((column) => (
                    <span key={column} className="truncate text-muted">
                      {column}
                    </span>
                  ))}
                  {ORDER_ROWS.flatMap(([source, ...counts]) => [
                    <span key={source}>{source}</span>,
                    ...counts.map((count, index) => (
                      <span key={`${source}-${ORDER_COLUMNS[index + 1]}`}>{count}</span>
                    )),
                  ])}
                </div>
              </PreviewCard>
            </div>
          </div>
        </div>
      </div>
      <div className="h-4 rounded-b-3xl bg-border-strong shadow-float">
        <div className="mx-auto h-1.5 w-1/6 rounded-b-sm bg-muted-soft" />
      </div>
    </div>
  );
}

type TPreviewCardProps = {
  title: string;
  className?: string;
  children: ReactNode;
};

function PreviewCard(props: TPreviewCardProps) {
  const { title, className, children } = props;

  return (
    <div className={cn("rounded-sm border border-hairline bg-canvas p-3 lg:col-span-3", className)}>
      <p className="pb-2 text-left font-semibold">{title}</p>
      {children}
    </div>
  );
}

type TPreviewRowProps = {
  label: string;
  value: string;
  boxed?: boolean;
  className?: string;
};

function PreviewRow(props: TPreviewRowProps) {
  const { label, value, boxed = false, className } = props;

  return (
    <p
      className={cn(
        "flex justify-between",
        boxed && "rounded-sm border border-hairline bg-canvas px-2.5 py-2",
        className,
      )}
    >
      {label}
      <strong>{value}</strong>
    </p>
  );
}
