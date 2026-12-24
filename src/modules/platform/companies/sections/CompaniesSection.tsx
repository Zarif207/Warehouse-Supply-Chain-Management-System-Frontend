"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoney } from "@/lib/money";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import type { TPlatformPlan } from "../../plans/plans.types";
import { CompanyStatusBadge } from "../CompanyStatusBadge";
import { describeSubscription, getPlanName } from "../company-labels";
import { companyStatuses, type TCompany, type TCompanyFilters } from "../companies.types";
import { useCompanies, useCompanyCommand } from "../services/companies.service.hooks";
import { StatusChangeDialog } from "./StatusChangeDialog";

type TCompaniesSectionProps = {
  plans: TPlatformPlan[];
};

function toFilters(searchParams: URLSearchParams): TCompanyFilters {
  const status = searchParams.get("status");
  return {
    q: searchParams.get("q") ?? "",
    status: companyStatuses.find((item) => item === status) ?? "all",
    plan: searchParams.get("plan") ?? "all",
  };
}

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function CompaniesSection(props: TCompaniesSectionProps) {
  const { plans } = props;
  const searchParams = useSearchParams();
  const filters = toFilters(searchParams);
  const companiesQuery = useCompanies(filters);
  const command = useCompanyCommand();
  const [pending, setPending] = useState<TCompany | null>(null);

  const companies = companiesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = companiesQuery.data?.pages.at(-1)?.meta?.total ?? companies.length;

  const confirmChange = (company: TCompany) => {
    const isSuspended = company.status === "SUSPENDED";
    command.mutate(
      { id: company.id, command: isSuspended ? "reactivate" : "suspend" },
      {
        onSuccess: () => {
          setPending(null);
          toast.success(isSuspended ? "Company is active again" : "Company suspended", {
            description: company.name,
          });
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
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
        <div className="sm:w-48">
          <Select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) => setUrlParam("status", event.target.value, "all")}
          >
            <option value="all">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
          </Select>
        </div>
        <div className="sm:w-48">
          <Select
            aria-label="Filter by plan"
            value={filters.plan}
            onChange={(event) => setUrlParam("plan", event.target.value, "all")}
          >
            <option value="all">All plans</option>
            <option value="TRIAL">Free trial</option>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.code}>
                {plan.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {companiesQuery.isPending ? (
          <Skeleton className="h-96 w-full" />
        ) : companiesQuery.isError ? (
          <ErrorState
            message={companiesQuery.error.message}
            onRetry={() => companiesQuery.refetch()}
          />
        ) : companies.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No companies match your filters"
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead className="text-right">Warehouses</TableHead>
                <TableHead className="text-right">Users</TableHead>
                <TableHead className="text-right">Monthly</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((company) => (
                <CompanyRow
                  key={company.id}
                  company={company}
                  price={plans.find((plan) => plan.code === company.plan?.code)?.monthlyPrice}
                  onChangeStatus={setPending}
                />
              ))}
            </TableBody>
          </Table>
        )}
        <InfiniteScrollFooter
          shown={companies.length}
          total={total}
          onLoadMore={() => {
            if (!companiesQuery.isFetchingNextPage) void companiesQuery.fetchNextPage();
          }}
        />
      </div>

      <StatusChangeDialog
        company={pending}
        isSaving={command.isPending}
        onCancel={() => setPending(null)}
        onConfirm={confirmChange}
      />
    </div>
  );
}

type TCompanyRowProps = {
  company: TCompany;
  // Monthly price of the plan, or undefined on a trial.
  price?: string;
  onChangeStatus: (company: TCompany) => void;
};

function CompanyRow(props: TCompanyRowProps) {
  const { company, price, onChangeStatus } = props;
  const isSuspended = company.status === "SUSPENDED";
  const note = describeSubscription(company);

  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col">
          <span className="text-title-sm">{company.name}</span>
          <span className="text-body-sm text-muted">
            {company.owner.email} · since {monthFormat.format(new Date(company.createdAt))}
          </span>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-col">
          <span>{getPlanName(company)}</span>
          {note && <span className="text-body-sm text-muted">{note}</span>}
        </div>
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {company.warehousesUsed} / {company.warehousesLimit}
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {company.usersUsed} / {company.usersLimit}
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {formatMoney(price ?? "0")}
      </TableCell>
      <TableCell>
        <CompanyStatusBadge status={company.status} />
      </TableCell>
      <TableCell className="text-right">
        <Button variant="secondary" size="sm" onClick={() => onChangeStatus(company)}>
          {isSuspended ? "Activate" : "Suspend"}
        </Button>
      </TableCell>
    </TableRow>
  );
}
