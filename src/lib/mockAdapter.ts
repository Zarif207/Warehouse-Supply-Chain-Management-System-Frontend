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

type TMockRecordsOptions<TRow> = TMockOptions & { filter?: (row: TRow) => boolean };

// Development only. Reads the full row set from `mock-data/records/<name>.json` so a list can try
// search, filters and paging the way the real server does: filter first, then cut the page.
export async function loadMockRecords<TRow>(
  name: string,
  options: TMockRecordsOptions<TRow> = {},
): Promise<TApiResult<TRow[], TOffsetMeta>> {
  if (!env.apiMocks || process.env.NODE_ENV === "production") {
    throw new Error(`Mock records "${name}" were requested while mocks are off.`);
  }
  const all = (await import(`../../mock-data/records/${name}.json`)).default as TRow[];
  const rows = options.filter ? all.filter(options.filter) : all;
  const page = options.page ?? 1;
  const limit = options.limit ?? 20;
  return {
    data: rows.slice((page - 1) * limit, page * limit),
    meta: {
      page,
      limit,
      total: rows.length,
      totalPages: Math.max(1, Math.ceil(rows.length / limit)),
    },
    requestId: "mock",
  };
}

// Development only. Returns the response of `mock-data/commands/<name>.json`, so a form can show
// the same success path as the real endpoint. Nothing is stored: a refetch shows the old rows.
export async function loadMockCommand<TData>(name: string): Promise<TApiResult<TData>> {
  if (!env.apiMocks || process.env.NODE_ENV === "production") {
    throw new Error(`Mock command "${name}" was requested while mocks are off.`);
  }
  const file = (await import(`../../mock-data/commands/${name}.json`)).default as {
    response: TMockFile;
  };
  return {
    data: file.response.data as TData,
    meta: null,
    requestId: file.response.requestId ?? "mock",
  };
}
