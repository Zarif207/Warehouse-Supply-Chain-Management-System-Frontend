// The address typed last on a signed-out page, so the next page can fill it in. It stays in this tab
// and never goes into an address bar.
const KEY = "stockflow.pending-email";

export function rememberEmail(email: string) {
  try {
    window.sessionStorage.setItem(KEY, email);
  } catch {
    // Storage can be switched off; the next field is then empty.
  }
}

export function readEmail(): string {
  try {
    return window.sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
