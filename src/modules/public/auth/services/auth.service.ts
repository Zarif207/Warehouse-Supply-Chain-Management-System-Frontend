import { authRequest } from "@/lib/authClient";

// Every Better Auth call of the app. The cookie is set by the response; nothing is stored by hand.

export async function signUp(input: {
  name: string;
  email: string;
  password: string;
}): Promise<void> {
  // The backend answers the same for a known address, so nothing is revealed.
  await authRequest("/sign-up/email", input);
}

export async function signIn(input: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<void> {
  await authRequest("/sign-in/email", input);
}

export async function sendVerificationEmail(email: string): Promise<void> {
  await authRequest("/send-verification-email", { email });
}

export async function requestPasswordReset(email: string): Promise<void> {
  await authRequest("/request-password-reset", { email });
}

export async function resetPassword(input: { token: string; newPassword: string }): Promise<void> {
  await authRequest("/reset-password", input);
}
