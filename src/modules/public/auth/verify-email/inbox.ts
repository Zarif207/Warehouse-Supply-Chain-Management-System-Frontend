// Where "Open my email" leads: the web inbox of the big providers, else the device's mail app.
const inboxes: Record<string, string> = {
  "gmail.com": "https://mail.google.com/",
  "googlemail.com": "https://mail.google.com/",
  "outlook.com": "https://outlook.live.com/mail/",
  "hotmail.com": "https://outlook.live.com/mail/",
  "live.com": "https://outlook.live.com/mail/",
  "yahoo.com": "https://mail.yahoo.com/",
};

export function inboxOf(email: string): string {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  return inboxes[domain] ?? "mailto:";
}
