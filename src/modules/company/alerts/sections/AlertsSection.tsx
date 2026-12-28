"use client";

import { BellRing } from "lucide-react";
import type { ReactNode } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/configs/env_config";
import { isMissingRoute } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { ShopFront, shopAwning } from "@/modules/company/customers/art/ShopFront";
import { useShops } from "@/modules/company/customers/services/customers.service.hooks";
import { useCompanyDashboard } from "@/modules/company/dashboard/services/dashboard.service.hooks";
import { useInventory } from "@/modules/company/inventory/services/inventory.service.hooks";
import { useOrderPage } from "@/modules/company/purchase-orders/services/purchase-orders.service.hooks";
import { useArrivals } from "@/modules/company/receiving/services/receiving.service.hooks";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { useAlerts } from "../services/alerts.service.hooks";

type TAlertsSectionProps = { companySlug: string; isStaff: boolean };
type TAttentionRow = { key: string; title: string; detail: string; href: string; art?: ReactNode };
// The service writes the day of a batch as "2026-12-15" inside its title.
const isoDay = /\d{4}-\d{2}-\d{2}/;

export function AlertsSection(props: TAlertsSectionProps) {
  const { companySlug, isStaff } = props;
  const base = `/workspace/${companySlug}`;
  if (isStaff) return <AccessDenied backHref={`${base}/my-tasks`} />;
  return <ManagementAlerts base={base} />;
}

function ManagementAlerts(props: { base: string }) {
  const { base } = props;
  const { role } = useWorkspaceSession();
  const { warehouseId, warehouses } = useWarehouseScope();
  const { figures } = useCompanyDashboard();
  const allowed = new Set(warehouses.map((warehouse) => warehouse.id));
  const visibleWarehouse = (id: string | null | undefined) =>
    warehouseId ? id === warehouseId : role === "owner" || (!!id && allowed.has(id));
  const inventory = useInventory({ query: "", warehouseId: warehouseId || "all", attention: true });
  const arrivals = useArrivals();
  const shops = useShops({ search: "", dues: "overdue" });
  const approval = useOrderPage({
    status: "WAITING_FOR_APPROVAL",
    search: "",
    supplierId: "",
    sort: "oldest",
    page: 1,
    limit: 3,
  });
  // The old alert response does not carry warehouse IDs. Do not show company-wide mock
  // batch names to a manager, or claim that the top-bar selection scopes those names.
  const canShowBatchRows = !warehouseId && (!env.apiMocks || role === "owner");
  const alerts = useAlerts(canShowBatchRows);
  const rows = alerts.data?.pages.flatMap((page) => page.data) ?? [];
  const batchRows = rows
    .map((row, index) => ({
      key: `${row.linkPath}-${index}`,
      kind: row.kind,
      day: row.title.match(isoDay)?.[0] ?? "",
      title: row.title.replace(isoDay, (day) => formatDate(day)),
      detail: "",
      href: `${base}${row.linkPath}`,
      art: <ProductTile name={row.title.split(",")[0]} className="size-12" />,
    }))
    .sort((a, b) => a.day.localeCompare(b.day));
  const counts =
    figures.isPlaceholderData || (env.apiMocks && warehouseId) ? undefined : figures.data?.counts;
  // The real service has no `/alerts` yet: the batch cards then keep the dashboard counts.
  const hasAlertRows = canShowBatchRows && !isMissingRoute(alerts.error);
  const batchError = hasAlertRows ? alerts.error : figures.error;
  const batchLoading = figures.isPending || (canShowBatchRows && alerts.isPending);
  const retryBatches = () => (hasAlertRows ? alerts.refetch() : figures.refetch());

  const lowRows = (inventory.data?.pages.flatMap((page) => page.data) ?? [])
    .filter((row) => visibleWarehouse(row.warehouse.id) && (row.isLow || row.available <= 0))
    .map((row) => ({
      key: `${row.product.id}-${row.warehouse.id}`,
      title: row.product.name,
      detail: `${row.warehouse.name} · ${formatCount(row.available)} pieces available`,
      href: `${base}/inventory/${row.product.id}`,
      art: <ProductTile name={row.product.name} className="size-12" />,
    }));
  const lateRows = (arrivals.data ?? [])
    .filter((row) => visibleWarehouse(row.warehouse.id) && row.lateDays > 0)
    .map((row) => ({
      key: row.purchaseOrder.id,
      title: `${row.purchaseOrder.poNumber} · ${row.supplier.name}`,
      detail: `${row.warehouse.name} · ${row.lateDays} days late`,
      href: `${base}/purchase-orders/${row.purchaseOrder.id}`,
      art: (
        <TruckMark
          first="fill-primary"
          second="fill-pack-rose"
          wheel="stroke-muted-soft"
          className="w-14"
        />
      ),
    }));
  const dueRows = (shops.data?.pages.flatMap((page) => page.data) ?? [])
    .filter((row) => row.isOverdue && visibleWarehouse(row.homeWarehouse?.id))
    .map((row) => ({
      key: row.id,
      title: row.name,
      detail: formatMoney(row.due),
      href: `${base}/customers/${row.id}`,
      art: <ShopFront name={row.name} awning={shopAwning(row.name)} className="w-16" />,
    }));
  const approvalRows = (approval.data?.data ?? [])
    .filter((row) => visibleWarehouse(row.warehouse.id))
    .map((row) => ({
      key: row.id,
      title: `${row.poNumber} · ${row.supplier.name}`,
      detail: formatMoney(row.totalAmount),
      href: `${base}/purchase-orders/${row.id}`,
      art: (
        <TruckMark
          first="fill-primary"
          second="fill-pack-rose"
          wheel="stroke-muted-soft"
          className="w-14"
        />
      ),
    }));

  return (
    <div className="flex flex-col gap-5">
      <AlertGroup title="Now" description="Take care of these first.">
        <AttentionCard
          title="Low stock"
          count={counts?.lowStock}
          rows={lowRows}
          href={`${base}/inventory?show=low`}
          action="Open inventory"
          urgent
          loading={inventory.isPending}
          error={inventory.error}
          retry={() => inventory.refetch()}
        />
        <AttentionCard
          title="Expired batches"
          count={counts?.batchesExpired}
          rows={batchRows.filter((row) => row.kind === "BATCH_EXPIRED")}
          href={`${base}/batches?status=EXPIRED`}
          action="Open batches"
          urgent
          loading={batchLoading}
          error={batchError}
          retry={retryBatches}
        />
        <AttentionCard
          title="Late deliveries"
          count={lateRows.length}
          rows={lateRows}
          href={`${base}/receiving`}
          action="Open arrivals"
          urgent
          loading={arrivals.isPending}
          error={arrivals.error}
          retry={() => arrivals.refetch()}
        />
        <AttentionCard
          title="Orders waiting for approval"
          count={counts?.purchaseOrdersWaitingForApproval}
          rows={approvalRows}
          href={`${base}/purchase-orders`}
          action="Open purchase orders"
          urgent
          loading={approval.isPending}
          error={approval.error}
          retry={() => approval.refetch()}
        />
      </AlertGroup>
      <AlertGroup title="This week" description="Follow up on shops that have not paid.">
        <AttentionCard
          title="Overdue shops"
          rows={dueRows}
          count={!warehouseId && role === "owner" ? shops.data?.pages[0]?.meta?.total : undefined}
          href={`${base}/customers?dues=overdue`}
          action="Open the shops"
          loading={shops.isPending}
          error={shops.error}
          retry={() => shops.refetch()}
        />
      </AlertGroup>
      <AlertGroup title="Later" description="Sell these batches first.">
        <AttentionCard
          title="Expiring soon"
          count={counts?.batchesExpiringSoon}
          rows={batchRows.filter((row) => row.kind === "BATCH_EXPIRING")}
          href={`${base}/batches?expiry=soon`}
          action="Open batches"
          loading={batchLoading}
          error={batchError}
          retry={retryBatches}
        />
      </AlertGroup>
    </div>
  );
}

