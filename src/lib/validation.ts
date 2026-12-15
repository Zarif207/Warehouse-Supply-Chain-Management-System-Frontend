export function isPhone(raw: string) {
  return /^\+?[0-9][0-9 -]{5,14}$/.test(raw.trim());
}

export function isEmail(raw: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function isNumberAtLeast(raw: string, min: number) {
  const value = Number(raw);
  return raw.trim() !== "" && Number.isFinite(value) && value >= min;
}

export function isWholeNumberAtLeast(raw: string, min: number) {
  return isNumberAtLeast(raw, min) && Number.isInteger(Number(raw));
}
