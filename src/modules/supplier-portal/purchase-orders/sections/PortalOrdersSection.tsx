"use client";

import { useState } from "react";
import { PortalAnswerModal, type TPortalAnswerChoice } from "./PortalAnswerModal";
import { AutoLoadMore } from "@/components/AutoLoadMore";
import { FilterChips } from "@/components/data-table/FilterChips";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { todayInDhaka } from "@/lib/formatDate";
import { usePortalCompany } from "../../portal-company";
import type { TPortalOrderStatus, TPortalOrder } from "../../portal.types";
import {
  usePortalDashboard,
  usePortalOrderGroup,
  usePortalOrderPages,
} from "../../services/portal.service.hooks";
import { OrderRowsSkeleton, PortalOrderRow } from "./PortalOrderRow";

// The chips that stand for more than one status.
const groups: Record<string, readonly TPortalOrderStatus[]> = {
  accepted: ["ACCEPTED", "PARTLY_RECEIVED"],
  finished: ["RECEIVED", "CLOSED", "DECLINED", "CANCELLED"],
};

const noStatuses: readonly TPortalOrderStatus[] = [];

export function PortalOrdersSection() {
  const { company } = usePortalCompany();
  const [selection, setSelection] = useState<{
    order: TPortalOrder;
    choice: TPortalAnswerChoice;
  } | null>(null);
  const { values, search, set, clear } = useListParams(["show"]);
  const show = values.show;
  const statuses = groups[show] ?? noStatuses;
  const isGroup = statuses.length > 0;
  const dashboard = usePortalDashboard();
  const pages = usePortalOrderPages(
    { status: show === "answer" ? "APPROVED" : undefined, search },
    !isGroup,
  );
  const parts = usePortalOrderGroup(statuses, search);

  const rows = isGroup
    ? parts
        .flatMap((part) => part.data?.data ?? [])
        .sort((a, b) => (b.sentAt ?? "").localeCompare(a.sentAt ?? ""))
    : (pages.data?.pages.flatMap((page) => page.data) ?? []);
  const query = isGroup
    ? {
        isPending: parts.some((part) => part.isPending),
        error: parts.find((part) => part.error)?.error ?? null,
        refetch: () => parts.forEach((part) => part.refetch()),
      }
    : {
        isPending: pages.isPending,
        // A later page that fails keeps the rows; AutoLoadMore offers to try again.
        error: pages.data ? null : pages.error,
        refetch: pages.refetch,
      };
  // One call of a group holds at most 100 orders.
  const isCut = isGroup && parts.some((part) => (part.data?.meta?.totalPages ?? 1) > 1);
  const today = todayInDhaka();

  const chips = [
    { value: "", label: "All" },
    { value: "answer", label: "Needs an answer", count: dashboard.data?.newOrders },
    { value: "accepted", label: "Accepted", count: dashboard.data?.acceptedOrders },
    { value: "finished", label: "Finished" },
  ];

  return (
    <>
      <Panel className="flex flex-col gap-4 px-4 py-6 sm:px-8">
        <div>
          <h1 className="text-display-xl">Purchase orders</h1>
          <p className="text-body-sm text-muted">From {company.name}</p>
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips
            label="Which orders"
            chips={chips}
            value={show}
            onChange={(value) => set("show", value)}
          />
          <SearchField
            value={search}
            onSearch={(value) => set("search", value)}
            placeholder="Search by order number"
            className="lg:w-80"
          />
        </div>
      </Panel>

      <ListState
        query={query}
        rows={rows}
        isFiltered={search !== ""}
        onClearFilters={clear}
        deniedHref="/portal/dashboard"
        skeleton={<OrderRowsSkeleton />}
        isFramed
        empty={<EmptyState art="/website/approvals.svg" title={emptyTitle(show, company.name)} />}
      >
        <ul className="flex flex-col gap-4">
          {rows.map((order) => (
            <PortalOrderRow
              key={order.id}
              order={order}
              today={today}
              onAnswer={(choice) => setSelection({ order, choice })}
            />
          ))}
        </ul>
        <ShowIf condition={isCut}>
          <Panel className="mt-4 px-5 py-4 text-center text-body-sm text-muted">
            The newest orders are shown. Search by number to find an older one.
          </Panel>
        </ShowIf>
        <ShowIf condition={!isGroup}>
          <AutoLoadMore
            hasMore={pages.hasNextPage}
            isLoading={pages.isFetchingNextPage}
            isFailed={pages.isFetchNextPageError}
            onLoad={pages.fetchNextPage}
            skeleton={<OrderRowsSkeleton rows={1} />}
          />
        </ShowIf>
      </ListState>
      {selection ? (
        <PortalAnswerModal
          order={selection.order}
          choice={selection.choice}
          companyName={company.name}
          onClose={() => setSelection(null)}
        />
      ) : null}
    </>
  );
}

function emptyTitle(show: string, companyName: string) {
  if (show === "answer") return "Nothing waits for your answer";
  if (show === "accepted") return "No accepted order right now";
  if (show === "finished") return "No finished order yet";
  return `No orders from ${companyName} yet`;
}
