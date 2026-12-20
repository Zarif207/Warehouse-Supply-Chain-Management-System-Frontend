import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";

/*
 * Create-organization service boundary.
 *
 * The backend contract is not defined yet (the Express backend is a separate
 * repo and no registration, warehouse-setup, session or Google provider
 * contract has been confirmed), so these functions intentionally do NOT call
 * any endpoint, invent a response, create an account/workspace, or grant
 * access. When the contract lands, implement them here against
 * NEXT_PUBLIC_API_URL (see src/lib/api.ts): registerCompany should create the
 * owner account + company and start the 30-day trial, and
 * saveWarehouseSetup should create the first warehouse with its shelf layout
 * (zones × racks × shelves, quarantine area always included) inside that
 * company workspace. The forms already handle validation, loading and error
 * feedback for this.
 */

export type TRegisterCompanyInput = {
  companyName: string;
  email: string;
  password: string;
  importDemoData: boolean;
};

export type TWarehouseSetupInput = {
  warehouseName: string;
  shortCode: string;
  address: string;
  zones: number;
  racksPerZone: number;
  shelvesPerRack: number;
};

export class RegisterCompanyUnavailableError extends Error {
  constructor(importDemoData: boolean) {
    super(AUTH_MESSAGES.registrationUnavailable(importDemoData));
    this.name = "RegisterCompanyUnavailableError";
  }
}

export class WarehouseSetupUnavailableError extends Error {
  constructor() {
    super(AUTH_MESSAGES.warehouseSetupUnavailable);
    this.name = "WarehouseSetupUnavailableError";
  }
}

export async function registerCompany(input: TRegisterCompanyInput): Promise<never> {
  throw new RegisterCompanyUnavailableError(input.importDemoData);
}

export async function saveWarehouseSetup(input: TWarehouseSetupInput): Promise<never> {
  void input;
  throw new WarehouseSetupUnavailableError();
}
