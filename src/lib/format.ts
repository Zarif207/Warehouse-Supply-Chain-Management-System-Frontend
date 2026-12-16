const LAKH = 1_00_000;
const CRORE = 1_00_00_000;
const TIME_ZONE = "Asia/Dhaka";

// en-IN gives the lakh grouping used in Bangladesh (2,64,000) with Latin digits.
const wholeTaka = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const takaWithPaisa = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const oneDecimal = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });

// Read as parts and joined by hand, because en-GB prints "Sept" and en-US puts the month first.
const dateParts = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TIME_ZONE,
});
const time = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: TIME_ZONE,
});

/** 264000 -> "৳2,64,000", 12.5 -> "৳12.50", -1200 -> "−৳1,200" */
export function formatTaka(amount: number) {
  const value = Math.round(Math.abs(amount) * 100) / 100;
  const digits = Number.isInteger(value) ? wholeTaka.format(value) : takaWithPaisa.format(value);
  return withSign(amount, value, digits);
}

/** 390000 -> "৳3.9 lakh", 12500000 -> "৳1.3 crore". Below one lakh it is the full amount. */
export function formatTakaShort(amount: number) {
  const value = Math.abs(amount);
  if (value < LAKH) return formatTaka(amount);

  // Round first, so 99.97 lakh becomes "1 crore" and not "100 lakh".
  const lakhs = Math.round((value / LAKH) * 10) / 10;
  const digits =
    lakhs < 100 ? `${oneDecimal.format(lakhs)} lakh` : `${oneDecimal.format(value / CRORE)} crore`;
  return withSign(amount, value, digits);
}

/** "2 Dec", or "2 Dec 2026" with { year: true }. Takes a Date or an ISO string from the API. */
export function formatDate(date: Date | string, options: { year?: boolean } = {}) {
  const parts = dateParts.formatToParts(new Date(date));
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  const dayAndMonth = `${part("day")} ${part("month")}`;
  return options.year ? `${dayAndMonth} ${part("year")}` : dayAndMonth;
}

/** 24-hour Bangladesh time, such as "09:20" */
export function formatTime(date: Date | string) {
  return time.format(new Date(date));
}

function withSign(amount: number, shown: number, digits: string) {
  return amount < 0 && shown > 0 ? `−৳${digits}` : `৳${digits}`;
}
