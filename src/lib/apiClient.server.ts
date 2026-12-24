import "server-only";
import { cookies } from "next/headers";
import { serverEnv } from "@/configs/env_config.server";
import { API_BASE_PATH, createApiClient } from "@/lib/apiClient";

// Server-side reads call the backend directly with the request cookies. Create it per request;
// never keep the client or the cookies in module state.
export async function createServerApiClient() {
  const cookieHeader = (await cookies()).toString();
  return createApiClient({
    baseURL: `${serverEnv.apiProxyTarget}${API_BASE_PATH}`,
    headers: cookieHeader ? { Cookie: cookieHeader } : undefined,
  });
}
