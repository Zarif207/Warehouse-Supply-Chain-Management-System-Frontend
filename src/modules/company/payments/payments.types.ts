import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Shape of `GET /shops/{id}/payments` (one ledger of bills, payments and returns) and of
// `GET /collections` (money still with a collector).
export type TPaymentMethod = "CASH" | "BKASH" | "NAGAD" | "BANK_TRANSFER";

export const paymentMethods: { value: TPaymentMethod; label: string }[] = [
  { value: "CASH", label: "Cash" },
  { value: "BKASH", label: "bKash" },
  { value: "NAGAD", label: "Nagad" },
  { value: "BANK_TRANSFER", label: "Bank transfer" },
];

// Two stored states only: `received` does not exist in the backend (F3).
export const collectionStatuses = ["WITH_COLLECTOR", "HANDED_IN"] as const;
export type TCollectionStatus = (typeof collectionStatuses)[number];

export const collectionStatusLabels: Record<TCollectionStatus, string> = {
  WITH_COLLECTOR: "With collector",
  HANDED_IN: "Handed in",
};

export const shopPaymentSchema = z.object({
  id: z.string(),
  amount: moneySchema,
  method: z.string(),
  paidOn: z.string(),
  reference: z.string().nullable(),
  deliveryId: z.string().nullable(),
  receivedBy: refSchema.nullable(),
  collectionStatus: z.enum(collectionStatuses),
  handedInConfirmedBy: refSchema.nullable(),
  handedInAt: z.string().nullable(),
  // A reversal is a new payment row that points at the one it cancels.
  reversesPaymentId: z.string().nullable(),
  createdAt: z.string(),
  allocations: z
    .array(
      z.object({
        salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
        amount: moneySchema,
      }),
    )
    .optional(),
});
export type TShopPayment = z.infer<typeof shopPaymentSchema>;

export const shopBillSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  deliveredAt: z.string().nullable(),
  dueDate: z.string().nullable(),
  totalAmount: moneySchema,
  amountPaid: moneySchema,
  paymentStatus: z.enum(["UNPAID", "PARTLY_PAID", "PAID"]),
  isOverdue: z.boolean(),
  createdAt: z.string(),
});
export type TShopBill = z.infer<typeof shopBillSchema>;

export const shopReturnSchema = z.object({
  id: z.string(),
  returnNumber: z.string(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  creditAmount: moneySchema,
  atDelivery: z.boolean(),
  createdAt: z.string(),
});

export const shopLedgerSchema = z.object({
  shop: z.object({
    id: z.string(),
    name: z.string(),
    creditLimit: moneySchema,
    paymentTermsDays: z.number(),
  }),
  due: moneySchema,
  balance: moneySchema,
  // Due from before the shop used StockFlow.
  openingDue: moneySchema,
  bills: z.array(shopBillSchema),
  payments: z.array(shopPaymentSchema),
  returns: z.array(shopReturnSchema),
});
export type TShopLedger = z.infer<typeof shopLedgerSchema>;

export const collectionGroupSchema = z.object({
  collector: refSchema,
  amount: moneySchema,
  payments: z.array(shopPaymentSchema.extend({ shop: refSchema })),
});
export type TCollectionGroup = z.infer<typeof collectionGroupSchema>;

// Body of `POST /shops/{id}/payments`. The server pays the oldest unpaid order first.
export type TPaymentFormValues = {
  amount: string;
  method: TPaymentMethod;
  paidOn: string;
  reference: string | null;
};
