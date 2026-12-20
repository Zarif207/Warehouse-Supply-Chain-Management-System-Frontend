import { z } from "zod";

// Offset paging: `?page=1&limit=20`.
export const offsetMetaSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
});
export type TOffsetMeta = z.infer<typeof offsetMetaSchema>;

// Cursor paging for the ledger and activity feeds: `?cursor=&limit=20`. There are no page numbers.
export const cursorMetaSchema = z.object({
  limit: z.number(),
  nextCursor: z.string().nullable(),
  hasMore: z.boolean(),
});
export type TCursorMeta = z.infer<typeof cursorMetaSchema>;

export const metaSchema = z.union([offsetMetaSchema, cursorMetaSchema]);
export type TMeta = z.infer<typeof metaSchema>;

const envelopeBase = {
  statusCode: z.number(),
  code: z.string(),
  message: z.string(),
  requestId: z.string(),
};

// Field errors on a 422. `path` looks like `body.lines.0.quantity`.
export const issueSchema = z.object({
  path: z.string(),
  code: z.string(),
  message: z.string(),
});
export type TApiIssue = z.infer<typeof issueSchema>;

// Business-rule facts on a 409 or 403, for example `{ limit: 5, used: 5 }`.
export const detailsSchema = z.record(z.string(), z.unknown());
export type TApiDetails = z.infer<typeof detailsSchema>;

export const successEnvelopeSchema = z.object({
  ...envelopeBase,
  success: z.literal(true),
  data: z.unknown(),
  meta: metaSchema.nullish(),
});

export const failureEnvelopeSchema = z.object({
  ...envelopeBase,
  success: z.literal(false),
  data: z.null().optional(),
  issues: z.array(issueSchema).optional(),
  details: detailsSchema.optional(),
});

export type TSuccessEnvelope<TData, TMetaShape = TMeta> = {
  success: true;
  statusCode: number;
  code: string;
  message: string;
  requestId: string;
  data: TData;
  meta?: TMetaShape | null;
};
export type TFailureEnvelope = z.infer<typeof failureEnvelopeSchema>;

// What a module service returns: the rows or record plus the paging meta.
export type TApiResult<TData, TMetaShape = TMeta> = {
  data: TData;
  meta: TMetaShape | null;
  requestId: string;
};
