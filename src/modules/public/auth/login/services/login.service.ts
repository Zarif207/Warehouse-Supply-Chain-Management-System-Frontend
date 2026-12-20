import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";

/*
 * Sign-in service boundary.
 *
 * The backend authentication contract is not defined yet (the Express
 * backend is a separate repo and no login endpoint, session shape or
 * Google provider has been confirmed), so this intentionally does NOT
 * call any endpoint, invent a response, or create a session. When the
 * contract lands, implement signInWithPassword here against
 * NEXT_PUBLIC_API_URL (see src/lib/api.ts) and return the session /
 * workspace redirect target; the form already handles loading, error
 * feedback and the remember-me flag.
 */

export type TLoginCredentials = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export class LoginUnavailableError extends Error {
  constructor() {
    super(AUTH_MESSAGES.loginUnavailable);
    this.name = "LoginUnavailableError";
  }
}

export async function signInWithPassword(credentials: TLoginCredentials): Promise<never> {
  void credentials;
  throw new LoginUnavailableError();
}
