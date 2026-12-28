const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// Takes an ISO date such as "2026-12-15". UTC keeps server and browser output identical.
export function formatDate(isoDate: string) {
  return dateFormat.format(new Date(isoDate));
}

const dayMonthFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// "19 Dec", where the year is clear from the page.
export function formatDayMonth(isoDate: string) {
  return dayMonthFormat.format(new Date(isoDate));
}

// Warehouses are in Bangladesh, so "today" is the Dhaka date.
export function todayInDhaka() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
}

// "2026-12-30" plus 5 days is "2027-01-04".
export function addDays(isoDate: string, days: number) {
  const next = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
}

const weekdayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

// "Saturday, 19 December"
export function formatWeekday(isoDate: string) {
  return weekdayFormat.format(new Date(isoDate));
}

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Dhaka",
});

// "14 December, 10:05 am", for a moment something happened.
export function formatMoment(isoDateTime: string) {
  return clockFormat.format(new Date(isoDateTime)).replace(" at ", ", ");
}

// Swedish dates are already year first, the order a spreadsheet sorts and reads.
const sheetTimeFormat = new Intl.DateTimeFormat("sv-SE", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Asia/Dhaka",
});

// "2026-12-14 10:05" in Dhaka time, for a downloaded file.
export function formatSheetTime(isoDateTime: string) {
  return sheetTimeFormat.format(new Date(isoDateTime));
}

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Dhaka",
});

// "8:35 pm", the time of day in Dhaka.
export function formatClock(isoDateTime: string) {
  return timeFormat.format(new Date(isoDateTime));
}

const hourFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "numeric",
  hourCycle: "h23",
  timeZone: "Asia/Dhaka",
});

export function greetingInDhaka() {
  const hour = Number(hourFormat.format(new Date()));
  if (hour < 12) return "Good morning";
  return hour < 17 ? "Good afternoon" : "Good evening";
}
