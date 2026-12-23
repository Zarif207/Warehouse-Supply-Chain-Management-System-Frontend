import { env } from "@/configs/env_config";
import { authRequest } from "@/lib/authClient";

// Sets a new password with the one-time token from the reset email.
export async function resetPassword(input: { newPassword: string; token: string }): Promise<void> {
  if (env.apiMocks) return;
  await authRequest("/reset-password", input);
}
