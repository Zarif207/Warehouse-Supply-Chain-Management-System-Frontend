"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { platformKeys } from "../../platform-keys";
import type { TReportFilters } from "../problem-reports.types";
import {
  getReport,
  getReports,
  runReportCommand,
  sendReply,
  type TReportCommand,
} from "./problem-reports.service";

export function useReports(filters: TReportFilters) {
  return useInfiniteQuery({
    queryKey: platformKeys.list("problem-reports", filters),
    queryFn: ({ pageParam, signal }) => getReports(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useReport(id: string) {
  return useQuery({
    queryKey: platformKeys.detail("problem-reports", id),
    queryFn: ({ signal }) => getReport(id, signal),
  });
}

// A reply or a status change moves the report between filters and changes the open count on the
// dashboard, so the whole platform cache reloads.
export function useReportCommand(id: string) {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: platformKeys.root });
  return {
    status: useMutation({
      mutationFn: (command: TReportCommand) => runReportCommand(id, command),
      onSettled: refresh,
    }),
    reply: useMutation({
      mutationFn: (body: string) => sendReply(id, body),
      onSettled: refresh,
    }),
  };
}
