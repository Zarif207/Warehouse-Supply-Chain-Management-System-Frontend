"use client";
import { useRef, useState } from "react";
import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { addDays, todayInDhaka } from "@/lib/formatDate";
import type { TReorderSuggestion } from "@/modules/company/purchase-orders/purchase-orders.types";
import { useSaveOrder } from "@/modules/company/purchase-orders/services/purchase-orders.service.hooks";
import { getSupplier } from "@/modules/company/suppliers/services/suppliers.service";

export type TReorderLine = { item: TReorderSuggestion; quantity: number };
export function groupDrafts(lines: TReorderLine[]) {
  const map = new Map<string, TReorderLine[]>();
  for (const line of lines) {
    if (!line.item.supplier) continue;
    const key = `${line.item.supplier.id}-${line.item.warehouse.id}`;
    map.set(key, [...(map.get(key) ?? []), line]);
  }
  return [...map.values()];
}
export function ReorderDraftModal({
  lines,
  base,
  onClose,
}: {
  lines: TReorderLine[];
  base: string;
  onClose: () => void;
}) {
  const groups = groupDrafts(lines);
  return (
    <MultipageModal
      open
      onOpenChange={(open) => !open && onClose()}
      initialPageId="review"
      overlayDismiss="never"
    >
      <MultipageModal.Page
        id="review"
        title={`Make ${groups.length} purchase orders?`}
        description="One draft per supplier and destination warehouse"
      >
        <Review groups={groups} base={base} />
      </MultipageModal.Page>
      {successErrorModalPages({ size: "lg" })}
    </MultipageModal>
  );
}
function Review({ groups, base }: { groups: TReorderLine[][]; base: string }) {
  const { goTo, requestClose, setDirty } = useMultipageModalSelector();
  const save = useSaveOrder();
  const [running, setRunning] = useState(false);
  const lock = useRef(false);
  const total = groups.flat().reduce((sum, line) => sum + line.quantity, 0);
  const create = async () => {
    if (lock.current) return;
    lock.current = true;
    setRunning(true);
    setDirty(true);
    const results: {
      group: TReorderLine[];
      href: string;
      label: string;
      detail: string;
      saved: boolean;
    }[] = [];
    for (const group of groups) {
      const first = group[0].item;
      const supplierId = first.supplier!.id;
      const params = new URLSearchParams({ supplierId, warehouseId: first.warehouse.id });
      group.forEach((line) => params.append("line", `${line.item.product.id}:${line.quantity}`));
      const fallback = `${base}/purchase-orders/new?${params}`;
      try {
        const supplier = await getSupplier(supplierId);
        const lines = group.map((line) => ({
          productId: line.item.product.id,
          quantityOrdered: line.quantity,
          unitBuyingPrice:
            supplier.products.find((p) => p.id === line.item.product.id)?.buyingPrice ?? "",
        }));
        if (lines.some((l) => !/^\d{1,10}(\.\d{1,2})?$/.test(l.unitBuyingPrice))) {
          results.push({
            group,
            href: fallback,
            label: "Fill in prices",
            detail: "Buying price unavailable; not saved.",
            saved: false,
          });
          continue;
        }
        const order = await save.mutateAsync({
          idempotencyKey: crypto.randomUUID(),
          values: {
            supplierId,
            warehouseId: first.warehouse.id,
            requestedDeliveryDate: addDays(
              todayInDhaka(),
              Math.max(...group.map((l) => l.item.leadTimeDays)),
            ),
            notes: null,
            lines,
          },
        });
        results.push({
          group,
          href: `${base}/purchase-orders/${order.id}`,
          label: "Open draft",
          detail: order.poNumber,
          saved: true,
        });
      } catch (e) {
        results.push({
          group,
          href: fallback,
          label: "Review order",
          detail: e instanceof Error ? e.message : "Draft not confirmed",
          saved: false,
        });
      }
    }
    setDirty(false);
    setRunning(false);
    const count = results.filter((r) => r.saved).length;
    goTo(MODAL_KEYS.success, {
      title: count ? `${count} drafts saved` : "No drafts saved",
      message: "Nothing was sent to a supplier. Review any draft that could not be saved.",
      artwork: (
        <div className="flex w-full flex-col gap-3 text-left">
          {results.map((r, i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-3 rounded-md p-3 shadow-card"
            >
              <div>
                <p className="font-semibold">{r.group[0].item.supplier?.name}</p>
                <p className="text-caption-sm text-muted">
                  {r.group[0].item.warehouse.name}, {r.detail}
                </p>
              </div>
              <BaseButton asChild variant="secondary" size="sm">
                <Link href={r.href}>{r.label}</Link>
              </BaseButton>
            </div>
          ))}
        </div>
      ),
    });
  };
  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 px-5 pt-5">
          <div>
            <p className="font-semibold">To order</p>
            <p className="text-display-xl">
              {total} <span className="text-body-sm">pieces</span>
            </p>
          </div>
          <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-32" />
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        <div className="flex flex-col gap-3">
          {groups.map((group) => (
            <div
              key={`${group[0].item.supplier?.id}-${group[0].item.warehouse.id}`}
              className="rounded-md p-3 shadow-card"
            >
              <p className="font-semibold">
                {group[0].item.supplier?.name} · {group[0].item.warehouse.name}
              </p>
              {group.map((line) => (
                <div key={line.item.product.id} className="mt-2 flex items-center gap-2">
                  <ProductTile name={line.item.product.name} className="size-10" />
                  <div className="flex-1">
                    <p className="text-body-sm font-semibold">{line.item.product.name}</p>
                    <p className="text-caption-sm text-muted">
                      Arrives in {line.item.leadTimeDays} days
                    </p>
                  </div>
                  <p className="text-body-sm font-semibold">{line.quantity} pieces</p>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="text-body-sm text-muted">
          Each draft still goes through approval, like any purchase order.
        </p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose} disabled={running}>
          Cancel
        </BaseButton>
        <BaseButton isLoading={running} onClick={() => void create()}>
          Make {groups.length} drafts
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
