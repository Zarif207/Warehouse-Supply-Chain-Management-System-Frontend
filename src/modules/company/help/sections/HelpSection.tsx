"use client";

import { ChevronDown, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatReportTime, toReportPage } from "../help-report";
import type { THelpAnswer, TProblemReport, TReportFormValues } from "../help.types";
import { ReportList } from "./ReportList";
import { ReportProblemDialog } from "./ReportProblemDialog";

type THelpSectionProps = {
  answers: THelpAnswer[];
  initialReports: TProblemReport[];
  userName: string;
  companyName: string;
  isOwner: boolean;
};

// Short answers come first, then the report form: PRD "Help and support".
export function HelpSection(props: THelpSectionProps) {
  const { answers, initialReports, userName, companyName, isOwner } = props;
  const page = toReportPage(useSearchParams().get("from"));
  const [search, setSearch] = useState("");
  const [isReporting, setIsReporting] = useState(false);
  const [reports, setReports] = useState(initialReports);

  const term = search.trim().toLowerCase();
  const found = answers.filter((item) =>
    `${item.question} ${item.answer}`.toLowerCase().includes(term),
  );

  const addReport = (values: TReportFormValues) => {
    const number = getNextNumber(reports);
    const report: TProblemReport = {
      id: crypto.randomUUID(),
      number,
      status: "open",
      reporterName: userName,
      companyName,
      page,
      screenshotName: values.screenshotName,
      messages: [toMessage(userName, values.description)],
    };
    setReports((current) => [report, ...current]);
    setIsReporting(false);
    toast.success(`${number} sent. The answer comes here and by email.`);
  };

  const addReply = (report: TProblemReport, text: string) => {
    const isReopened = report.status === "solved";
    setReports((current) =>
      current.map((item) =>
        item.id === report.id
          ? {
              ...item,
              // A reply to a solved report opens it again.
              status: isReopened ? "open" : item.status,
              messages: [...item.messages, toMessage(userName, text)],
            }
          : item,
      ),
    );
    toast.success(isReopened ? `${report.number} is open again.` : "Reply sent.");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Help"
        description="Find a short answer first. If it does not help, tell us about the problem."
        actions={<Button onClick={() => setIsReporting(true)}>Report a problem</Button>}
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
          <ReportList reports={reports} userName={userName} onReply={addReply} />
        </CardContent>
      </Card>

      <ReportProblemDialog
        open={isReporting}
        page={page}
        companyName={companyName}
        userName={userName}
        onSave={addReport}
        onClose={() => setIsReporting(false)}
      />
    </div>
  );
}

function toMessage(authorName: string, text: string) {
  return { id: crypto.randomUUID(), authorName, at: formatReportTime(new Date()), text };
}

// The backend gives the real number. Until then the demo counts on from the highest one.
function getNextNumber(reports: TProblemReport[]) {
  const numbers = reports.map((report) => Number(report.number.replace("PR-", "")));
  return `PR-${Math.max(200, ...numbers) + 1}`;
}
