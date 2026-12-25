// The city typed for the company fills in the first warehouse; no endpoint returns it afterwards.
const KEY = "stockflow.new-company-city";

export function rememberCity(city: string) {
  try {
    window.sessionStorage.setItem(KEY, city);
  } catch {
    // Storage can be switched off; the warehouse city is then typed again.
  }
}

export function readCity(): string {
  try {
    return window.sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
