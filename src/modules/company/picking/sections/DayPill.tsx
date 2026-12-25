import { StatusPill } from "@/components/status/StatusPill";
import { addDays, formatDayMonth, todayInDhaka } from "@/lib/formatDate";

// The day the shop wants the goods.
export function DayPill(props: { date: string | null }) {
  const { date } = props;
  if (!date) return null;
  const day = date.slice(0, 10);
  const today = todayInDhaka();
  if (day === today) return <StatusPill tone="done">Today</StatusPill>;
  if (day < today) return <StatusPill tone="problem">Late, {formatDayMonth(day)}</StatusPill>;
  if (day === addDays(today, 1)) return <StatusPill tone="waiting">Tomorrow</StatusPill>;
  return <StatusPill tone="neutral">{formatDayMonth(day)}</StatusPill>;
}
