import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  problemReportSchema,
  type TProblemReport,
  type TReportFilters,
} from "../problem-reports.types";

const PAGE_SIZE = 20;

export async function getReports(
  filters: TReportFilters,
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TProblemReport[], TOffsetMeta>> {
  if (env.apiMocks) {
    return loadMockRecords<TProblemReport>("platform.problem-reports", {
      page,
      limit: PAGE_SIZE,
      filter: (report) => filters.status === "all" || report.status === filters.status,
    });
  }
  return apiClient<TProblemReport[], TOffsetMeta>("/platform/problem-reports", {
    query: {
      page,
      limit: PAGE_SIZE,
      status: filters.status === "all" ? undefined : filters.status,
    },
    signal,
    schema: z.array(problemReportSchema),
  });
}

export async function getReport(id: string, signal?: AbortSignal): Promise<TProblemReport> {
  if (env.apiMocks) {
    const rows = (await loadMockRecords<TProblemReport>("platform.problem-reports")).data;
    const report = rows.find((row) => row.id === id);
    if (!report) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Report not found." });
    }
    return report;
  }
  return (
    await apiClient<TProblemReport>(`/platform/problem-reports/${id}`, {
      signal,
      schema: problemReportSchema,
    })
  ).data;
}

export type TReportCommand = "start" | "solve";

export async function runReportCommand(id: string, command: TReportCommand): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(`problem-reports.${command}`);
    return;
  }
  await apiClient(`/problem-reports/${id}/${command}`, { method: "POST" });
}

export async function sendReply(id: string, body: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("problem-reports.replies.create");
    return;
  }
  await apiClient(`/problem-reports/${id}/replies`, { method: "POST", body: { body } });
}
