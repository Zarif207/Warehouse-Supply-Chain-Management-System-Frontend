"use client";

import { ChevronDown, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { toReportPage } from "../help-report";
import type { THelpAnswer, TProblemReport, TReplyHandlers, TReportFormValues } from "../help.types";
import { useCreateReport, useReplyToReport, useReports } from "../services/help.service.hooks";
import { ReportList } from "./ReportList";
import { ReportProblemDialog } from "./ReportProblemDialog";

type THelpSectionProps = {
  answers: THelpAnswer[];
  userId: string;
  userName: string;
  companyName: string;
  isOwner: boolean;
  fromPage?: string;
};

// Short answers come first, then the report form: PRD "Help and support".
export function HelpSection(props: THelpSectionProps) {
  const { answers, userId, userName, companyName, isOwner } = props;
  const from = useSearchParams().get("from");
  const page = toReportPage(props.fromPage ?? from);
  const [search, setSearch] = useState("");
  const [isReporting, setIsReporting] = useState(false);
  const reports = useReports();
  const create = useCreateReport();
  const reply = useReplyToReport();

  const term = search.trim().toLowerCase();
  const found = answers.filter((item) =>
    `${item.question} ${item.answer}`.toLowerCase().includes(term),
  );

  const addReport = (values: TReportFormValues, key: string) => {
    create.mutate(
      { values: { ...values, pagePath: page }, key },
      {
        onSuccess: () => {
          setIsReporting(false);
          toast.success("Your report is sent. Support will answer here.");
        },
      },
    );
  };

  const addReply = (report: TProblemReport, text: string, handlers: TReplyHandlers) => {
    reply.mutate(
      { reportId: report.id, body: text },
      {
        onSuccess: () => {
          toast.success(
            report.status === "CLOSED" ? "The report is open again." : "Your reply is sent.",
          );
          handlers.onSuccess();
        },
        onError: handlers.onError,
      },
    );
  };

  const closeDialog = () => {
    setIsReporting(false);
    create.reset();
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Help"
        description="Find a short answer first. If it does not help, send a report to StockFlow support."
        actions={<BaseButton onClick={() => setIsReporting(true)}>Report a problem</BaseButton>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Common questions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor="help-search">Search the answers</Label>
            <Input
              id="help-search"
              type="search"
              placeholder="For example: delivery code"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          {found.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No answer found"
              description="Use other words, or report the problem and we will answer you."
              className="py-8"
            />
          ) : (
            <div className="divide-y divide-hairline-soft">
              {found.map((item) => (
                <details key={item.id} className="group py-1">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-title-sm">
                    {item.question}
                    <ChevronDown
                      className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-3xl pb-3 text-body-sm text-body">{item.answer}</p>
                </details>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{isOwner ? "Problem reports of the company" : "My problem reports"}</CardTitle>
        </CardHeader>
        <CardContent>
          {reports.error ? (
            <ErrorState error={reports.error} onRetry={() => reports.refetch()} />
          ) : (
            <CustomSuspense isLoading={reports.isPending} fallback={<ReportsSkeleton />}>
              <ReportList
                reports={reports.data ?? []}
                userId={userId}
                isReplying={reply.isPending}
                onReply={addReply}
              />
            </CustomSuspense>
          )}
        </CardContent>
      </Card>

      <ReportProblemDialog
        open={isReporting}
        page={page}
        companyName={companyName}
        userName={userName}
        isSending={create.isPending}
        error={create.error}
        onSave={addReport}
        onClose={closeDialog}
      />
    </div>
  );
}

function ReportsSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading problem reports">
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={index} className="h-14 w-full" />
      ))}
    </div>
  );
}
