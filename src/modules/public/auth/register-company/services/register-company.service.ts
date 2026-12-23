import { env } from "@/configs/env_config";
import { authRequest } from "@/lib/authClient";

export type TSignUpInput = { name: string; email: string; password: string };

// Creates the user account. The backend emails a confirmation link, and gives the same answer when
// the email already has an account. The company itself is created later, by a signed-in user.
export async function signUp(input: TSignUpInput): Promise<void> {
  if (env.apiMocks) return;
  await authRequest("/sign-up/email", input);
}
