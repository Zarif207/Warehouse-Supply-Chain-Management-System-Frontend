import type { TReportStatus } from "./help.types";

export const maxScreenshotMb = 5;
const screenshotTypes = ["image/png", "image/jpeg", "image/webp"];
export const screenshotAccept = screenshotTypes.join(",");

export const reportStatusLabels: Record<TReportStatus, string> = {
  open: "Open",
  in_progress: "In progress",
  solved: "Solved",
};

export function checkDescription(text: string) {
  return text.trim().length >= 10 ? "" : "Describe the problem in at least 10 characters.";
}

export function checkScreenshot(file: File) {
  if (!screenshotTypes.includes(file.type)) return "Choose a PNG, JPG or WebP picture.";
  if (file.size > maxScreenshotMb * 1024 * 1024) {
    return `The picture is larger than ${maxScreenshotMb} MB.`;
  }
  return "";
}

// The Help button sends the page in the URL, so anyone can change it. Only a plain workspace path
// is kept; everything else becomes the help page itself.
export function toReportPage(raw: string | null) {
  return raw && raw.length <= 100 && /^(\/[a-z0-9-]+)+$/.test(raw) ? raw : "/help";
}

// "19 Dec, 10:42" in Bangladesh time.
export function formatReportTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  }).format(date);
}
