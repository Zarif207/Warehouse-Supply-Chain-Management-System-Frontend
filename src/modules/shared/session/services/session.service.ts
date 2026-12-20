import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { authRequest } from "@/lib/authClient";
import { loadMock } from "@/lib/mockAdapter";
import { meSchema, type TMe, type TUnreadCount } from "@/types/session/me.types";

// Mock only: remembers the company picked in the switcher, because there is no backend session.
let mockActiveCompanyId: string | null = null;

// Returns the signed-in user, memberships and the active company.
export async function getMe(signal?: AbortSignal): Promise<TMe> {
  if (env.apiMocks) {
    const { data } = await loadMock<TMe>(`me.${env.mockMe}`);
    const me = meSchema.parse(data);
    const known = me.memberships.some((m) => m.company.id === mockActiveCompanyId);
    return known ? { ...me, activeCompanyId: mockActiveCompanyId } : me;
  }
  const { data } = await apiClient<TMe>("/me", { signal, schema: meSchema });
  return data;
}

// The only way to change the active company. Business requests never carry a company id or slug.
export async function switchCompany(companyId: string): Promise<void> {
  if (env.apiMocks) {
    mockActiveCompanyId = companyId;
    return;
  }
  await apiClient("/me/switch-company", { method: "POST", body: { companyId } });
}

export async function getUnreadCount(signal?: AbortSignal): Promise<TUnreadCount> {
  if (env.apiMocks) return (await loadMock<TUnreadCount>("notifications.unread-count")).data;
  return (await apiClient<TUnreadCount>("/notifications/unread-count", { signal })).data;
}

export async function signOut(): Promise<void> {
  if (env.apiMocks) {
    mockActiveCompanyId = null;
    return;
  }
  await authRequest("/sign-out");
}
