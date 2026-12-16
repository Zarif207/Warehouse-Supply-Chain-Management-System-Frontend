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
