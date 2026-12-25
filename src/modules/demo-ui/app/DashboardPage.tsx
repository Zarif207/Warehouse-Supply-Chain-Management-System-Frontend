"use client";

import {
  Boxes,
  ClipboardCheck,
  HandCoins,
  LayoutDashboard,
  PackageX,
  Receipt,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "../kit/ConfirmButton";
import { StatCards } from "../kit/Facts";
import { PanelHeading } from "../kit/Headings";
import { IconTile, type TTileTone } from "../kit/IconTile";
import { Panel } from "../kit/Panel";
import { RowsSkeleton } from "../kit/Rows";
import { Status } from "../kit/Status";
import { useDemoLoading } from "../useDemoLoading";
import { ScreenHeader } from "./ScreenHeader";
import { WeekChart } from "./WeekChart";

const approvals = [
  { id: "PO-2047", supplier: "Padma Foods", total: "BDT 126,000", detail: "Sadia, for Dhaka" },
  {
    id: "PO-2046",
    supplier: "Jamuna Consumer Products",
    total: "BDT 73,250",
    detail: "Imran, for Chattogram",
  },
];

const lowStock = [
  { name: "Mango juice 250 ml", place: "Dhaka", left: 0, needed: 240 },
  { name: "Toast biscuit 300 g", place: "Dhaka", left: 52, needed: 300 },
  { name: "Exercise book 120 pages", place: "Dhaka", left: 72, needed: 200 },
];

export function DashboardPage() {
  const isLoading = useDemoLoading();
  return (
    <>
      <ScreenHeader
        icon={LayoutDashboard}
        tone="pink"
        title="Good morning, Shakil"
        below={
          <>
            <span>Friday, 25 December</span>
            <Status tone="waiting">3 things wait for you</Status>
          </>
        }
      />
      <Panel>
        <PanelHeading title="City Traders today" />
        <StatCards
          items={[
            {
              icon: Boxes,
              tone: "blue",
              label: "Stock value (BDT)",
              value: "5,775,375",
              note: "In 2 warehouses",
            },
            {
              icon: HandCoins,
              tone: "amber",
              label: "Shops owe you (BDT)",
              value: "259,714",
              note: "10 shops are late",
            },
            {
              icon: Receipt,
              tone: "red",
              label: "You owe suppliers (BDT)",
              value: "1,314,652",
              note: "7 suppliers",
            },
            {
              icon: TrendingUp,
              tone: "green",
              label: "Sold in 30 days (BDT)",
              value: "725,530",
              note: "Delivered to shops",
            },
          ]}
        />
      </Panel>
      <Panel>
        <PanelHeading title="Waiting for you" count={3} />
        <CustomSuspense isLoading={isLoading} fallback={<RowsSkeleton rows={3} />}>
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {approvals.map((order) => (
              <TodoRow
                icon={ClipboardCheck}
                tone="blue"
                key={order.id}
                title={`Approve ${order.id}, ${order.supplier}`}
                detail={order.detail}
                value={order.total}
              >
                <ConfirmButton
                  trigger={{ variant: "soft", children: "Review" }}
                  title={`Approve ${order.id}?`}
                  consequence={`${order.supplier} gets the order for ${order.total} at once.`}
                  keepLabel="Not now"
                  confirmLabel="Approve order"
                  onConfirm={() => toast.success(`${order.id} approved`)}
                />
              </TodoRow>
            ))}
            <TodoRow
              icon={Truck}
              tone="amber"
              title="60 bags of rice have not arrived"
              detail="PO-2041, Surma Rice Mill, 2 days late"
            >
              <Link href="/demo-ui#order" className={buttonVariants({ variant: "soft" })}>
                Open order
              </Link>
            </TodoRow>
          </ul>
        </CustomSuspense>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-2">
        <WeekChart />
        <Panel>
          <PanelHeading title="Running low" count={3} />
          <CustomSuspense isLoading={isLoading} fallback={<RowsSkeleton rows={3} />}>
            <ul className="flex flex-col gap-5">
              {lowStock.map((product) => (
                <LowStockRow key={product.name} {...product} />
              ))}
            </ul>
          </CustomSuspense>
        </Panel>
      </div>
    </>
  );
}

function LowStockRow(props: (typeof lowStock)[number]) {
  const { name, place, left, needed } = props;
  return (
    <li className="flex items-center gap-4">
      <IconTile icon={PackageX} tone={left === 0 ? "red" : "amber"} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex justify-between gap-3">
          <span className="truncate text-title-md">{name}</span>
          <span className="shrink-0 text-title-sm tabular-nums">
            {left === 0 ? "Finished" : `${left} left`}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface-strong" aria-hidden="true">
          <div
            className="h-full rounded-full bg-warning"
            style={{ width: `${(left / needed) * 100}%` }}
          />
        </div>
        <span className="text-body-sm text-muted">
          {place}, keep at least {needed}
        </span>
      </div>
    </li>
  );
}

type TTodoRowProps = {
  icon: LucideIcon;
  tone: TTileTone;
  title: string;
  detail: string;
  value?: string;
  children: React.ReactNode;
};

function TodoRow(props: TTodoRowProps) {
  const { icon, tone, title, detail, value, children } = props;
  return (
    <li className="flex min-h-18 flex-wrap items-center gap-x-6 gap-y-3 py-4">
      <IconTile icon={icon} tone={tone} />
      <div className="flex min-w-40 flex-1 flex-col">
        <span className="text-title-md">{title}</span>
        <span className="text-body-sm text-muted">{detail}</span>
      </div>
      <span className="text-title-sm tabular-nums">{value}</span>
      {children}
    </li>
  );
}
