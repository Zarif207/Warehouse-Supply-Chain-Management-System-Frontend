"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TReportFormValues } from "../help.types";
import { createReport, getReports, sendReply } from "./help.service";

function useHelpKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useReports() {
  const keys = useHelpKeys();
  return useQuery({
    queryKey: keys.list("problem-reports"),
    queryFn: ({ signal }) => getReports(signal),
  });
}

function useRefreshReports() {
  const queryClient = useQueryClient();
  const keys = useHelpKeys();
  return () => queryClient.invalidateQueries({ queryKey: [...keys.root, "problem-reports"] });
}

export function useCreateReport() {
  const refresh = useRefreshReports();
  return useMutation({
    mutationFn: (input: { values: TReportFormValues & { pagePath: string }; key: string }) =>
      createReport(input.values, input.key),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}

export function useReplyToReport() {
  const refresh = useRefreshReports();
  return useMutation({
    mutationFn: (input: { reportId: string; body: string }) =>
      sendReply(input.reportId, input.body),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}
