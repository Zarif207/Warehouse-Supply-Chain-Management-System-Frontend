"use client";

import { PackageCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { getDoneCount, getNextPick } from "../picking-scan";
import type { TPackOrder, TPickItem } from "../picking.types";
import { CurrentPick } from "./CurrentPick";
import { PackingStation } from "./PackingStation";
import { PickList } from "./PickList";

type TPickAndPackSectionProps = {
  initialItems: TPickItem[];
  initialOrders: TPackOrder[];
};

export function PickAndPackSection(props: TPickAndPackSectionProps) {
  const { initialItems, initialOrders } = props;
  const [items, setItems] = useState(initialItems);
  const [orders, setOrders] = useState(initialOrders);

  const current = getNextPick(items);

  const finishCurrent = (status: "picked" | "missing") => {
    if (!current) return;
    setItems((list) => list.map((item) => (item.id === current.id ? { ...item, status } : item)));
    if (status === "missing") {
      toast.warning("Reported as missing", {
        description: `${current.productName} on ${current.shelf}. The manager can choose another shelf or reduce the order.`,
      });
    }
  };

  const handleScan = (orderId: string, lineId: string, count: number) => {
    setOrders((list) =>
      list.map((order) =>
        order.id === orderId
          ? {
              ...order,
              lines: order.lines.map((line) =>
                line.id === lineId ? { ...line, scanned: line.scanned + count } : line,
              ),
            }
          : order,
      ),
    );
  };

  const handlePacked = (orderId: string) => {
    setOrders((list) => list.filter((order) => order.id !== orderId));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
      <div className="flex min-w-0 flex-col gap-6">
        {current ? (
          <CurrentPick
            key={current.id}
            item={current}
            position={getDoneCount(items) + 1}
            total={items.length}
            onPicked={() => finishCurrent("picked")}
            onMissing={() => finishCurrent("missing")}
          />
        ) : (
          <div className="rounded-md border border-hairline bg-canvas">
            <EmptyState
              icon={PackageCheck}
              title="Every shelf is done"
              description="The picked goods are ready for the packing station."
            />
          </div>
        )}
        <PickList items={items} currentId={current?.id} />
      </div>
      <PackingStation orders={orders} onScan={handleScan} onPacked={handlePacked} />
    </div>
  );
}
