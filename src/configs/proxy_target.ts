import { z } from "zod";

// Pure parser for API_PROXY_TARGET. next.config.ts imports it, so it must not import "server-only"
// or the "@/" alias. Read the variable through `env_config.server.ts` everywhere else.
const proxyTargetSchema = z
  .string({
    error: "API_PROXY_TARGET must be set to the backend origin, e.g. http://localhost:5000",
  })
  .trim()
  .refine((value) => /^https?:\/\/[^/\s]+$/.test(value), {
    error:
      "API_PROXY_TARGET must start with http:// or https:// and be an origin only (no path), e.g. http://localhost:5000",
  });

export const DEFAULT_API_PROXY_TARGET = "http://localhost:5000";

export function parseProxyTarget(raw: string | undefined) {
  const result = proxyTargetSchema.safeParse(
    raw === undefined || raw === "" ? DEFAULT_API_PROXY_TARGET : raw,
  );
  if (!result.success) {
    throw new Error(
      `Invalid environment variable API_PROXY_TARGET: ${result.error.issues[0].message}`,
    );
  }
  return result.data;
}
