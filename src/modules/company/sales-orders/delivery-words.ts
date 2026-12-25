// Words for one delivery attempt.
export const failureReasons: Record<string, string> = {
  SHOP_CLOSED: "The shop was closed",
  SHOP_REFUSED: "The shop refused the goods",
  WRONG_ADDRESS: "The address was wrong",
  NO_PAYMENT: "The shop had no payment",
  OTHER: "Another reason",
};

// "40 minutes", "1 hour 5 minutes"
export function formatTimeOnRoad(from: string, to: string) {
  const all = Math.max(1, Math.round((Date.parse(to) - Date.parse(from)) / 60_000));
  const hours = Math.floor(all / 60);
  const minutes = all % 60;
  const parts = [
    hours ? `${hours} ${hours === 1 ? "hour" : "hours"}` : "",
    minutes ? `${minutes} ${minutes === 1 ? "minute" : "minutes"}` : "",
  ];
  return parts.filter(Boolean).join(" ");
}
