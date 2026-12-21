import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand } from "@/lib/mockAdapter";
import {
  companySettingsSchema,
  type TCompanyDetails,
  type TCompanySettings,
} from "../settings.types";

export async function getCompanySettings(signal?: AbortSignal): Promise<TCompanySettings> {
  if (env.apiMocks) return (await loadMock<TCompanySettings>("company.settings")).data;
  return (
    await apiClient<TCompanySettings>("/company/settings", {
      signal,
      schema: companySettingsSchema,
    })
  ).data;
}

// Empty optional fields go as null so the server clears them.
export type TCompanySettingsChange = { details: TCompanyDetails } | { expiringSoonDays: number };

export async function updateCompanySettings(change: TCompanySettingsChange): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("company.settings.update");
    return;
  }
  const body =
    "details" in change
      ? {
          name: change.details.name,
          address: change.details.address || null,
          city: change.details.city || null,
          phone: change.details.phone || null,
          email: change.details.email || null,
        }
      : { expiringSoonDays: change.expiringSoonDays };
  await apiClient("/company/settings", { method: "PATCH", body });
}
