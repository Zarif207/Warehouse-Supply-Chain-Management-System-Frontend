import { env } from "@/configs/env_config";
import { authRequest } from "@/lib/authClient";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";

export type TSignUpInput = { name: string; email: string; password: string };

// Creates the user account. The backend emails a confirmation link, and gives the same answer when
// the email already has an account. The company itself is created later, by a signed-in user.
export async function signUp(input: TSignUpInput): Promise<void> {
  if (env.apiMocks) return;
  await authRequest("/sign-up/email", input);
}

export type TWarehouseSetupPayload = {
  warehouseName: string;
  shortCode: string;
  address: string;
  zones: number;
  racksPerZone: number;
  shelvesPerRack: number;
};

export class WarehouseSetupUnavailableError extends Error {
  constructor() {
    super(AUTH_MESSAGES.warehouseSetupUnavailable);
    this.name = "WarehouseSetupUnavailableError";
  }
}

export async function saveWarehouseSetup(payload: TWarehouseSetupPayload): Promise<never> {
  void payload;
  throw new WarehouseSetupUnavailableError();
}
