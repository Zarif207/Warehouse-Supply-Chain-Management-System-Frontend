"use client";

import { Ellipsis, Pencil, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { historyOf } from "../order-history";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { CancelOrderModal } from "./CancelOrderModal";
import { OrderFacts, OrderHistory } from "./OrderFacts";
import { OrderLines } from "./OrderLines";
import { SendOrderModal } from "./SendOrderModal";

type TDraftViewProps = {
  order: TPurchaseOrderDetail;
  base: string;
  // The new order page asks to send right after saving.
  startsSending: boolean;
};

export function DraftView(props: TDraftViewProps) {
  const { order, base, startsSending } = props;
  const [isSending, setSending] = useState(startsSending);
  const [isCancelling, setCancelling] = useState(false);
  const listHref = `${base}/purchase-orders`;

  return (
    <>
      <PageHeader
        title={order.poNumber}
        crumbs={[{ label: "Purchase orders", href: listHref }]}
        badge={<StatusPill tone="neutral">Draft</StatusPill>}
        actions={
          <>
            <Button asChild variant="secondary">
              <Link href={`${listHref}/new?orderId=${order.id}`}>
                <Pencil aria-hidden="true" />
                Edit
              </Link>
            </Button>
            <BaseButton className="hidden md:inline-flex" onClick={() => setSending(true)}>
              <Send aria-hidden="true" />
              Send for approval
            </BaseButton>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <BaseButton variant="soft" aria-label="More actions">
                  <Ellipsis aria-hidden="true" />
                </BaseButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setCancelling(true)}>
                  <Trash2 className="size-4" aria-hidden="true" />
                  Cancel order
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <OrderLines order={order} />
        </div>
        <div className="flex flex-col gap-5">
          <OrderFacts order={order} base={base} />
          <OrderHistory steps={historyOf(order)} />
        </div>
      </div>
      <Panel className="sticky bottom-16 z-10 flex p-3 shadow-float md:hidden">
        <BaseButton className="flex-1" onClick={() => setSending(true)}>
          <Send aria-hidden="true" />
          Send for approval
        </BaseButton>
      </Panel>
      <SendOrderModal order={order} isOpen={isSending} onClose={() => setSending(false)} />
      <CancelOrderModal order={order} isOpen={isCancelling} onClose={() => setCancelling(false)} />
    </>
  );
}
