import { ofetch, type FetchOptions } from "ofetch";
import type { ZodType } from "zod";
import { ApiError, toApiError } from "@/lib/apiError";
import { successEnvelopeSchema, type TApiResult, type TMeta } from "@/types/api/envelope";

export const API_BASE_PATH = "/api/v1";
const READ_TIMEOUT_MS = 15_000;
// A write can take long, and giving up early would call a saved record a failure.
const WRITE_TIMEOUT_MS = 45_000;

// No answer does not mean nothing was saved. A caller that passes its own key sends it again, so a
// second press books nothing twice.
function noAnswerMessage(method: string, idempotencyKey: string | true | undefined) {
  if (method === "GET") return "Could not reach the server. Check your connection.";
  if (typeof idempotencyKey === "string") {
    return "No answer from the server. Try again: it will not be saved twice.";
  }
  return "No answer from the server. Check whether it was saved before you try again.";
}

export type TApiRequestOptions<TData> = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  signal?: AbortSignal;
  // Receipts, payments and delivery completion send an `Idempotency-Key`. Pass `true` to generate
  // one, or pass the key to reuse it when the user retries the same submit.
  idempotencyKey?: string | true;
  // Optional Zod schema for `data`; use it where the response is untrusted.
  schema?: ZodType<TData>;
};

type TClientConfig = {
  baseURL: string;
  // Server-only: forwards the request cookies to the backend.
  headers?: Record<string, string>;
};

// One client for the whole app. The browser calls the relative `/api/v1` on the frontend origin and
// Next.js rewrites it to the backend, so the session cookie is first-party. No token is handled by
// hand; the cookie travels with `credentials: "same-origin"`.
export function createApiClient(config: TClientConfig) {
  const http = ofetch.create({
    baseURL: config.baseURL,
    credentials: "same-origin",
    retry: 0,
    headers: { Accept: "application/json", ...config.headers },
    onResponseError({ response }) {
      throw toApiError(response.status, response._data, response.headers.get("retry-after"));
    },
  });

  return async function request<TData, TMetaShape = TMeta>(
    path: string,
    options: TApiRequestOptions<TData> = {},
  ): Promise<TApiResult<TData, TMetaShape>> {
    const { method = "GET", query, body, signal, idempotencyKey, schema } = options;
    const headers: Record<string, string> = {};
    if (idempotencyKey) {
      headers["Idempotency-Key"] = idempotencyKey === true ? crypto.randomUUID() : idempotencyKey;
    }

    let raw: unknown;
    try {
      raw = await http(path, {
        method,
        query,
        body: body as FetchOptions["body"],
        signal,
        headers,
        timeout: method === "GET" ? READ_TIMEOUT_MS : WRITE_TIMEOUT_MS,
      });
    } catch (error) {
      if (error instanceof ApiError) throw error;
      // Timeout, offline or an aborted read: no response from the backend.
      const aborted = error instanceof Error && error.name === "AbortError";
      throw new ApiError({
        status: 0,
        code: aborted ? "REQUEST_ABORTED" : "NETWORK_ERROR",
        message: aborted ? "The request was cancelled." : noAnswerMessage(method, idempotencyKey),
      });
    }

    const envelope = successEnvelopeSchema.safeParse(raw);
    if (!envelope.success) {
      throw new ApiError({
        status: 502,
        code: "INVALID_RESPONSE",
        message: "The server sent an unexpected response.",
      });
    }
    const data = schema ? schema.parse(envelope.data.data) : (envelope.data.data as TData);
    return {
      data,
      meta: (envelope.data.meta ?? null) as TMetaShape | null,
      requestId: envelope.data.requestId,
    };
  };
}

export const apiClient = createApiClient({ baseURL: API_BASE_PATH });
