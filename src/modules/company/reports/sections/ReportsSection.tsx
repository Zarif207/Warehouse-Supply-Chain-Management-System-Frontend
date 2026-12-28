"use client";

import { Download, Printer } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { env } from "@/configs/env_config";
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
import { ReportsHighlights } from "./ReportsHighlights";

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
        description={
          env.apiMocks
            ? "Sample data · stock value, shop dues and losses."
            : "Stock value, shop dues and losses, as they stood on the day shown in each report."
        }
        actions={
          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <BaseButton variant="secondary" onClick={downloadCsv}>
              <Download aria-hidden="true" />
              Download CSV
            </BaseButton>
            <BaseButton onClick={() => window.print()}>
              <Printer aria-hidden="true" />
              Print or save as PDF
            </BaseButton>
          </div>
        }
      />

      <ReportsHighlights />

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

      <ShowIf condition={canCompare}>
        <WarehouseComparison warehouses={warehouses} onOpenLosses={() => openReport("losses")} />
      </ShowIf>

      <LossChart data={data} />

      <ReportLibrary
        openReportRef={openReportRef}
        data={data}
        selectedId={reportId}
        onSelect={openReport}
      />
    </div>
  );
}

function LossChart(props: { data: TReports }) {
  const { data } = props;
  const reasons = [
    { key: "DISPOSED", label: "Disposed" },
    { key: "COUNT_DIFFERENCE", label: "Count correction" },
  ].map(({ key, label }) => {
    const items = data.losses.filter((loss) => loss.kind === key);
    return {
      key,
      label,
      pieces: items.reduce((sum, item) => sum + item.quantity, 0),
      value: sumMoney(items.map((item) => item.value)),
    };
  });
  const peak = Math.max(1, ...reasons.map((reason) => Math.abs(reason.pieces)));
  return (
    <section className="rounded-md bg-canvas p-6 shadow-card">
      <h2 className="text-board">Lost goods</h2>
      <p className="mb-4 text-caption-sm text-muted">
        Disposals and count corrections in the current report.
      </p>
      <ul className="flex flex-col gap-5">
        {reasons.map((reason) => (
          <li key={reason.key} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold">{reason.label}</span>
              <span className="text-body-sm tabular-nums">
                {formatCount(reason.pieces)} pieces · {formatMoney(reason.value)}
              </span>
            </div>
            <div className="h-3 rounded-full bg-surface-soft" aria-hidden="true">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(Math.abs(reason.pieces) / peak) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
