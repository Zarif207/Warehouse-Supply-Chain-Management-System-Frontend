import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";

/*
 * Password-recovery service boundary.
 *
 * The backend authentication contract is not defined yet (the Express
 * backend is a separate repo and no password-reset endpoint has been
 * confirmed), so this intentionally does NOT call any endpoint or pretend
 * an email was sent. When the contract lands, implement
 * requestPasswordRecovery here against NEXT_PUBLIC_API_URL (see
 * src/lib/api.ts); the form already handles validation, loading and
 * feedback states.
 */

export type TPasswordRecoveryPayload = {
  email: string;
};

export class PasswordRecoveryUnavailableError extends Error {
  constructor() {
    super(AUTH_MESSAGES.passwordRecoveryUnavailable);
    this.name = "PasswordRecoveryUnavailableError";
  }
}

export async function requestPasswordRecovery(
  payload: TPasswordRecoveryPayload,
): Promise<never> {
  void payload;
  throw new PasswordRecoveryUnavailableError();
}
