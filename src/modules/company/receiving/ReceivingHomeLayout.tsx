"use client";

import { Suspense, use, useState } from "react";
import { PageBody, Panel } from "@/components/Panel";
import { useListParams } from "@/components/data-table/useListParams";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import { setUrlParams } from "@/lib/urlFilters";
import type { TArrival } from "./receiving.types";
import { ArrivalDetail } from "./sections/ArrivalDetail";
import { ArrivalList, ArrivalListSkeleton } from "./sections/ArrivalList";
import { CountFlow } from "./sections/count/CountFlow";
import { useArrivals } from "./services/receiving.service.hooks";

type TReceivingHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

// Owner, manager and staff all receive goods, so there is no role check on this page.
export function ReceivingHomeLayout(props: TReceivingHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense
        fallback={
          <Panel>
            <ArrivalListSkeleton />
          </Panel>
        }
      >
        <ReceivingContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// On a narrow screen the delivery is a view of its own, so it gets a history entry and the back
// button returns to the list. Beside the list it only replaces the address.
function openArrival(orderId: string) {
  const query = new URLSearchParams(window.location.search);
  query.set("order", orderId);
  if (window.matchMedia("(min-width: 64rem)").matches) {
    window.history.replaceState(null, "", `?${query}`);
  } else {
    window.history.pushState(null, "", `?${query}`);
  }
}

function ReceivingContent(props: TReceivingHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { values, search, set } = useListParams(["order"]);
  const query = useArrivals(search);
  // What is being counted stays here, so a reload of the list never removes the open modal.
  const [counting, setCounting] = useState<{ arrival: TArrival; run: number } | null>(null);
  const [isCounting, setCountOpen] = useState(false);
  const base = `/workspace/${companySlug}`;
  const today = todayInDhaka();

  const arrivals = query.data ?? [];
  const selected = arrivals.find((arrival) => arrival.purchaseOrder.id === values.order);
  // A wide screen always shows one delivery; a phone shows the list until one is chosen.
  const shown = selected ?? arrivals[0];
  const error = query.isError && !query.data ? query.error : null;

  const startCounting = (arrival: TArrival) => {
    setCounting((current) => ({ arrival, run: (current?.run ?? 0) + 1 }));
    setCountOpen(true);
  };

  return (
    <>
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <ArrivalList
          className={cn(selected && "max-lg:hidden")}
          arrivals={arrivals}
          isLoading={query.isPending}
          error={error}
          onRetry={() => query.refetch()}
          search={search}
          onSearch={(value) => set("search", value)}
          shownId={shown?.purchaseOrder.id ?? ""}
          onSelect={openArrival}
          today={today}
          homeHref={`${base}/dashboard`}
        />
        {shown && !error ? (
          <ArrivalDetail
            key={shown.purchaseOrder.id}
            className={cn("lg:col-span-2", !selected && "max-lg:hidden")}
            arrival={shown}
            today={today}
            onCount={() => startCounting(shown)}
            onBack={() => setUrlParams({ order: "" })}
          />
        ) : null}
      </div>
      {counting ? (
        <CountFlow
          key={counting.run}
          arrival={counting.arrival}
          isOpen={isCounting}
          onClose={() => setCountOpen(false)}
          base={base}
        />
      ) : null}
    </>
  );
}
