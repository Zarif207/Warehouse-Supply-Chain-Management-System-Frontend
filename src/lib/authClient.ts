import { ofetch } from "ofetch";
import { ApiError } from "@/lib/apiError";

// Better Auth lives under `/api/auth` and answers in its own shape, not the `/api/v1` envelope, so
// it has its own thin client. Same-origin cookies; no token is read or stored by hand.
// Endpoint names depend on the Better Auth version (backend DM-33 is still pending): keep every
// path in `auth.service.ts` so a rename touches one file.
const http = ofetch.create({
  baseURL: "/api/auth",
  credentials: "same-origin",
  timeout: 15_000,
  retry: 0,
});

export async function authRequest(path: string, body?: Record<string, unknown>) {
  try {
    return await http<unknown>(path, { method: "POST", body });
  } catch (error) {
    const status = (error as { statusCode?: number }).statusCode ?? 0;
    const data = (error as { data?: { message?: string; code?: string } }).data;
    throw new ApiError({
      status,
      code: data?.code ?? (status === 0 ? "NETWORK_ERROR" : "AUTH_ERROR"),
      message:
        data?.message ??
        (status === 0 ? "Could not reach the server. Check your connection." : "Sign-in failed."),
    });
  }
}
