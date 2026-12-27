import { Link } from "@/components/navigation/Link";
import { ErrorState } from "@/components/ErrorState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import type { TProblemReport } from "../../problem-reports/problem-reports.types";

type TWaitingReportCardProps = {
  // Undefined when nothing is waiting, or when the reports could not be read.
  report?: TProblemReport;
  error: Error | null;
  onRetry: () => void;
};

export function WaitingReportCard(props: TWaitingReportCardProps) {
  const { report, error, onRetry } = props;

  return (
    <section className="min-w-0 rounded-md bg-canvas p-5 shadow-card">
      <h2 className="mb-3.5 text-lg leading-6.5 font-semibold">Waiting for you</h2>
      {error ? <ErrorState error={error} onRetry={onRetry} /> : <Waiting report={report} />}
    </section>
  );
}

function Waiting(props: { report?: TProblemReport }) {
  const { report } = props;
  if (!report) return <p className="text-body-sm text-muted">Nothing is waiting for you.</p>;

  return (
    <>
      <p className="text-body-sm font-semibold break-words">{report.subject}</p>
      <p className="text-caption-sm leading-4.5 text-muted">
        {report.reportedBy.name}, {report.company.name}
      </p>
      {report.message ? (
        <p className="mt-2.5 line-clamp-4 text-body-sm break-words">{report.message}</p>
      ) : null}
      <div className="mt-4 flex justify-end">
        <BaseButton asChild className="h-9.5 px-5 text-body-sm font-semibold">
          <Link href={`/platform/problem-reports/${report.id}`}>Answer</Link>
        </BaseButton>
      </div>
    </>
  );
}
