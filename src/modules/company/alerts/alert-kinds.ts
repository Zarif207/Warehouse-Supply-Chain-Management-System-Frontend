import {
  ArrowLeftRight,
  CalendarClock,
  ClipboardCheck,
  type LucideIcon,
  PackageMinus,
  Store,
  Truck,
} from "lucide-react";
import type { TAlert, TAlertKind } from "./alerts.types";

type TAlertKindInfo = { label: string; icon: LucideIcon };

// Also the order of the filters and of the list: what blocks other people comes first.
export const alertKinds: Record<TAlertKind, TAlertKindInfo> = {
  approval: { label: "Waiting for approval", icon: ClipboardCheck },
  late_delivery: { label: "Late deliveries", icon: Truck },
  low_stock: { label: "Low stock", icon: PackageMinus },
  overdue_payment: { label: "Overdue payments", icon: Store },
  expiring: { label: "Expiring soon", icon: CalendarClock },
  transfer_difference: { label: "Transfer differences", icon: ArrowLeftRight },
};

export const alertKindList = Object.keys(alertKinds) as TAlertKind[];

export function toAlertKind(raw: string | null): TAlertKind | "all" {
  return alertKindList.find((kind) => kind === raw) ?? "all";
}

export function countByKind(alerts: TAlert[], kind: TAlertKind) {
  return alerts.filter((alert) => alert.kind === kind).length;
}

export function sortByKind(alerts: TAlert[]) {
  return alerts.toSorted((a, b) => alertKindList.indexOf(a.kind) - alertKindList.indexOf(b.kind));
}
