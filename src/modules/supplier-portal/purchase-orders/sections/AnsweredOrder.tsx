import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { OrderLines } from "../../OrderLines";
import { formatLongDay } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { OrderHead } from "./OrderHead";
import { OrderSteps } from "./OrderSteps";

type TAnsweredOrderProps = {
  order: TPortalOrder;
  companyName: string;
};

// An order that needs no answer and has no receipt: accepted, declined or ended.
export function AnsweredOrder(props: TAnsweredOrderProps) {
  const { order, companyName } = props;
  const { status, declineReason, items } = order;
  const isWaiting = status === "ACCEPTED" || status === "PARTLY_RECEIVED" || status === "RECEIVED";

  return (
    <>
      <OrderHead order={order} companyName={companyName} title={answeredTitle(order, companyName)}>
        <div className="border-t border-hairline-soft pt-5">
          <OrderSteps order={order} />
        </div>
      </OrderHead>
      <ShowIf condition={status === "DECLINED" && declineReason !== null}>
        <Panel className="px-4 py-5 sm:px-8">
          <h2 className="text-title-sm font-semibold">Your reason</h2>
          <p className="text-body-md break-words">{declineReason}</p>
        </Panel>
      </ShowIf>
      <Panel className="px-4 py-3 sm:px-8">
        <OrderLines items={items} showPrices />
        <ShowIf condition={isWaiting}>
          <p className="border-t border-hairline-soft py-3 text-body-sm text-muted">
            {companyName} has not counted yet.
          </p>
        </ShowIf>
      </Panel>
    </>
  );
}

function answeredTitle(order: TPortalOrder, companyName: string) {
  const { status, promisedDeliveryDate } = order;
  if (status === "DECLINED") return "You said no to this order";
  if (status === "CANCELLED") return `${companyName} cancelled this order`;
  if (status === "CLOSED") return `${companyName} closed this order`;
  return promisedDeliveryDate
    ? `You said yes. Bring it on ${formatLongDay(promisedDeliveryDate)}`
    : "You said yes";
}
