import { z } from "zod";

// Decimal string in BDT, for example "1260.00". Never convert it to a JavaScript float.
export const moneySchema = z.string().regex(/^-?\d+(\.\d+)?$/, "Expected a decimal string");
export type TMoney = z.infer<typeof moneySchema>;

// A linked record: `supplier: { id, name }`, not a bare `supplierId`.
export const refSchema = z.object({ id: z.string(), name: z.string() });
export type TRef = z.infer<typeof refSchema>;

// `YYYY-MM-DD` for a calendar day, ISO UTC for a moment. The UI shows Asia/Dhaka time.
export type TIsoDate = string;
export type TIsoDateTime = string;

// Codes seen in `mock-data/api/errors/` plus the success code. A code outside this list is still
// handled by its status, so the client keeps the raw string as well.
export const API_ERROR_CODES = [
  "UNAUTHENTICATED",
  "FORBIDDEN",
  "SUBSCRIPTION_INACTIVE",
  "APPROVAL_LIMIT_EXCEEDED",
  "NOT_FOUND",
  "VALIDATION_FAILED",
  "CONFLICT_RETRY",
  "CODE_LOCKED",
  "WRONG_CODE",
  "CREDIT_LIMIT_REASON_REQUIRED",
  "DUPLICATE_PHONE",
  "INSUFFICIENT_STOCK",
  "INVALID_STATUS_TRANSITION",
  "LOCATION_NOT_EMPTY",
  "OPENING_PHASE_CLOSED",
  "PLAN_LIMIT_REACHED",
  "RATE_LIMITED",
  "INTERNAL_ERROR",
] as const;
export type TApiErrorCode = (typeof API_ERROR_CODES)[number];
