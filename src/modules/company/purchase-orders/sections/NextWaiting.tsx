"use client";

import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { useOrderPage } from "../services/purchase-orders.service.hooks";

// After a decision: the next order that waits, so the owner can go on.
export function NextWaiting(props: { base: string; decidedId: string }) {
  const { base, decidedId } = props;
  const waiting = useOrderPage({
    status: "WAITING_FOR_APPROVAL",
    search: "",
    supplierId: "",
    sort: "oldest",
    page: 1,
    limit: 2,
  });
  const next = waiting.data?.data.find((order) => order.id !== decidedId);
  if (!waiting.data) return null;

  return (
    <Panel className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-body-md">
        {next
          ? `${next.poNumber} from ${next.supplier.name} waits for you.`
          : "Nothing waits for you."}
      </p>
      {next ? (
        <Button asChild variant="secondary">
          <Link href={`${base}/purchase-orders/${next.id}`}>Open the next one</Link>
        </Button>
      ) : null}
    </Panel>
  );
}
