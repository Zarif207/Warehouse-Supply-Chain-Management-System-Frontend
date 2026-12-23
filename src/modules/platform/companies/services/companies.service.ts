import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import { companySchema, type TCompany, type TCompanyFilters } from "../companies.types";

const PAGE_SIZE = 20;

function matches(company: TCompany, filters: TCompanyFilters) {
  const { q, status, plan } = filters;
  if (status !== "all" && company.status !== status) return false;
  if (plan !== "all" && (company.plan?.code ?? "TRIAL") !== plan) return false;
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return [company.name, company.owner.name, company.owner.email].some((value) =>
    value.toLowerCase().includes(needle),
  );
}

export async function getCompanies(
  filters: TCompanyFilters,
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TCompany[], TOffsetMeta>> {
  if (env.apiMocks) {
    return loadMockRecords<TCompany>("platform.companies", {
      page,
      limit: PAGE_SIZE,
      filter: (company) => matches(company, filters),
    });
  }
  return apiClient<TCompany[], TOffsetMeta>("/platform/companies", {
    query: {
      page,
      limit: PAGE_SIZE,
      search: filters.q || undefined,
      status: filters.status === "all" ? undefined : filters.status,
      plan: filters.plan === "all" ? undefined : filters.plan,
    },
    signal,
    schema: z.array(companySchema),
  });
}

export type TCompanyCommand = "suspend" | "reactivate";

export async function runCompanyCommand(id: string, command: TCompanyCommand): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(`platform.companies.${command}`);
    return;
  }
  await apiClient(`/platform/companies/${id}/${command}`, { method: "POST" });
}
