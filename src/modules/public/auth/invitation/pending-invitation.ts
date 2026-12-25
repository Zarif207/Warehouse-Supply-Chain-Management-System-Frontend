import { invitationValidDays } from "@/modules/company/employees/employees.types";

// The invitation a person is answering. It stays in this browser until it is accepted or ends, so it
// survives confirming the email in a new tab and logging in.
const KEY = "stockflow.invitation";
const LIFETIME_MS = invitationValidDays * 24 * 60 * 60 * 1000;

type TPending = { token: string; email?: string; savedAt: number };

export function readPendingInvitation(): TPending | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    const pending = raw ? (JSON.parse(raw) as TPending) : null;
    if (pending && Date.now() - pending.savedAt < LIFETIME_MS) return pending;
    if (pending) window.localStorage.removeItem(KEY);
  } catch {
    // Storage can be switched off; the link in the email still works.
  }
  return null;
}

export function savePendingInvitation(token: string, email?: string) {
  try {
    const pending: TPending = { token, email, savedAt: Date.now() };
    window.localStorage.setItem(KEY, JSON.stringify(pending));
  } catch {
    // As above.
  }
}

export function clearPendingInvitation() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // As above.
  }
}

// Where a person who just logged in goes first: back to the invitation sent to this address.
export function pendingInvitationPath(email: string): string | null {
  const invited = readPendingInvitation()?.email;
  return invited?.toLowerCase() === email.toLowerCase() ? "/invitation" : null;
}
