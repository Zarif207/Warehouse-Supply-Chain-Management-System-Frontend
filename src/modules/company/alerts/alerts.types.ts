// The six alerts of the PRD, "Dashboard and alerts".
export type TAlertKind =
  | "approval"
  | "low_stock"
  | "expiring"
  | "late_delivery"
  | "overdue_payment"
  | "transfer_difference";

export type TAlert = {
  id: string;
  kind: TAlertKind;
  title: string;
  detail: string;
  // The warehouses it is about. Empty means the whole company, for example a shop due.
  warehouses: string[];
  // Short text such as "Today, 08:40".
  since: string;
  actionLabel: string;
  // Page under /workspace/[companySlug]/ where the user solves the problem.
  segment: string;
};
