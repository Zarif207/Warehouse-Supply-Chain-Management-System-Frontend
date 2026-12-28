"use client";

import { useQuery } from "@tanstack/react-query";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/lib/apiError";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ActivitySection } from "./sections/ActivitySection";
import { getActivities } from "./services/activity.service";
import type { TActivityEntry, TActivityRecord } from "./activity.types";

const categories: Record<string, string> = {
  purchase_order: "Buying",
  sales_order: "Selling",
  delivery: "Selling",
  shop_payment: "Money",
  supplier_payment: "Money",
  stock_count: "Stock",
  batch: "Stock",
  stock_adjustment: "Stock",
  transfer: "Stock",
  member: "People and access",
  permission: "People and access",
  quarantine_decision: "Stock",
  goods_receipt: "Buying",
  shop_return: "Selling",
};
const routes: Record<string, string> = {
  purchase_order: "purchase-orders",
  sales_order: "sales-orders",
  delivery: "dispatch",
  batch: "batches",
};

function toEntry(row: TActivityRecord): TActivityEntry {
  const id = row.entity?.id ?? row.entityId;
  const route = routes[row.entityType];
  return {
    id: row.id,
    at: new Date(Date.parse(row.createdAt) + 6 * 3600000).toISOString().slice(0, 16),
    personName: row.actor?.name ?? "StockFlow",
    personRole: row.actorRoleLabel,
    action: row.summary,
    detail: "",
    warehouseName: row.warehouse?.name ?? "",
    category: categories[row.entityType] ?? "Other",
    href: route && id ? `${route}/${id}` : undefined,
  };
}

export function ActivityHomeLayout() {
  const { role, activeCompany, membership } = useWorkspaceSession();
  const { warehouseId } = useWarehouseScope();
  const base = `/workspace/${activeCompany.slug}`;
  const activity = useQuery({
    queryKey: [activeCompany.id, membership.id, "activity", warehouseId],
    enabled: role !== "staff",
    queryFn: async ({ signal }) => {
      const allowed = new Set(membership.warehouses.map((warehouse) => warehouse.id));
      const rows = await getActivities(warehouseId, signal);
      return rows
        .filter((row) =>
          warehouseId
            ? row.warehouse?.id === warehouseId
            : role === "owner" || (!!row.warehouse && allowed.has(row.warehouse.id)),
        )
        .map(toEntry);
    },
  });
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;
  // A backend without the activity endpoint answers 404.
  if (activity.error instanceof ApiError && activity.error.status === 404)
    return (
      <div className="flex flex-col gap-5">
        <PageHeader
          title="Activity"
          description="A read-only history of what changed, who changed it and when."
        />
        <ErrorState message="Live activity history is not available from the connected API yet." />
      </div>
    );
  if (activity.isError)
    return <ErrorState error={activity.error} onRetry={() => activity.refetch()} />;
  if (!activity.data) return <Skeleton className="h-80 w-full" />;
  const today =
    activity.data
      .map((entry) => entry.at.slice(0, 10))
      .sort()
      .at(-1) ?? "2026-12-19";
  return <ActivitySection entries={activity.data} today={today} base={base} />;
}
