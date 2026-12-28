import { TruckMark } from "@/components/art/TruckMark";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { formatWeekday } from "@/lib/formatDate";
import { PackArt } from "@/components/art/PackArt";
import { ProductArt } from "../../ProductArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import { PackBox } from "../../PackBox";
import { formatLongDay, piecesOf } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { OrderHead } from "./OrderHead";
import { OrderSteps } from "./OrderSteps";
import type { TPortalAnswerChoice } from "./PortalAnswerModal";

export function AnswerOrder(props: {
  order: TPortalOrder;
  companyName: string;
  onAnswer?: (choice: TPortalAnswerChoice) => void;
}) {
  const { order, companyName, onAnswer } = props;
  const asking = order.status === "APPROVED";
  const accepted = order.status === "ACCEPTED";
  const title = asking
    ? `Can you bring ${formatCount(piecesOf(order))} pieces to ${order.deliverTo.name}?`
    : accepted
      ? order.promisedDeliveryDate
        ? `You said yes. Bring it on ${formatLongDay(order.promisedDeliveryDate)}`
        : "You said yes"
      : order.status === "DECLINED"
        ? "You said no to this order"
        : `${companyName} ${order.status === "CANCELLED" ? "cancelled" : "closed"} this order`;
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col overflow-hidden rounded-md bg-canvas shadow-card lg:col-span-2">
        <OrderHead
          order={order}
          companyName={companyName}
          title={title}
          className="rounded-none border-0"
        />
        <div className="overflow-hidden">
          {asking || accepted ? (
            <div className="bg-primary text-on-primary">
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <p>{asking ? "Waits for your answer" : "You promised"}</p>
                  <p className="text-4xl font-semibold">
                    {accepted && order.promisedDeliveryDate
                      ? formatLongDay(order.promisedDeliveryDate)
                      : formatCount(piecesOf(order))}{" "}
                    <span className="text-body-md">
                      {accepted
                        ? `${formatCount(piecesOf(order))} pieces to bring`
                        : "pieces to bring"}
                    </span>
                  </p>
                </div>
                <div className="flex items-end gap-4">
                  <TruckMark
                    first="fill-canvas"
                    second="fill-ink"
                    wheel="stroke-ink"
                    className="w-20 sm:w-32"
                  />
                  <PackBox
                    names={order.items.map((line) => line.product.name)}
                    className="hidden xl:grid"
                  />
                </div>
              </div>
              <div className="road h-4" />
            </div>
          ) : null}
          <div className="p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {order.items.map((line) => {
                const packs = Math.floor(line.quantityOrdered / 10);
                const shown = Math.min(packs, 48);
                const tone = toneOf(line.product.name);
                return (
                  <article
                    key={line.id}
                    className="flex min-h-80 flex-col gap-4 rounded-md p-4 shadow-card xl:min-h-[480px]"
                  >
                    <header className="flex items-center gap-3">
                      <ProductArt name={line.product.name} />
                      <div>
                        <h3 className="font-semibold">{line.product.name}</h3>
                        <p className="text-body-sm text-muted">
                          {formatMoney(line.unitBuyingPrice)} a piece
                        </p>
                      </div>
                    </header>
                    <div
                      className="flex flex-1 flex-wrap content-center justify-center gap-3"
                      aria-hidden="true"
                    >
                      {Array.from({ length: shown }, (_, i) => (
                        <PackArt
                          key={i}
                          kind={packKindOf(line.product.name)}
                          className={cn("size-6", tone.art)}
                        />
                      ))}
                      {line.quantityOrdered > shown * 10 ? (
                        <span className="text-caption-sm text-muted">
                          +{formatCount(line.quantityOrdered - shown * 10)} pieces
                        </span>
                      ) : null}
                    </div>
                    <footer className="flex justify-between border-t border-hairline-soft pt-3">
                      <div>
                        <p className="text-caption-sm text-muted">Pieces</p>
                        <p className="text-title-md">{formatCount(line.quantityOrdered)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-caption-sm text-muted">Total</p>
                        <p className="text-title-md">{formatMoney(line.lineTotal)}</p>
                      </div>
                    </footer>
                  </article>
                );
              })}
            </div>
            <p className="border-t border-hairline-soft pt-3 mt-4 text-caption-sm text-muted">
              Each drawn pack is 10 pieces
            </p>
          </div>
        </div>
      </div>
      <Panel className="flex flex-col gap-5 p-6">
        <h2 className="text-display-md">Where it is</h2>
        <OrderSteps order={order} vertical />
        {asking ? (
          <div className="border-t border-hairline-soft pt-4">
            <p className="text-muted text-body-sm">Wanted by</p>
            <p className="font-semibold">
              {order.requestedDeliveryDate
                ? formatWeekday(order.requestedDeliveryDate)
                : "No day asked"}
            </p>
            <p className="mt-4 text-body-sm text-muted">Your total</p>
            <p className="font-semibold">{formatMoney(order.totalAmount)}</p>
          </div>
        ) : null}
        {order.status === "DECLINED" && order.declineReason ? (
          <div className="rounded-md bg-surface-soft p-4">
            <p className="text-body-sm text-muted">Your reason</p>
            <p>{order.declineReason}</p>
          </div>
        ) : null}
        {asking && onAnswer ? (
          <div className="mt-auto flex justify-end gap-2">
            <BaseButton variant="secondary" onClick={() => onAnswer("no")}>
              Say no
            </BaseButton>
            <BaseButton onClick={() => onAnswer("yes")}>Say yes</BaseButton>
          </div>
        ) : null}
      </Panel>
    </div>
  );
}
