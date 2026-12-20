import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { TProblemReport } from "./help.types";

// DEMO DATA: no backend contract exists for problem reports yet. Replace with a module service and
// hook (see .ai/rules/api.md). Never use it in production.
const support = "StockFlow support";

// Everyone sees their own reports and the owner sees all reports of the company.
export function getDemoReports(
  role: TWorkspaceRole,
  userName: string,
  companyName: string,
): TProblemReport[] {
  const reports: TProblemReport[] = [
    {
      id: "pr-203",
      number: "PR-203",
      status: "open",
      reporterName: "Nasir Uddin",
      companyName,
      page: "/receiving",
      screenshotName: "receiving-empty.png",
      messages: [
        {
          id: "pr-203-1",
          authorName: "Nasir Uddin",
          at: "19 Dec, 09:10",
          text: "The order list stays empty on my phone when I open Receiving with mobile data.",
        },
      ],
    },
    {
      id: "pr-198",
      number: "PR-198",
      status: "in_progress",
      reporterName: userName,
      companyName,
      page: "/reports",
      screenshotName: "",
      messages: [
        {
          id: "pr-198-1",
          authorName: userName,
          at: "18 Dec, 15:20",
          text: "The stock value report does not print the last column on A4 paper.",
        },
        {
          id: "pr-198-2",
          authorName: support,
          at: "18 Dec, 17:05",
          text: "Thank you. We can see the same problem and are working on it. Until then, print the page in landscape.",
        },
      ],
    },
    {
      id: "pr-176",
      number: "PR-176",
      status: "solved",
      reporterName: userName,
      companyName,
      page: "/transfers",
      screenshotName: "",
      messages: [
        {
          id: "pr-176-1",
          authorName: userName,
          at: "9 Dec, 11:30",
          text: "I cannot find the goods I want to move in the list of a new transfer.",
        },
        {
          id: "pr-176-2",
          authorName: support,
          at: "9 Dec, 14:00",
          text: "The goods were in quarantine, and only available goods can be moved. Decide what happens to them first.",
        },
      ],
    },
  ];

  if (role === "owner") return reports;
  return reports.filter((report) => report.reporterName === userName);
}
