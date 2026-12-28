import type { TDelivery, TDispatchOrder } from "./dispatch.types";

// Where a stop stands: on the road, packed and given to somebody, packed (or failed) and waiting
// for a person, or still being picked.
export type TStopKind = "road" | "ready" | "waiting" | "picking";

export const stopKindLabels: Record<TStopKind, string> = {
  road: "On the road",
  ready: "Ready to go",
  waiting: "Needs a person",
  picking: "Being picked",
};

export const stopKindTones: Record<TStopKind, string> = {
  road: "bg-info",
  ready: "bg-success",
  waiting: "bg-primary",
  picking: "bg-muted",
};

export type TStop = {
  key: string;
  kind: TStopKind;
  salesOrderId: string;
  soNumber: string;
  shopName: string;
  phone: string | null;
  area: string | null;
  address: string | null;
  pieces: number;
  totalAmount: string;
  // The open delivery, or the failed one that waits for a new attempt.
  delivery: TDelivery | null;
};

function fromDelivery(delivery: TDelivery, kind: TStopKind): TStop {
  return {
    key: delivery.salesOrder.id,
    kind,
    salesOrderId: delivery.salesOrder.id,
    soNumber: delivery.salesOrder.soNumber,
    shopName: delivery.shop.name,
    phone: delivery.shop.phone ?? null,
    area: delivery.shop.area ?? null,
    address: delivery.shop.address ?? null,
    pieces: delivery.pieces,
    totalAmount: delivery.totalAmount,
    delivery,
  };
}

function fromOrder(order: TDispatchOrder, kind: TStopKind): TStop {
  return {
    key: order.id,
    kind,
    salesOrderId: order.id,
    soNumber: order.soNumber,
    shopName: order.shop.name,
    phone: null,
    area: order.area,
    address: null,
    pieces: order.pieces,
    totalAmount: order.totalAmount,
    delivery: null,
  };
}

export function isOpenDelivery(delivery: TDelivery) {
  return delivery.status === "ASSIGNED" || delivery.status === "OUT";
}

// A batch of a packed order was blocked: the order is picked again and must not leave yet.
export function isPickedAgain(delivery: TDelivery) {
  return delivery.status === "ASSIGNED" && delivery.orderStatus === "PICKING";
}

// "Being picked" for an order that was never packed, "Being picked again" when it was.
export function stopLabel(stop: TStop) {
  return stop.kind === "picking" && stop.delivery
    ? "Being picked again"
    : stopKindLabels[stop.kind];
}

export function buildStops(
  deliveries: TDelivery[],
  packed: TDispatchOrder[],
  picking: TDispatchOrder[],
): TStop[] {
  const open = deliveries.filter(isOpenDelivery);
  const taken = new Set(open.map((delivery) => delivery.salesOrder.id));
  // Of an order that failed, only the latest attempt counts.
  const failed = new Map<string, TDelivery>();
  for (const delivery of deliveries) {
    const id = delivery.salesOrder.id;
    if (delivery.status !== "FAILED" || delivery.orderStatus !== "DELIVERY_FAILED") continue;
    if (taken.has(id) || (failed.get(id)?.attemptNo ?? 0) >= delivery.attemptNo) continue;
    failed.set(id, delivery);
  }
  return [
    ...open.filter((item) => item.status === "OUT").map((item) => fromDelivery(item, "road")),
    ...open
      .filter((item) => item.status === "ASSIGNED" && !isPickedAgain(item))
      .map((item) => fromDelivery(item, "ready")),
    ...open.filter(isPickedAgain).map((item) => fromDelivery(item, "picking")),
    ...[...failed.values()].map((item) => fromDelivery(item, "waiting")),
    ...packed.filter((item) => !taken.has(item.id)).map((item) => fromOrder(item, "waiting")),
    ...picking.filter((item) => !taken.has(item.id)).map((item) => fromOrder(item, "picking")),
  ];
}

// What a person already has to deliver, for choosing who takes the next one.
export function loadOf(deliveries: TDelivery[], memberId: string) {
  const own = deliveries.filter(
    (delivery) => isOpenDelivery(delivery) && delivery.assignedTo?.id === memberId,
  );
  const areas = [...new Set(own.flatMap((delivery) => delivery.shop.area ?? []))];
  const fact =
    own.length === 0
      ? "Nothing to deliver yet"
      : areas.length > 0
        ? `Goes to ${areas.join(", ")} today`
        : "Has deliveries today";
  return { count: own.length, areas, fact, deliveries: own };
}
