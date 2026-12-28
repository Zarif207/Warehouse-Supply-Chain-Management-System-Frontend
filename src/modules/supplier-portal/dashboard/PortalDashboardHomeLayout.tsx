"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { TruckMark } from "@/components/art/TruckMark";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { formatMoney } from "@/lib/money";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { usePortalCompany } from "../portal-company";
import { PackBox } from "../PackBox";
import type { TPortalOrder } from "../portal.types";
import { usePortalDashboard, usePortalOrderGroup } from "../services/portal.service.hooks";
import {
  PortalAnswerModal,
  type TPortalAnswerChoice,
} from "../purchase-orders/sections/PortalAnswerModal";
import { DayColumn } from "./sections/DayColumn";
import { PortalSummary } from "./sections/PortalSummary";

const openStatuses = ["APPROVED", "ACCEPTED", "PARTLY_RECEIVED"] as const;
const DISPLAY_LIMIT = 12;

export function PortalDashboardHomeLayout() {
  const { me, company } = usePortalCompany();
  const dashboard = usePortalDashboard();
  const groups = usePortalOrderGroup(openStatuses, "");
  const pending = groups.some((group) => group.isPending);
  const error = groups.find((group) => group.error)?.error ?? dashboard.error;
  const orders = groups.flatMap((group) => group.data?.data ?? []);
  const total = groups.reduce((sum, group) => sum + (group.data?.meta?.total ?? 0), 0);
  const [selection, setSelection] = useState<{
    order: TPortalOrder;
    choice: TPortalAnswerChoice;
  } | null>(null);
  const counts = dashboard.data;
  const today = todayInDhaka();
  const takenGoods = [
    ...new Set(
      orders.flatMap((order) =>
        order.items.filter((line) => line.quantityGood > 0).map((line) => line.product.name),
      ),
    ),
  ];
  const places = new Set(
    orders.map(({ deliverTo }) => [deliverTo.name, deliverTo.address].filter(Boolean).join(", ")),
  );
  const onlyPlace = places.size === 1 ? [...places][0] : "";
  const dayOf = (order: TPortalOrder) =>
    order.status === "APPROVED" ? order.requestedDeliveryDate : order.promisedDeliveryDate;
  const shown = [...orders]
    .sort((a, b) => (dayOf(a) ?? "9999").localeCompare(dayOf(b) ?? "9999"))
    .slice(0, DISPLAY_LIMIT);
  if (isApiError(error) && error.kind === "forbidden")
    return (
      <PageBody>
        <Panel>
          <AccessDenied backHref="/portal/purchase-orders" />
        </Panel>
      </PageBody>
    );
  return (
    <PageBody>
      <Panel className="px-5 py-4">
        <h1 className="text-display-md">
          {greeting()}, {me.user.name.split(" ")[0]}
        </h1>
        <p className="text-body-sm text-muted">
          {company.name}, {formatWeekday(today)}
        </p>
      </Panel>
      {error ? (
        <Panel>
          <ErrorState
            error={error}
            onRetry={() => {
              dashboard.refetch();
              groups.forEach((group) => group.refetch());
            }}
          />
        </Panel>
      ) : !counts || pending ? (
        <Skeleton className="h-72" />
      ) : (
        <>
          <Panel className="overflow-hidden">
            <div className="bg-primary text-on-primary">
              <div className="flex items-end justify-between gap-3 p-6 sm:p-8">
                <div>
                  <p className="font-semibold">{company.name} owes you</p>
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-semibold sm:text-5xl">
                      {formatMoney(counts.due)}
                    </span>
                    <span>for the good pieces they took</span>
                  </p>
                </div>
                <div className="hidden items-end gap-4 md:flex">
                  <TruckMark
                    first="fill-canvas"
                    second="fill-ink"
                    wheel="stroke-ink"
                    className="w-44"
                  />
                  <PackBox names={takenGoods} className="hidden xl:grid" />
                </div>
              </div>
              <div className="road h-4" />
            </div>
            <PortalSummary counts={counts} orders={orders} today={today} />
          </Panel>
          <Panel className="flex flex-col gap-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-display-md">Your days with {company.name}</h2>
                <p className="text-body-sm text-muted">
                  {total} {total === 1 ? "order is" : "orders are"} open
                </p>
              </div>
              <ShowIf condition={onlyPlace !== ""}>
                <p className="flex items-center gap-2 text-body-sm text-muted">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  All to {onlyPlace}
                </p>
              </ShowIf>
            </div>
            {shown.length === 0 ? (
              <EmptyState
                title="Nothing is open"
                description="New orders from the company will appear here."
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {shown.map((order, index) => (
                  <DayColumn
                    key={order.id}
                    order={order}
                    today={today}
                    isFirst={index === 0}
                    onAnswer={(choice) => setSelection({ order, choice })}
                  />
                ))}
              </div>
            )}
            {total > shown.length ? (
              <BaseButton variant="secondary" asChild className="self-end">
                <Link href="/portal/purchase-orders">See all orders</Link>
              </BaseButton>
            ) : null}
          </Panel>
        </>
      )}
      {selection ? (
        <PortalAnswerModal
          order={selection.order}
          choice={selection.choice}
          companyName={company.name}
          onClose={() => setSelection(null)}
        />
      ) : null}
    </PageBody>
  );
}
function greeting() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Dhaka",
    }).format(new Date()),
  );
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}
