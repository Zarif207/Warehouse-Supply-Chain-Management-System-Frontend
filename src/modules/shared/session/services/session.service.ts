import { apiClient } from "@/lib/apiClient";
import { authRequest } from "@/lib/authClient";
import { meSchema, type TMe } from "@/types/session/me.types";

// Returns the signed-in user, memberships and the active company.
export async function getMe(signal?: AbortSignal): Promise<TMe> {
  const { data } = await apiClient<TMe>("/me", { signal, schema: meSchema });
  return data;
}

// The only way to change the active company. Business requests never carry a company id or slug.
export async function switchCompany(companyId: string): Promise<void> {
  await apiClient("/me/switch-company", { method: "POST", body: { companyId } });
}

export async function signOut(): Promise<void> {
  await authRequest("/sign-out", {});
}
