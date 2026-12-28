"use client";

import type { ReactNode } from "react";
import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { getPlanName } from "../../companies/company-labels";
import { useCompanies } from "../../companies/services/companies.service.hooks";
import type { TProblemReport } from "../problem-reports.types";
import { ReportPicture } from "./ReportPicture";

const sentFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

type TReportFactsProps = { report: TProblemReport };

// The right side of the report page: the picture of the page, then what is known about the report.
export function ReportFacts(props: TReportFactsProps) {
  const { report } = props;
  return (
    <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
      <Panel className="overflow-hidden border-0 shadow-card">
        <ReportPicture report={report} size="detail" />
        <p className="px-5 py-3 text-caption-sm text-muted">
          {report.screenshotUrl ? (
            <a
              href={report.screenshotUrl}
              target="_blank"
              rel="noreferrer"
              className="text-primary-text underline"
            >
              Open full screenshot
            </a>
          ) : (
            "A drawing of the page, not their screen."
          )}
        </p>
      </Panel>
      <Panel className="border-0 p-5 shadow-card">
        <h2 className="mb-3.5 text-lg font-semibold">About this report</h2>
        <dl>
          <Fact label="Reported by" value={report.reportedBy.name} />
          <Fact label="Company" value={report.company.name} />
          <Fact label="Page" value={report.pagePath} />
          <Fact label="Sent" value={sentFormat.format(new Date(report.createdAt))} />
          <PlanFact report={report} />
        </dl>
      </Panel>
    </div>
  );
}

function PlanFact(props: TReportFactsProps) {
  const { report } = props;
  // The report has no plan, so it comes from the company list.
  const companies = useCompanies({ q: report.company.name, status: "all", plan: "all" });
  const company = companies.data?.pages
    .flatMap((page) => page.data)
    .find((record) => record.id === report.company.id);
  const plan = company ? getPlanName(company) : "Not available";

  return (
    <Fact
      label="Plan"
      value={companies.isPending ? <Skeleton className="inline-block h-4 w-20" /> : plan}
    />
  );
}

function Fact(props: { label: string; value: ReactNode }) {
  const { label, value } = props;
  return (
    <div className="flex items-center justify-between gap-3 border-t border-hairline-soft py-2.75">
      <dt className="text-caption-sm text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-body-sm font-semibold break-words">{value}</dd>
    </div>
  );
}
