import "server-only";
import { parseProxyTarget } from "./proxy_target";

// Backend origin for the Next.js rewrite and for server-side reads. Never sent to the browser.
export const serverEnv = {
  apiProxyTarget: parseProxyTarget(process.env.API_PROXY_TARGET),
};
