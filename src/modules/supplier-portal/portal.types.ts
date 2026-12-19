import type { TPurchaseOrder } from "@/modules/company/purchase-orders/purchase-orders.types";

// A purchase order as the supplier sees it, with the company that sent it.
export type TPortalOrder = TPurchaseOrder & {
  companyName: string;
};

export type TPortalDebitNote = {
  id: string;
  companyName: string;
  number: string;
  text: string;
  amount: number;
};
