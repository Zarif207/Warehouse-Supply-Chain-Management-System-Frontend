"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/formatDate";
import { reportStatusLabels, reportStatusVariants } from "../report-status";
import type { TProblemReport } from "../problem-reports.types";
import { useReportCommand } from "../services/problem-reports.service.hooks";

type TReportConversationProps = {
  report: TProblemReport;
};

export function ReportConversation(props: TReportConversationProps) {
  const { report } = props;
  const { status, reply } = useReportCommand(report.id);
  const [text, setText] = useState("");
  const solved = report.status === "CLOSED";
  const busy = status.isPending || reply.isPending;

  const changeStatus = (command: "start" | "solve") => {
    status.mutate(command, {
      onSuccess: () =>
        toast.success(command === "start" ? "Report is in progress" : "Report marked as solved"),
      onError: (error) => toast.error(error.message),
    });
  };

  const submitReply = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = text.trim();
    if (!body) return;
    reply.mutate(body, {
      onSuccess: () => {
        setText("");
        toast.success("Reply sent", { description: "The user also gets it by email." });
      },
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <section
        aria-labelledby="thread-heading"
        className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
      >
        <h2 id="thread-heading" className="text-title-md">
          Conversation
        </h2>
        {report.replies.length === 0 ? (
          <p className="text-body-sm text-muted">No messages yet.</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {report.replies.map((message) => (
              <li
                key={message.id}
                className="flex flex-col gap-1 rounded-sm border border-hairline p-4"
              >
                <span className="text-body-sm text-muted">
                  {message.author.name}
                  {message.author.id === report.reportedBy.id ? " (reporter)" : ""} ·{" "}
                  {formatDate(message.createdAt)}
                </span>
                <p className="text-body-md whitespace-pre-wrap">{message.body}</p>
              </li>
            ))}
          </ul>
        )}

        <form className="flex flex-col gap-3" onSubmit={submitReply}>
          <Label htmlFor="report-reply">Your answer</Label>
          <Textarea
            id="report-reply"
            rows={4}
            value={text}
            placeholder="Write what the user should do next"
            onChange={(event) => setText(event.target.value)}
          />
          <Button type="submit" className="w-fit" disabled={busy || text.trim() === ""}>
            {reply.isPending ? "Sending…" : "Send answer"}
          </Button>
        </form>
      </section>

      <section
        aria-labelledby="status-heading"
        className="flex h-fit flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
      >
        <h2 id="status-heading" className="text-title-md">
          Status
        </h2>
        <Badge variant={reportStatusVariants[report.status]} className="w-fit">
          {reportStatusLabels[report.status]}
        </Badge>
        <p className="text-body-sm text-muted">
          Sent {formatDate(report.createdAt)}
          {report.closedAt && ` · solved ${formatDate(report.closedAt)}`}. If the user replies to a
          solved report, it opens again.
        </p>
        <div className="flex flex-wrap gap-2">
          {report.status === "OPEN" && (
            <Button variant="secondary" disabled={busy} onClick={() => changeStatus("start")}>
              Start working
            </Button>
          )}
          {!solved && (
            <Button disabled={busy} onClick={() => changeStatus("solve")}>
              Mark as solved
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
