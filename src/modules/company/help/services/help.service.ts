import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import { toProblemReport } from "../help-report";
import { problemReportSchema, type TProblemReport, type TReportFormValues } from "../help.types";

// The owner reads every report of the company, everyone else their own. A list answers at most
// 100 rows.
export async function getReports(signal?: AbortSignal): Promise<TProblemReport[]> {
  const { data } = await apiClient("/problem-reports", {
    query: { limit: 50, sortBy: "updatedAt", sortOrder: "desc" },
    signal,
    schema: z.array(problemReportSchema),
  });
  return data.map(toProblemReport);
}

// The same key for the same form makes a double press send one report only.
export async function createReport(
  values: TReportFormValues & { pagePath: string },
  idempotencyKey: string,
): Promise<TProblemReport> {
  const { subject, description, pagePath } = values;
  const { data } = await apiClient("/problem-reports", {
    method: "POST",
    body: { subject, message: description, pagePath },
    idempotencyKey,
    schema: problemReportSchema,
  });
  return toProblemReport(data);
}

export async function sendReply(reportId: string, body: string): Promise<TProblemReport> {
  const { data } = await apiClient(`/problem-reports/${reportId}/replies`, {
    method: "POST",
    body: { body },
    schema: problemReportSchema,
  });
  return toProblemReport(data);
}
