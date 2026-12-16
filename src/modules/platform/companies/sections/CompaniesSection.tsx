"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { CompanyStatusBadge } from "../CompanyStatusBadge";
import { formatBdt } from "@/lib/formatNumber";
import { planLabels, planMonthly } from "../company-labels";
import type { TCompany, TCompanyPlan, TCompanyStatus } from "../companies.types";
import { StatusChangeDialog } from "./StatusChangeDialog";

type TCompaniesSectionProps = {
  initialCompanies: TCompany[];
};

export function CompaniesSection(props: TCompaniesSectionProps) {
  const { initialCompanies } = props;
  const searchParams = useSearchParams();
  const [companies, setCompanies] = useState(initialCompanies);
  const [pending, setPending] = useState<TCompany | null>(null);

  const query = searchParams.get("q") ?? "";
  const status = searchParams.get("status") ?? "all";
  const plan = searchParams.get("plan") ?? "all";
  const visible = filterCompanies(companies, { query, status, plan });

  const confirmChange = (company: TCompany) => {
    const next: TCompanyStatus = company.status === "suspended" ? "active" : "suspended";
    setCompanies((current) =>
      current.map((item) => (item.id === company.id ? { ...item, status: next } : item)),
    );
    setPending(null);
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
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="sm:w-48">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => setUrlParam("status", event.target.value, "all")}
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="ended">Ended</option>
          </Select>
        </div>
        <div className="sm:w-48">
          <Select
            aria-label="Filter by plan"
            value={plan}
            onChange={(event) => setUrlParam("plan", event.target.value, "all")}
          >
            <option value="all">All plans</option>
            <option value="trial">Free trial</option>
            <option value="starter">Starter</option>
            <option value="business">Business</option>
          </Select>
        </div>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="text-title-md">No companies match your filters</p>
            <Button variant="secondary" size="sm" onClick={clearUrlParams}>
              Clear filters
            </Button>
          </div>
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
              {visible.map((company) => (
                <CompanyRow key={company.id} company={company} onChangeStatus={setPending} />
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <StatusChangeDialog
        company={pending}
        onCancel={() => setPending(null)}
        onConfirm={confirmChange}
      />
    </div>
  );
}

type TCompanyRowProps = {
  company: TCompany;
  onChangeStatus: (company: TCompany) => void;
};

function CompanyRow(props: TCompanyRowProps) {
  const { company, onChangeStatus } = props;
  const isSuspended = company.status === "suspended";

  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col">
          <span className="text-title-sm">{company.name}</span>
          <span className="text-body-sm text-muted">
            {company.ownerEmail} · since {formatMonth(company.joinedOn)}
          </span>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-col">
          <span>{planLabels[company.plan]}</span>
          {company.trialEndsOn && (
            <span className="text-body-sm text-muted">Ends {formatDate(company.trialEndsOn)}</span>
          )}
        </div>
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {company.warehousesUsed} / {company.warehousesLimit}
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {company.usersUsed} / {company.usersLimit}
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {formatBdt(planMonthly[company.plan])}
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

type TFilters = {
  query: string;
  status: string;
  plan: string;
};

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatMonth(isoDate: string) {
  return monthFormat.format(new Date(isoDate));
}

function filterCompanies(companies: TCompany[], filters: TFilters) {
  const { query, status, plan } = filters;
  const needle = query.trim().toLowerCase();

  return companies.filter((company) => {
    if (status !== "all" && company.status !== status) return false;
    if (plan !== "all" && company.plan !== (plan as TCompanyPlan)) return false;
    if (!needle) return true;
    return [company.name, company.ownerName, company.ownerEmail].some((value) =>
      value.toLowerCase().includes(needle),
    );
  });
}
