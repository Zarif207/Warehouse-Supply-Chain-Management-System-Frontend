"use client";

import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageBody, Panel } from "@/components/Panel";
import { isApiError } from "@/lib/apiError";
import { usePortalCompany } from "../portal-company";
import { usePortalDashboard, usePortalOrders } from "../services/portal.service.hooks";
import { OpenOrder, OpenOrderSkeleton } from "./sections/OpenOrder";
import { OtherOrders, OtherOrdersSkeleton } from "./sections/OtherOrders";
import { PortalStats, PortalStatsSkeleton } from "./sections/PortalStats";

// How many orders the side panel shows.
const OTHERS = 4;

export function PortalDashboardHomeLayout() {
  const { me, company } = usePortalCompany();
  const dashboard = usePortalDashboard();
  // The order that waits longest, and the newest ones; asked together.
  const waiting = usePortalOrders({ status: "APPROVED", sortOrder: "asc", page: 1, limit: 1 });
  const recent = usePortalOrders({ page: 1, limit: OTHERS + 1 });
  const open = waiting.data?.data[0];
  const others = (recent.data?.data ?? []).filter((order) => order.id !== open?.id);
  const hasNone = recent.data?.data.length === 0 && waiting.data?.data.length === 0;
  const failed = waiting.error ?? recent.error;

  const isForbidden = [dashboard.error, failed].some(
    (error) => isApiError(error) && error.kind === "forbidden",
  );
  if (isForbidden) {
    return (
      <PageBody>
        <Panel>
          <AccessDenied backHref="/portal/purchase-orders" />
        </Panel>
      </PageBody>
    );
  }

  return (
    <PageBody>
      <Panel className="px-4 py-6 sm:px-8">
        <h1 className="text-display-xl text-balance">
          {greeting()}, {me.user.name.split(" ")[0]}
        </h1>
        <p className="text-body-sm text-muted">{company.name}</p>
      </Panel>

      {dashboard.error ? (
        <Panel>
          <ErrorState error={dashboard.error} onRetry={() => dashboard.refetch()} />
        </Panel>
      ) : dashboard.data ? (
        <PortalStats
          dashboard={dashboard.data}
          companyName={company.name}
          oldestSentAt={open?.sentAt ?? null}
          orders={recent.data?.data ?? []}
        />
      ) : (
        <PortalStatsSkeleton />
      )}

      <div className="grid items-start gap-5 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          {failed ? (
            <Panel>
              <ErrorState
                error={failed}
                onRetry={() => {
                  waiting.refetch();
                  recent.refetch();
                }}
              />
            </Panel>
          ) : waiting.isPending || recent.isPending ? (
            <OpenOrderSkeleton />
          ) : (
            <OpenOrder order={open} companyName={company.name} hasNone={hasNone} />
          )}
        </div>
        {failed || hasNone ? null : recent.isPending ? (
          <OtherOrdersSkeleton />
        ) : (
          <OtherOrders orders={others.slice(0, OTHERS)} />
        )}
      </div>
    </PageBody>
  );
}

// By the clock of Dhaka, where the warehouses are.
function greeting() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Dhaka",
    }).format(new Date()),
  );
  if (hour < 12) return "Good morning";
  return hour < 17 ? "Good afternoon" : "Good evening";
}
