// Money is a decimal string in BDT ("1260.00"). These helpers use BigInt paisa so no float is
// involved. Every function accepts and returns decimal strings with exactly two decimals.
//
// Examples:
//   addMoney("0.10", "0.20")         -> "0.30"   (0.1 + 0.2 in floats is 0.30000000000000004)
//   addMoney("1260.00", "-60.50")    -> "1199.50"
//   compareMoney("10.00", "9.99")    -> 1
//   compareMoney("5", "5.00")        -> 0
//   formatMoney("1234567.5")         -> "BDT 1,234,567.50"
//   formatMoney("1400.00")           -> "BDT 1,400"
//   multiplyMoney("50.00", 24)       -> "1200.00"

const MONEY_PATTERN = /^(-?)(\d+)(?:\.(\d{1,2}))?$/;

function toPaisa(value: string): bigint {
  const match = MONEY_PATTERN.exec(value.trim());
  if (!match) throw new RangeError(`Invalid money value: "${value}"`);
  const [, sign, whole, fraction = ""] = match;
  const paisa = BigInt(whole) * BigInt(100) + BigInt(fraction.padEnd(2, "0"));
  return sign ? -paisa : paisa;
}

function fromPaisa(paisa: bigint): string {
  const negative = paisa < BigInt(0);
  const abs = negative ? -paisa : paisa;
  const whole = abs / BigInt(100);
  const fraction = (abs % BigInt(100)).toString().padStart(2, "0");
  return `${negative ? "-" : ""}${whole}.${fraction}`;
}

export function addMoney(...values: string[]): string {
  return fromPaisa(values.reduce((sum, value) => sum + toPaisa(value), BigInt(0)));
}

export function subtractMoney(from: string, amount: string): string {
  return fromPaisa(toPaisa(from) - toPaisa(amount));
}

// Quantity is a whole number of pieces.
export function multiplyMoney(value: string, quantity: number): string {
  if (!Number.isInteger(quantity))
    throw new RangeError(`Quantity must be a whole number: ${quantity}`);
  return fromPaisa(toPaisa(value) * BigInt(quantity));
}

export function compareMoney(a: string, b: string): -1 | 0 | 1 {
  const left = toPaisa(a);
  const right = toPaisa(b);
  if (left === right) return 0;
  return left > right ? 1 : -1;
}

// Whole amounts are shown without ".00", as in the drawings.
export function formatMoney(value: string): string {
  const normalized = fromPaisa(toPaisa(value));
  const negative = normalized.startsWith("-");
  const [whole, fraction] = normalized.replace("-", "").split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const paisa = fraction === "00" ? "" : `.${fraction}`;
  return `${negative ? "-" : ""}BDT ${grouped}${paisa}`;
}
