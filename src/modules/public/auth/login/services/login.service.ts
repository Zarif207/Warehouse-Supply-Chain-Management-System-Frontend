import { env } from "@/configs/env_config";
import { authRequest } from "@/lib/authClient";

// Signs in with email and password through Better Auth. The cookie is set by the response; nothing
// is stored by hand. With mocks on there is no auth server, so any credentials succeed.
// Path assumption: Better Auth `sign-in/email` (backend DM-33 is still pending).
export async function signIn(input: { email: string; password: string }): Promise<void> {
  if (env.apiMocks) return;
  await authRequest("/sign-in/email", input);
}
