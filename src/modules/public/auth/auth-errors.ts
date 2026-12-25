import { isApiError } from "@/lib/apiError";

// The words for a failed sign-in or sign-up call. Better Auth's own messages are mostly clear; these
// are the ones a person reads differently.
export function authErrorMessage(error: unknown): string {
  if (!isApiError(error)) return "Something went wrong. Please try again.";
  if (error.kind === "rate-limited") return "Too many tries. Wait a minute and try again.";
  if (error.code === "INVALID_EMAIL_OR_PASSWORD") return "Email or password is not right.";
  if (error.code === "ORIGIN_DENIED") return "This address may not sign in. Contact support.";
  if (error.kind === "server") return "The server had a problem. Nothing was saved, try again.";
  return error.message;
}
