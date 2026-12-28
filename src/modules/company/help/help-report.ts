import type { TApiProblemReport, TProblemReport, TReportStatus } from "./help.types";

export const reportStatusLabels: Record<TReportStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In progress",
  ANSWERED: "Answered",
  CLOSED: "Solved",
};

export function checkSubject(text: string) {
  return text.trim().length >= 3 ? "" : "Write a short title of at least 3 characters.";
}

export function checkDescription(text: string) {
  return text.trim().length >= 10 ? "" : "Describe the problem in at least 10 characters.";
}

// The Help button sends the page in the URL, so anyone can change it. Only a plain workspace path
// is kept; everything else becomes the help page itself.
export function toReportPage(raw: string | null) {
  return raw && raw.length <= 100 && /^(\/[a-z0-9-]+)+$/.test(raw) ? raw : "/help";
}

// "19 Dec, 10:42" in Bangladesh time.
export function formatReportTime(moment: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  }).format(new Date(moment));
}

export function toProblemReport(report: TApiProblemReport): TProblemReport {
  return {
    id: report.id,
    reference: `PR-${report.id.slice(0, 6).toUpperCase()}`,
    subject: report.subject,
    status: report.status,
    reporterId: report.reportedBy.id,
    reporterName: report.reportedBy.name,
    companyName: report.company.name,
    page: report.pagePath,
    messages: [
      {
        id: `${report.id}-first`,
        authorName: report.reportedBy.name,
        at: formatReportTime(report.createdAt),
        text: report.message,
      },
      ...report.replies.map((reply) => ({
        id: reply.id,
        authorName: reply.author.name,
        at: formatReportTime(reply.createdAt),
        text: reply.body,
      })),
    ],
  };
}
