import { env } from "@/configs/env_config";
import { authRequest } from "@/lib/authClient";

// Asks Better Auth to email a reset link. The answer is the same whether or not the email exists.
// Path assumption: Better Auth `request-password-reset` (backend DM-33 is still pending).
export async function requestPasswordReset(email: string): Promise<void> {
  if (env.apiMocks) return;
  await authRequest("/request-password-reset", { email, redirectTo: "/reset-password" });
}
