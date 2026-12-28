import { ChevronDown, LifeBuoy } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Badge } from "@/components/ui/badge";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { reportStatusLabels } from "../help-report";
import type { TProblemReport, TReplyHandlers, TReportStatus } from "../help.types";

type TReportListProps = {
  reports: TProblemReport[];
  userId: string;
  isReplying: boolean;
  onReply: (report: TProblemReport, text: string, handlers: TReplyHandlers) => void;
};

const statusVariants: Record<TReportStatus, "primary" | "outline" | "neutral"> = {
  OPEN: "primary",
  IN_PROGRESS: "outline",
  ANSWERED: "outline",
  CLOSED: "neutral",
};

export function ReportList(props: TReportListProps) {
  const { reports, userId, isReplying, onReply } = props;

  return (
    <NoResultFoundWrapper
      data={reports}
      icon={LifeBuoy}
      title="No problem reports yet"
      description="Reports you send and our answers appear here."
      className="py-8"
    >
      <div className="divide-y divide-hairline-soft">
        {reports.map((report) => (
          <details key={report.id} className="group py-1">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3">
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-title-sm">{report.subject}</span>
                <span className="text-caption-sm text-muted">
                  {report.reference} · {report.reporterName} · {report.messages[0]?.at}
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
              <ShowIf condition={report.reporterId === userId}>
                <ReplyForm
                  report={report}
                  isReplying={isReplying}
                  onReply={(text, handlers) => onReply(report, text, handlers)}
                />
              </ShowIf>
            </div>
          </details>
        ))}
      </div>
    </NoResultFoundWrapper>
  );
}

type TReplyFormProps = {
  report: TProblemReport;
  isReplying: boolean;
  onReply: (text: string, handlers: TReplyHandlers) => void;
};

function ReplyForm(props: TReplyFormProps) {
  const { report, isReplying, onReply } = props;
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sendError, setSendError] = useState("");
  const id = `reply-${report.id}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSendError("");
    if (!text.trim()) {
      setError("Write a reply first.");
      return;
    }
    setError("");
    // The text stays in the box until the reply is sent, so a failed send can be tried again.
    onReply(text.trim(), {
      onSuccess: () => setText(""),
      onError: (failure) =>
        setSendError(isApiError(failure) ? failure.message : "The reply was not sent. Try again."),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {report.status === "CLOSED" ? "Not solved? A reply opens the report again" : "Reply"}
      </Label>
      <Textarea
        placeholder="Write your reply"
        id={id}
        value={text}
        maxLength={4000}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => setText(event.target.value)}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
      <FormError message={sendError} />
      <BaseButton
        type="submit"
        variant="secondary"
        size="sm"
        className="w-fit"
        isLoading={isReplying}
      >
        Send reply
      </BaseButton>
    </form>
  );
}
