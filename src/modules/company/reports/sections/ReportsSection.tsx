"use client";

import { Download, Printer } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { setUrlParam } from "@/lib/urlFilters";
import { toCsv } from "@/modules/company/inventory/inventory-calc";
import {
  buildReport,
  defaultReportId,
  sumMoney,
  toReportId,
  type TReportId,
} from "../report-tables";
import type { TReports } from "../reports.types";
import { ReportLibrary } from "./ReportLibrary";
import { WarehouseComparison } from "./WarehouseComparison";

type TReportsSectionProps = {
  data: TReports;
  base: string;
};

export function ReportsSection(props: TReportsSectionProps) {
  const { data, base } = props;
  const searchParams = useSearchParams();
  const openReportRef = useRef<HTMLElement>(null);
  const reportId = toReportId(searchParams.get("report"));

  const canCompare = data.stockValueByWarehouse.length > 1;
  const warehouses = data.stockValueByWarehouse.map((row) => ({
    id: row.warehouse.id,
    name: row.warehouse.name,
    stockValue: row.value,
    losses: sumMoney(
      data.losses
        .filter((loss) => loss.warehouse.id === row.warehouse.id)
        .map((loss) => loss.value),
    ),
  }));

  const openReport = (id: TReportId) => {
    setUrlParam("report", id, defaultReportId);
    openReportRef.current?.focus({ preventScroll: true });
    openReportRef.current?.scrollIntoView({ block: "start" });
  };

  // The CSV is the open table as it shows on screen, so it matches what was printed.
  const downloadCsv = () => {
    const { columns, rows, total } = buildReport(reportId, data);
    const url = URL.createObjectURL(
      new Blob(
        [toCsv([columns.map((column) => column.label), ...rows.map((row) => row.cells), total])],
        {
          type: "text/csv;charset=utf-8",
        },
      ),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${reportId}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reports"
        description="Stock value, shop dues and losses, as they stood on the day shown in each report."
        actions={
          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <Button variant="secondary" onClick={downloadCsv}>
              <Download aria-hidden="true" />
              Download CSV
            </Button>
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
            value={formatMoney(sumMoney(data.stockValueByWarehouse.map((row) => row.value)))}
            hint="At buying price, without quarantine"
          />
        </li>
        <li>
          <StatCard
            label="Total shop dues"
            value={formatMoney(sumMoney(data.shopDues.map((row) => row.due)))}
            hint={`From ${formatCount(data.shopDues.length)} shops`}
            href={`${base}/customers`}
          />
        </li>
        <li>
          <StatCard
            label="Losses"
            value={formatMoney(sumMoney(data.losses.map((row) => row.value)))}
            hint={`${formatCount(data.losses.length)} disposals and count corrections`}
            isProblem={data.losses.length > 0}
          />
        </li>
        <li>
          <StatCard
            label="Transfer differences"
            value={formatMoney(sumMoney(data.transferDifferences.map((row) => row.value)))}
            hint={`${formatCount(data.transferDifferences.length)} transfers with a difference`}
            href={`${base}/transfers`}
          />
        </li>
      </ul>

      {canCompare && (
        <WarehouseComparison warehouses={warehouses} onOpenLosses={() => openReport("losses")} />
      )}

      <ReportLibrary
        openReportRef={openReportRef}
        data={data}
        selectedId={reportId}
        onSelect={openReport}
      />
    </div>
  );
}
