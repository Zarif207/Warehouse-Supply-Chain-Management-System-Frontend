import { z } from "zod";

export const alertKinds = ["PO_LATE", "BATCH_EXPIRING", "BATCH_EXPIRED"] as const;
export type TAlertKind = (typeof alertKinds)[number];

// One row of `GET /alerts`. `linkPath` is a path inside the company, such as `/inventory?batch=…`.
export const alertSchema = z.object({
  kind: z.enum(alertKinds),
  title: z.string(),
  linkPath: z.string(),
});
export type TAlert = z.infer<typeof alertSchema>;

export const alertKindLabels: Record<TAlertKind, string> = {
  PO_LATE: "Late delivery",
  BATCH_EXPIRING: "Expires soon",
  BATCH_EXPIRED: "Expired",
};
