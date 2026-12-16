export type TStatUnit = "bdt" | "count";

export type TDashboardStat = {
  id: string;
  label: string;
  value: number;
  unit: TStatUnit;
  hint: string;
  // Page under /workspace/[companySlug]/ where the user solves the problem.
  segment: string;
  // A problem figure turns red when it is above zero.
  isProblem?: boolean;
};

export type TSuggestionKind = "stockout" | "transfer" | "expiry";

export type TDashboardSuggestion = {
  id: string;
  kind: TSuggestionKind;
  label: string;
  title: string;
  detail: string;
  actionLabel: string;
  segment: string;
};

export type TStockFlowDay = {
  // Short label such as "6 Dec"; only some days show it under the chart.
  label: string;
  received: number;
  shipped: number;
};

export type TApprovalItem = {
  id: string;
  kind: string;
  title: string;
  detail: string;
  segment: string;
};

export type TSpaceRow = {
  id: string;
  name: string;
  // The right-hand figure, for example "78%" or "18 units".
  value: string;
  // 0 to 100, the width of the bar.
  share: number;
  detail: string;
  tone: "normal" | "attention";
};

export type TMovementRow = {
  id: string;
  time: string;
  type: string;
  product: string;
  shelf: string;
  change: number;
  by: string;
};

export type TDashboardTask = {
  id: string;
  label: string;
  count: number;
  hint: string;
  segment: string;
};

export type TUpNextItem = {
  id: string;
  title: string;
  meta: string;
  segment: string;
};

export type TManagementDashboard = {
  variant: "management";
  stats: TDashboardStat[];
  suggestions: TDashboardSuggestion[];
  stockFlow: TStockFlowDay[];
  approvals: TApprovalItem[];
  space: TSpaceRow[];
  movements: TMovementRow[];
};

export type TStaffDashboard = {
  variant: "staff";
  tasks: TDashboardTask[];
  upNext: TUpNextItem[];
};

export type TDashboardData = TManagementDashboard | TStaffDashboard;
