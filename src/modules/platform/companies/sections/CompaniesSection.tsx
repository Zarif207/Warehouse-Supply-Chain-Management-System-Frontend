"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import type { TPlatformPlan } from "../../plans/plans.types";
import { companyStatuses, type TCompany, type TCompanyFilters } from "../companies.types";
import { useCompanies } from "../services/companies.service.hooks";
import { CompanyCards, CompanyCardsSkeleton } from "./CompanyCards";
import { CompanyDetailDrawer } from "./CompanyDetailDrawer";
import { StatusChangeDialog } from "./StatusChangeDialog";

type TCompaniesSectionProps = {
  // Undefined while the plans are not known: the prices are left out.
  plans?: TPlatformPlan[];
};

// The two plans the backend always has, for the filter while there is no plans route.
const defaultPlanOptions = [
  { code: "STARTER", name: "Starter" },
  { code: "BUSINESS", name: "Business" },
];

// Start with all company statuses.
const defaultStatus = "all";

function toFilters(searchParams: URLSearchParams): TCompanyFilters {
  const status = searchParams.get("status");
  return {
    q: searchParams.get("q") ?? "",
    status: status === "all" ? "all" : (companyStatuses.find((s) => s === status) ?? defaultStatus),
    plan: searchParams.get("plan") ?? "all",
  };
}

export function CompaniesSection(props: TCompaniesSectionProps) {
  const { plans } = props;
  const searchParams = useSearchParams();
  const filters = toFilters(searchParams);
  const companiesQuery = useCompanies(filters);
  const [asked, setAsked] = useState<TCompany | null>(null);

  const companies = companiesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = companiesQuery.data?.pages.at(-1)?.meta?.total ?? companies.length;
  const selectedId = searchParams.get("company");
  const selected = companies.find((company) => company.id === selectedId);
  const closeDetail = () => setUrlParam("company", "");

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Panel className="flex flex-col gap-3 p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search companies"
            placeholder="Search by company or owner"
            defaultValue={filters.q}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {(["all", "ACTIVE", "SUSPENDED"] as const).map((status) => (
            <BaseButton
              key={status}
              size="sm"
              variant="secondary"
              className={cn(
                filters.status === status &&
                  "border-primary-soft bg-primary-soft text-primary-text",
              )}
              onClick={() => setUrlParam("status", status, defaultStatus)}
            >
              {status === "all" ? "All" : status === "ACTIVE" ? "Active" : "Suspended"}
            </BaseButton>
          ))}
        </div>
        <div className="sm:w-48">
          <Select
            aria-label="Filter by plan"
            value={filters.plan}
            onChange={(event) => setUrlParam("plan", event.target.value, "all")}
          >
            <option value="all">All plans</option>
            <option value="TRIAL">Free trial</option>
            {(plans ?? defaultPlanOptions).map((plan) => (
              <option key={plan.code} value={plan.code}>
                {plan.name}
              </option>
            ))}
          </Select>
        </div>
      </Panel>

      <Panel className="flex flex-wrap gap-4 px-4 py-3 text-body-sm text-muted">
        <span>Pink marks: warehouse or person in use</span>
        <span>Hollow marks: still free</span>
      </Panel>
      {companiesQuery.isError ? (
        <Panel>
          <ErrorState error={companiesQuery.error} onRetry={() => companiesQuery.refetch()} />
        </Panel>
      ) : (
        <CustomSuspense isLoading={companiesQuery.isPending} fallback={<CompanyCardsSkeleton />}>
          <NoResultFoundWrapper
            data={companies}
            fallback={
              <Panel>
                <EmptyState
                  icon={SearchX}
                  title="No companies match your filters"
                  action={
                    <BaseButton variant="secondary" size="sm" onClick={clearUrlParams}>
                      Clear filters
                    </BaseButton>
                  }
                />
              </Panel>
            }
          >
            <CompanyCards
              companies={companies}
              plans={plans}
              onOpen={(company) => setUrlParam("company", company.id)}
            />
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <InfiniteScrollFooter
        shown={companies.length}
        total={total}
        onLoadMore={() => {
          if (!companiesQuery.isFetchingNextPage) void companiesQuery.fetchNextPage();
        }}
      />
      <CompanyDetailDrawer
        company={selected}
        onClose={closeDetail}
        onChangeStatus={(company) => {
          closeDetail();
          setAsked(company);
        }}
      />
      <StatusChangeDialog company={asked} onCancel={() => setAsked(null)} />
    </div>
  );
}
