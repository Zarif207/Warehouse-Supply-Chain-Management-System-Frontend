"use client";

import { PackageCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useSalesOrders } from "@/modules/company/sales-orders/services/sales-orders.service.hooks";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { buildPickItems, getDoneCount, getNextPick } from "../picking-scan";
import type { TPickItem } from "../picking.types";
import { usePickLine, usePickLines, useReportMissing } from "../services/picking.service.hooks";
import { CurrentPick } from "./CurrentPick";
import { PackingStation } from "./PackingStation";
import { PickList } from "./PickList";

type TPickAndPackSectionProps = {
  companySlug: string;
};

export function PickAndPackSection(props: TPickAndPackSectionProps) {
  const { companySlug } = props;
  const { role, membership } = useWorkspaceSession();
  const warehousesQuery = useWarehouses();
  const [chosenId, setChosenId] = useState("");
  // Staff work in their own warehouses; the owner and managers pick any warehouse.
  const choices =
    role === "staff" && membership.warehouses.length > 0
      ? membership.warehouses
      : (warehousesQuery.data ?? []);
  const warehouseId = chosenId || choices[0]?.id || "";

  const pickLinesQuery = usePickLines(warehouseId);
  // Orders in Picking wait here for the packing station.
  const pickingOrdersQuery = useSalesOrders({
    query: "",
    warehouseId: warehouseId || "all",
    due: "all",
    rep: "all",
    status: "PICKING",
  });
  const pickLine = usePickLine();
  const reportMissing = useReportMissing();

  if (pickLinesQuery.isError) {
    const error = pickLinesQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => pickLinesQuery.refetch()} />;
  }
  if (!pickLinesQuery.data) return <Skeleton className="h-96 w-full" aria-busy="true" />;

  const items = buildPickItems(pickLinesQuery.data);
  const current = getNextPick(items);
  const packOrders =
    pickingOrdersQuery.data?.pages.flatMap((page) =>
      page.data.map((order) => ({ id: order.id, number: order.soNumber })),
    ) ?? [];

  const handlePicked = (item: TPickItem, code: string) => {
    // One scan covers every order that shares this shelf; each line is picked in full.
    const requests = item.lines
      .filter((line) => line.quantity - line.pickedQuantity - (line.quantityMissing ?? 0) > 0)
      .map((line) =>
        pickLine.mutateAsync({
          lineId: line.id,
          code,
          quantity: line.quantity - line.pickedQuantity - (line.quantityMissing ?? 0),
          clientScanId: crypto.randomUUID(),
        }),
      );
    Promise.all(requests).catch((error: Error) => toast.error(error.message));
  };

  const handleMissing = (item: TPickItem) => {
    const requests = item.lines
      .filter((line) => line.quantity - line.pickedQuantity - (line.quantityMissing ?? 0) > 0)
      .map((line) =>
        reportMissing.mutateAsync({
          lineId: line.id,
          quantityMissing: line.quantity - line.pickedQuantity - (line.quantityMissing ?? 0),
        }),
      );
    Promise.all(requests)
      .then(() =>
        toast.warning("Reported as missing", {
          description: `${item.product.name} on ${item.shelfCode}. The manager can choose another shelf or reduce the order.`,
        }),
      )
      .catch((error: Error) => toast.error(error.message));
  };

  return (
    <div className="flex flex-col gap-4">
      {choices.length > 1 && (
        <div className="sm:w-64">
          <Select
            aria-label="Warehouse"
            value={warehouseId}
            onChange={(event) => setChosenId(event.target.value)}
          >
            {choices.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
        </div>
      )}
      <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
        <div className="flex min-w-0 flex-col gap-6">
          {current ? (
            <CurrentPick
              key={current.key}
              item={current}
              position={getDoneCount(items) + 1}
              total={items.length}
              saving={pickLine.isPending || reportMissing.isPending}
              onPicked={(code) => handlePicked(current, code)}
              onMissing={() => handleMissing(current)}
            />
          ) : (
            <div className="rounded-md border border-hairline bg-canvas">
              <EmptyState
                icon={PackageCheck}
                title={items.length === 0 ? "Nothing to pick" : "Every shelf is done"}
                description={
                  items.length === 0
                    ? "Confirmed orders show up here when they are ready to pick."
                    : "The picked goods are ready for the packing station."
                }
              />
            </div>
          )}
          <PickList items={items} currentKey={current?.key} canResolve={role !== "staff"} />
        </div>
        <PackingStation orders={packOrders} />
      </div>
    </div>
  );
}
