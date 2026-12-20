import { env } from "@/configs/env_config";
import type { TApiResult, TMeta, TOffsetMeta } from "@/types/api/envelope";

type TMockFile = { data: unknown; meta?: TMeta | null; requestId?: string };

export type TMockOptions = { page?: number; limit?: number };

// Development only. A module service calls this instead of `apiClient` when `env.apiMocks` is on:
//   env.apiMocks ? loadMock<TProduct[]>("products", { page, limit }) : apiClient("/products", ...)
// It never runs as a fallback for a failed real request. In a production build `env.apiMocks` is a
// compile-time `false`, so the import below is removed and no mock file is shipped.
export async function loadMock<TData>(
  name: string,
  options: TMockOptions = {},
): Promise<TApiResult<TData>> {
  if (!env.apiMocks || process.env.NODE_ENV === "production") {
    throw new Error(`Mock data "${name}" was requested while mocks are off.`);
  }
  const file = (await import(`../../mock-data/api/${name}.json`)).default as TMockFile;

  const { page, limit } = options;
  let data = file.data;
  let meta = file.meta ?? null;
  if (Array.isArray(data) && page !== undefined && limit !== undefined) {
    const total = data.length;
    data = data.slice((page - 1) * limit, page * limit);
    const paged: TOffsetMeta = {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
    meta = paged;
  }
  return { data: data as TData, meta, requestId: file.requestId ?? "mock" };
}
