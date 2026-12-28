"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Avatar } from "@/components/Avatar";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";
import { formatMoment } from "@/lib/formatDate";
import { reportStatusLabels, reportStatusPills } from "../report-status";
import type { TProblemReport } from "../problem-reports.types";
import { useReportCommand } from "../services/problem-reports.service.hooks";

type TReportConversationProps = { report: TProblemReport };

export function ReportConversation(props: TReportConversationProps) {
  const { report } = props;
  // The report's own words come first, then the answers.
  const messages = [
    ...(report.message
      ? [
          {
            id: report.id,
            author: report.reportedBy,
            body: report.message,
            createdAt: report.createdAt,
          },
        ]
      : []),
    ...report.replies,
  ];

  return (
    <Panel className="flex flex-col p-5 shadow-card lg:col-span-5 border-0">
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">The talk so far</h2>
        <Badge className={cn("py-0.5 text-micro font-semibold", reportStatusPills[report.status])}>
          {reportStatusLabels[report.status]}
        </Badge>
      </div>
      <SmoothResizeWrapper>
        <NoResultFoundWrapper
          data={messages}
          fallback={<p className="text-caption-sm text-muted">No messages yet.</p>}
        >
          <ul className="flex flex-col gap-3">
            {messages.map((message) => (
              <li key={message.id} className="flex items-start gap-3">
                <Avatar
                  name={message.author.name}
                  className="bg-primary-soft text-micro font-semibold text-primary-text"
                />
                <div className="max-w-105 min-w-0 rounded-md rounded-tl-xs bg-surface-soft px-4 py-3">
                  <p className="text-caption-sm text-muted">
                    {message.author.name}, {formatMoment(message.createdAt)}
                  </p>
                  <p className="text-body-sm break-words whitespace-pre-wrap">{message.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </NoResultFoundWrapper>
      </SmoothResizeWrapper>
      <ReportAnswer report={report} />
    </Panel>
  );
}

function ReportAnswer(props: TReportConversationProps) {
  const { report } = props;
  const { status, reply } = useReportCommand(report.id);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [solving, setSolving] = useState(false);
  const busy = status.isPending || reply.isPending;

  function submitReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = text.trim();
    if (!body) return;
    setError("");
    reply.mutate(body, {
      onSuccess: () => {
        setText("");
        toast.success("Reply sent");
      },
      onError: (failure) => setError(failure.message),
    });
  }

  function startWorking() {
    setError("");
    status.mutate("start", {
      onSuccess: () => toast.success("Report is in progress"),
      onError: (failure) => setError(failure.message),
    });
  }

  return (
    <>
      <form className="mt-auto pt-4" onSubmit={submitReply}>
        <Label htmlFor={`report-reply-${report.id}`} className="sr-only">
          Your answer
        </Label>
        <Textarea
          id={`report-reply-${report.id}`}
          value={text}
          placeholder="e.g. Press Print again after choosing your printer"
          className="min-h-23 rounded-md px-4 py-3.5 text-body-sm placeholder:text-muted-soft"
          onChange={(event) => setText(event.target.value)}
        />
        <SmoothResizeWrapper>
          <ShowIf condition={Boolean(error)}>
            <p role="alert" className="pt-2 text-body-sm text-error-strong">
              {error}
            </p>
          </ShowIf>
        </SmoothResizeWrapper>
        <div className="mt-3.5 flex flex-wrap justify-end gap-3">
          <ShowIf condition={report.status === "OPEN"}>
            <BaseButton
              size="sm"
              variant="secondary"
              className="border-hairline"
              disabled={busy}
              isLoading={status.isPending}
              onClick={startWorking}
            >
              Start working
            </BaseButton>
          </ShowIf>
          <ShowIf condition={report.status !== "CLOSED"}>
            <BaseButton
              size="sm"
              variant="secondary"
              className="border-hairline"
              disabled={busy}
              onClick={() => setSolving(true)}
            >
              Mark as solved
            </BaseButton>
          </ShowIf>
          <BaseButton
            size="sm"
            type="submit"
            className="font-semibold"
            disabled={busy || !text.trim()}
            isLoading={reply.isPending}
          >
            Send answer
          </BaseButton>
        </div>
      </form>
      <MultipageModal open={solving} onOpenChange={setSolving} initialPageId="confirm">
        <MultipageModal.Page id="confirm" title="Mark this problem as solved?">
          <SolveQuestion report={report} />
        </MultipageModal.Page>
        {successErrorModalPages()}
      </MultipageModal>
    </>
  );
}

function SolveQuestion(props: TReportConversationProps) {
  const { report } = props;
  const { close, goTo } = useMultipageModalSelector();
  const { status } = useReportCommand(report.id);
  return (
    <>
      <MultipageModal.Body>
        <p>{report.subject}</p>
        <p className="text-muted">If the user replies to a solved report, it opens again.</p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" disabled={status.isPending} onClick={close}>
          Keep open
        </BaseButton>
        <BaseButton
          isLoading={status.isPending}
          onClick={() =>
            status.mutate("solve", {
              onSuccess: () => goTo(MODAL_KEYS.success, { title: "Problem marked as solved" }),
              onError: (error) => goTo(MODAL_KEYS.error, { message: error.message }),
            })
          }
        >
          Mark as solved
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
