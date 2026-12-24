import { env } from "@/configs/env_config";
import { authGet, authRequest } from "@/lib/authClient";

export async function verifyEmailToken(token: string): Promise<void> {
  if (env.apiMocks) return;
  await authGet("/verify-email", { token });
}

export async function resendVerificationEmail(email: string): Promise<void> {
  if (env.apiMocks) return;
  await authRequest("/send-verification-email", {
    email,
    callbackURL: "/login?verified=1",
  });
}
