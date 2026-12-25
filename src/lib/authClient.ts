import { ofetch } from "ofetch";
import { ApiError } from "@/lib/apiError";

// Better Auth lives under `/api/v1/auth` and answers in its own shape, not the envelope of the other
// endpoints, so it has its own thin client. Same-origin cookies; no token is read or stored by hand.
// Every path is listed in `modules/public/auth/services/auth.service.ts` and the session service.
const http = ofetch.create({
  baseURL: "/api/v1/auth",
  credentials: "same-origin",
  timeout: 15_000,
  retry: 0,
});

type TAuthFailure = {
  statusCode?: number;
  data?: { message?: string; code?: string; requestId?: string };
  response?: { headers: Headers };
};

export async function authRequest(path: string, body?: Record<string, unknown>) {
  try {
    return await http<unknown>(path, { method: "POST", body });
  } catch (error) {
    const { statusCode: status = 0, data, response } = error as TAuthFailure;
    const seconds = Number(response?.headers.get("x-retry-after") ?? "");
    throw new ApiError({
      status,
      code: data?.code ?? (status === 0 ? "NETWORK_ERROR" : "AUTH_ERROR"),
      message:
        data?.message ??
        (status === 0 ? "Could not reach the server. Check your connection." : "Sign-in failed."),
      requestId: data?.requestId,
      retryAfterMs: seconds > 0 ? seconds * 1000 : null,
    });
  }
}
