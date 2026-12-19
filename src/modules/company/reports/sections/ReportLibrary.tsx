import { FileText } from "lucide-react";
import type { RefObject } from "react";
import { EmptyState } from "@/components/EmptyState";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { buildReport, reportLibrary, type TReportId } from "../report-tables";
import type { TReportPeriod, TReportsData } from "../reports.types";

type TReportLibraryProps = {
  // The open report, so a button elsewhere on the page can move focus to it.
  openReportRef: RefObject<HTMLElement | null>;
  data: TReportsData;
  period: TReportPeriod;
  selectedId: TReportId;
  onSelect: (id: TReportId) => void;
};

export function ReportLibrary(props: TReportLibraryProps) {
  const { openReportRef, data, period, selectedId, onSelect } = props;
  const selected = reportLibrary.find((report) => report.id === selectedId) ?? reportLibrary[0];
  const { note, columns, rows, total, empty } = buildReport(selectedId, data, period);

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-title-md print:hidden">Report library</h2>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 print:hidden">
        {reportLibrary.map((report) => (
          <li key={report.id}>
            <button
              type="button"
              aria-pressed={report.id === selectedId}
              onClick={() => onSelect(report.id)}
              className={cn(
                "flex h-full w-full flex-col gap-1 rounded-md border bg-canvas p-4 text-left hover:shadow-float",
                report.id === selectedId ? "border-ink ring-1 ring-ink" : "border-hairline",
              )}
            >
              <span className="text-title-sm">{report.title}</span>
              <span className="text-body-sm text-muted">{report.description}</span>
            </button>
          </li>
        ))}
      </ul>

      <section
        ref={openReportRef}
        tabIndex={-1}
        aria-labelledby="report-heading"
        className="scroll-mt-20 rounded-md"
      >
        <Card>
          <div className="flex flex-col gap-1 px-4 pt-6 pb-3">
            <h3 id="report-heading" className="text-title-md">
              {selected.title}
            </h3>
            <p className="text-body-sm text-muted">{note}</p>
          </div>
          {rows.length === 0 ? (
            <EmptyState icon={FileText} title={empty} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((column) => (
                    <TableHead
                      key={column.label}
                      className={cn("whitespace-nowrap", column.isNumber && "text-right")}
                    >
                      {column.label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...rows, { id: "total", cells: total }].map((row) => (
                  <TableRow key={row.id}>
                    {row.cells.map((cell, index) => (
                      <TableCell
                        key={columns[index].label}
                        className={cn(
                          "whitespace-nowrap",
                          columns[index].isNumber && "text-right tabular-nums",
                          row.id === "total" && "font-semibold",
                        )}
                      >
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </section>
    </div>
  );
}
