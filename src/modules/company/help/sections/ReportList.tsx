import { ChevronDown, LifeBuoy } from "lucide-react";
import { type FormEvent, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { reportStatusLabels } from "../help-report";
import type { TProblemReport, TReportStatus } from "../help.types";

type TReportListProps = {
  reports: TProblemReport[];
  userName: string;
  onReply: (report: TProblemReport, text: string) => void;
};

const statusVariants: Record<TReportStatus, "primary" | "outline" | "neutral"> = {
  open: "primary",
  in_progress: "outline",
  solved: "neutral",
};

export function ReportList(props: TReportListProps) {
  const { reports, userName, onReply } = props;

  if (reports.length === 0) {
    return (
      <EmptyState
        icon={LifeBuoy}
        title="No problem reports yet"
        description="Reports you send and our answers appear here."
        className="py-8"
      />
    );
  }

  return (
    <div className="divide-y divide-hairline-soft">
      {reports.map((report) => (
        <details key={report.id} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3">
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-title-sm">{report.messages[0].text}</span>
              <span className="text-caption-sm text-muted">
                {report.number} · {report.reporterName} · {report.messages[0].at}
              </span>
            </span>
            <Badge variant={statusVariants[report.status]}>
              {reportStatusLabels[report.status]}
            </Badge>
            <ChevronDown
              className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="flex max-w-3xl flex-col gap-4 pt-2 pb-4">
            <p className="text-caption-sm text-muted">
              Company: {report.companyName} · Page: {report.page}
              {report.screenshotName && ` · Screenshot: ${report.screenshotName}`}
            </p>
            <ul className="flex flex-col gap-3">
              {report.messages.map((message) => (
                <li key={message.id} className="rounded-md bg-surface-soft p-4">
                  <p className="text-caption-sm text-muted">
                    {message.authorName} · {message.at}
                  </p>
                  <p className="text-body-sm break-words whitespace-pre-wrap">{message.text}</p>
                </li>
              ))}
            </ul>
            {/* The owner reads every report, but only the person who sent it replies. */}
            {report.reporterName === userName && (
              <ReplyForm report={report} onReply={(text) => onReply(report, text)} />
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

type TReplyFormProps = { report: TProblemReport; onReply: (text: string) => void };

function ReplyForm(props: TReplyFormProps) {
  const { report, onReply } = props;
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const id = `reply-${report.id}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("Write a reply first.");
      return;
    }
    onReply(text.trim());
    setText("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {report.status === "solved" ? "Not solved? A reply opens the report again" : "Reply"}
      </Label>
      <Textarea
        id={id}
        value={text}
        maxLength={2000}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => setText(event.target.value)}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
      <Button type="submit" variant="secondary" size="sm" className="w-fit">
        Send reply
      </Button>
    </form>
  );
}
