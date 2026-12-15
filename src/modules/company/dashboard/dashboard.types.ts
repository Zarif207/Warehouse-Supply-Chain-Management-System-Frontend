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

export type TAlertSeverity = "critical" | "warning" | "info";

export type TDashboardAlert = {
  id: string;
  severity: TAlertSeverity;
  title: string;
  detail: string;
  segment: string;
};

export type TWarehouseRow = {
  id: string;
  name: string;
  stockValue: number;
  lowStockItems: number;
  ordersToday: number;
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
  scope: "company" | "warehouses";
  stats: TDashboardStat[];
  alerts: TDashboardAlert[];
  warehouses: TWarehouseRow[];
};

export type TStaffDashboard = {
  variant: "staff";
  tasks: TDashboardTask[];
  upNext: TUpNextItem[];
};

export type TDashboardData = TManagementDashboard | TStaffDashboard;