function AlertGroup(props: { title: string; description: string; children: ReactNode }) {
  const { title, description, children } = props;
  return (
    <Panel className="flex flex-col gap-4 p-5 sm:p-6">
      <div>
        <h2 className="text-board">{title}</h2>
        <p className="text-body-sm text-muted">{description}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </Panel>
  );
}

type TAttentionCardProps = {
  title: string;
  count?: number;
  rows: TAttentionRow[];
  href: string;
  action: string;
  urgent?: boolean;
  loading: boolean;
  error: Error | null;
  retry: () => unknown;
};

function AttentionCard(props: TAttentionCardProps) {
  const { title, count, rows, href, action, urgent, loading, error, retry } = props;
  const known = count ?? rows.length;
  // The dashboard figure wins: a card never lists records that its own number does not count.
  const shown = rows.slice(0, Math.min(3, known));
  const needsAction = known > 0;
  const remaining = Math.max(0, known - shown.length);
  const allClear = !needsAction && count !== undefined;
  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-md bg-canvas p-4 shadow-card">
      <div
        className={
          urgent && needsAction
            ? "rounded-md bg-primary-soft p-4"
            : "rounded-md bg-surface-soft p-4"
        }
      >
        <h3 className="text-title-sm">{title}</h3>
        <CustomSuspense isLoading={loading} fallback={<Skeleton className="mt-2 h-8 w-24" />}>
          <p className="text-display-lg tabular-nums">
            {count === undefined ? `${formatCount(rows.length)} shown` : formatCount(count)}
          </p>
        </CustomSuspense>
      </div>
      {error ? (
        <ErrorState message={error.message} onRetry={retry} />
      ) : (
        <CustomSuspense isLoading={loading} fallback={<Skeleton className="h-28 w-full" />}>
          <NoResultFoundWrapper
            data={shown}
            fallback={
              <div className="flex items-center gap-2 text-body-sm text-muted">
                <BellRing className="size-4 shrink-0" aria-hidden="true" />
                {allClear
                  ? "Nothing needs you here."
                  : needsAction
                    ? "Open the list to check these records."
                    : "No matching records in the loaded rows."}
              </div>
            }
          >
            <ul className="divide-y divide-hairline-soft">
              {shown.map((row) => (
                <li key={row.key}>
                  <Link
                    href={row.href}
                    prefetch={false}
                    className="flex min-w-0 items-center gap-3 rounded-sm py-3 hover:bg-surface-soft"
                  >
                    {row.art}
                    <span className="min-w-0 flex-1">
                      <span className="block text-body-md font-semibold">{row.title}</span>
                      <span className="block text-caption-sm text-muted">{row.detail}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
          {remaining > 0 ? (
            <p className="text-body-sm text-muted">And {formatCount(remaining)} more</p>
          ) : null}
        </CustomSuspense>
      )}
      <BaseButton asChild variant="secondary" className="mt-auto self-end">
        <Link href={href}>{action}</Link>
      </BaseButton>
    </div>
  );
}
