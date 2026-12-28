import type { TCompany } from "../companies/companies.types";

// Days are "2027-01-25" and months "2027-01". UTC keeps the arithmetic free of time zones.
const DAY_MS = 86_400_000;

const monthTitleFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const dayTitleFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

// Companies by the day their free trial ends: still on trial, or ran out without choosing a plan.
export function groupByTrialEnd(companies: TCompany[]) {
  const days = new Map<string, TCompany[]>();
  for (const company of companies) {
    const { trialEndsAt, subscriptionStatus, plan } = company;
    const ran = subscriptionStatus === "ENDED" && plan === null;
    if (!trialEndsAt || (subscriptionStatus !== "TRIAL" && !ran)) continue;
    const day = trialEndsAt.slice(0, 10);
    days.set(day, [...(days.get(day) ?? []), company]);
  }
  return days;
}

export function nextTrialEnd(days: string[], today: string) {
  return days.toSorted().find((day) => day >= today);
}

export function shiftMonth(month: string, step: number) {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year, number - 1 + step, 1)).toISOString().slice(0, 7);
}

// The days of a month, and the empty places before the first one in a week that starts on Monday.
export function monthGrid(month: string) {
  const [year, number] = month.split("-").map(Number);
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const blanks = (new Date(Date.UTC(year, number - 1, 1)).getUTCDay() + 6) % 7;
  const days = Array.from(
    { length },
    (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`,
  );
  return { blanks, days };
}

export function monthTitle(month: string) {
  return monthTitleFormat.format(new Date(`${month}-01`));
}

export function dayTitle(day: string) {
  return dayTitleFormat.format(new Date(day));
}

export function daysFromToday(day: string, today: string) {
  const count = Math.round((Date.parse(day) - Date.parse(today)) / DAY_MS);
  if (count === 0) return "Today";
  const unit = Math.abs(count) === 1 ? "day" : "days";
  return count > 0 ? `${count} ${unit} from today` : `${-count} ${unit} ago`;
}
