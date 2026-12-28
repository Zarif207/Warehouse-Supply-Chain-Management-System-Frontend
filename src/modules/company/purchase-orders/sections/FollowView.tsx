"use client";

import { Printer } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import { useSupplier } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { historyOf } from "../order-history";
import { purchaseOrderStatusLabels, purchaseOrderTones } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { ArrivalPanel } from "./ArrivalPanel";
import { CancelOrderModal } from "./CancelOrderModal";
import { CloseOrderModal } from "./CloseOrderModal";
import { NextStep } from "./NextStep";
import { OrderDecisionBanner } from "./OrderDecisionModal";
import { OrderFacts, OrderHistory } from "./OrderFacts";
import { OrderLines } from "./OrderLines";
import { OrderPeople } from "./OrderPeople";
import { OrderSteps } from "./OrderSteps";
import { PhoneAnswerDrawer } from "./PhoneAnswerDrawer";

type TFollowViewProps = {
  order: TPurchaseOrderDetail;
  base: string;
  startsAnswering?: boolean;
};

// An order the supplier has: answer, arrival and closing (10.5 and 10.6).
export function FollowView(props: TFollowViewProps) {
  const { order, base } = props;
  const supplier = useSupplier(order.supplier.id);
  const [isAnswering, setAnswering] = useState(props.startsAnswering === true);
  const [isCancelling, setCancelling] = useState(false);
  const [isClosing, setClosing] = useState(false);
  const isAsking = order.status === "APPROVED";

  return (
    <>
      <PageHeader
        title={order.poNumber}
        crumbs={[{ label: "Purchase orders", href: `${base}/purchase-orders` }]}
        badge={
          <StatusPill tone={purchaseOrderTones[order.status]}>
            {isAsking ? "With supplier" : purchaseOrderStatusLabels[order.status]}
          </StatusPill>
        }
        actions={
          <BaseButton variant="secondary" className="print:hidden" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            Print
          </BaseButton>
        }
      />
      <OrderSteps order={order} />
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
          {isAsking ? (
            <OrderDecisionBanner
              order={order}
              label={`${order.supplier.name} has not answered yet`}
            />
          ) : (
            <ArrivalPanel order={order} />
          )}
          <OrderLines order={order} isCompact={order.receipts.length > 0} />
          {isAsking ? <OrderFacts order={order} base={base} /> : <OrderPeople order={order} />}
        </div>
        <div className="flex flex-col gap-4">
          <NextStep
            order={order}
            base={base}
            person={supplier.data?.contactPerson ?? order.supplier.name}
            phone={supplier.data?.phone ?? order.supplier.phone ?? null}
            onAnswer={() => setAnswering(true)}
            onCancel={() => setCancelling(true)}
            onClose={() => setClosing(true)}
          />
          <OrderHistory steps={historyOf(order)} />
        </div>
      </div>
      <PhoneAnswerDrawer order={order} isOpen={isAnswering} onClose={() => setAnswering(false)} />
      <CancelOrderModal order={order} isOpen={isCancelling} onClose={() => setCancelling(false)} />
      <CloseOrderModal order={order} isOpen={isClosing} onClose={() => setClosing(false)} />
    </>
  );
}
