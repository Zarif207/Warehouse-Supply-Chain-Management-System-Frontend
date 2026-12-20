import { failureEnvelopeSchema, type TApiDetails, type TApiIssue } from "@/types/api/envelope";

// What the UI should do with a failed request. 401 and 429 are handled globally by the query
// provider; the others are handled by the screen that made the request.
export type TApiErrorKind =
  | "unauthenticated"
  | "forbidden"
  | "not-found"
  | "conflict"
  | "validation"
  | "rate-limited"
  | "server"
  | "network";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly kind: TApiErrorKind;
  readonly requestId: string | null;
  readonly issues: TApiIssue[];
  readonly details: TApiDetails | null;
  readonly retryAfterMs: number | null;

  constructor(input: {
    status: number;
    code: string;
    message: string;
    requestId?: string | null;
    issues?: TApiIssue[];
    details?: TApiDetails | null;
    retryAfterMs?: number | null;
  }) {
    super(input.message);
    this.name = "ApiError";
    this.status = input.status;
    this.code = input.code;
    this.kind = kindFromStatus(input.status);
    this.requestId = input.requestId ?? null;
    this.issues = input.issues ?? [];
    this.details = input.details ?? null;
    this.retryAfterMs = input.retryAfterMs ?? null;
  }
}

function kindFromStatus(status: number): TApiErrorKind {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  if (status === 404) return "not-found";
  if (status === 409) return "conflict";
  if (status === 422) return "validation";
  if (status === 429) return "rate-limited";
  if (status >= 500) return "server";
  return "server";
}

// `Retry-After` is either a number of seconds or an HTTP date.
function parseRetryAfter(header: string | null | undefined): number | null {
  if (!header) return null;
  const seconds = Number(header);
  if (Number.isFinite(seconds)) return Math.max(0, seconds) * 1000;
  const at = Date.parse(header);
  return Number.isNaN(at) ? null : Math.max(0, at - Date.now());
}

// Turns a failure response into a typed error. A body that is not a failure envelope (a proxy
// error page, a gateway timeout) still becomes an ApiError with the status and a safe message.
export function toApiError(status: number, body: unknown, retryAfterHeader?: string | null) {
  const parsed = failureEnvelopeSchema.safeParse(body);
  const retryAfterMs = parseRetryAfter(retryAfterHeader);
  if (parsed.success) {
    const { code, message, requestId, issues, details } = parsed.data;
    return new ApiError({ status, code, message, requestId, issues, details, retryAfterMs });
  }
  return new ApiError({
    status,
    code: status >= 500 ? "INTERNAL_ERROR" : "UNKNOWN_ERROR",
    message: "Something went wrong. Please try again.",
    retryAfterMs,
  });
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

// Field errors for a form: `body.lines.0.quantity` -> `lines.0.quantity`. Keeps the first message
// per field so the form can show it under the input and keep what the user typed.
export function toFieldErrors(error: unknown): Record<string, string> {
  if (!isApiError(error)) return {};
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = issue.path.replace(/^(body|query|params)\./, "");
    if (!(field in fields)) fields[field] = issue.message;
  }
  return fields;
}
