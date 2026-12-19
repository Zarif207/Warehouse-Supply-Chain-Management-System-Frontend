"use client";

import { Printer } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { setUrlParam } from "@/lib/urlFilters";
import { defaultReportId, type TReportId, toReportId } from "../report-tables";
import { defaultPeriod, getSummary, periods, toPeriod } from "../reports-calc";
import type { TReportsData } from "../reports.types";
import { MonthlyChart } from "./MonthlyChart";
import { ReportLibrary } from "./ReportLibrary";
import { TopSellersTable } from "./TopSellersTable";
import { WarehouseComparison } from "./WarehouseComparison";

type TReportsSectionProps = {
  data: TReportsData;
  base: string;
};

export function ReportsSection(props: TReportsSectionProps) {
  const { data, base } = props;
  const searchParams = useSearchParams();
  const openReportRef = useRef<HTMLElement>(null);

  const period = toPeriod(searchParams.get("period"));
  const reportId = toReportId(searchParams.get("report"));
  const summary = getSummary(data, period);
  const canCompare = data.warehouses.length > 1;
  const scope = canCompare
    ? "all warehouses"
    : data.warehouses.map((warehouse) => warehouse.name).join(", ");

  const openReport = (id: TReportId) => {
    setUrlParam("report", id, defaultReportId);
    openReportRef.current?.focus({ preventScroll: true });
    openReportRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reports"
        description={`Stock value, shop dues and losses. Last ${period} days, ${scope}.`}
        actions={
          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <Select
              aria-label="Period"
              className="h-12"
              value={period}
              onChange={(event) => setUrlParam("period", event.target.value, defaultPeriod)}
            >
              {periods.map((item) => (
                <option key={item} value={item}>
                  Last {item} days
                </option>
              ))}
            </Select>
            <Button onClick={() => window.print()}>
              <Printer aria-hidden="true" />
              Print or save as PDF
            </Button>
          </div>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <StatCard
            label="Stock value"
            value={formatBdt(summary.stockValue)}
            hint="At buying price, without quarantine"
          />
        </li>
        <li>
          <StatCard
            label="Total shop dues"
            value={formatBdt(summary.shopDues)}
            hint={`From ${formatCount(summary.shopsWithDue)} shops`}
            href={`${base}/customers`}
          />
        </li>
        <li>
          <StatCard
            label="Overdue shops"
            value={formatCount(summary.overdueShops)}
            hint={`${formatBdt(summary.overdueAmount)} past the payment date`}
            href={`${base}/customers`}
            isProblem={summary.overdueShops > 0}
          />
        </li>
        <li>
          <StatCard
            label="Losses"
            value={formatBdt(summary.losses)}
            hint="Disposed or lost, at buying price"
          />
        </li>
      </ul>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className={canCompare ? "min-w-0 xl:col-span-2" : "min-w-0 xl:col-span-3"}>
          <MonthlyChart rows={data.months} asOf={data.asOf} />
        </div>
        {canCompare && (
          <WarehouseComparison
            warehouses={summary.warehouses}
            period={period}
            onOpenLosses={() => openReport("losses")}
          />
        )}
      </div>

      <TopSellersTable rows={data.topSellers[period]} />

      <ReportLibrary
        openReportRef={openReportRef}
        data={data}
        period={period}
        selectedId={reportId}
        onSelect={openReport}
      />
    </div>
  );
}
