import { addDays } from "@/lib/formatDate";

export type TPromiseDay = { date: string; note: string };

// The days offered with "Yes": up to the wanted day, or the next three when it is unknown or past.
export function getPromiseDays(wanted: string | null, today: string): TPromiseDay[] {
  if (wanted && wanted >= today) {
    return [
      { date: addDays(wanted, -2), note: "2 days early" },
      { date: addDays(wanted, -1), note: "1 day early" },
      { date: wanted, note: "On the wanted day" },
    ].filter((day) => day.date >= today);
  }
  return ["Today", "Tomorrow", "In 2 days"].map((note, days) => ({
    date: addDays(today, days),
    note,
  }));
}
