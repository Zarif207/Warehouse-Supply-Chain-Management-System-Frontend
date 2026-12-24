import { createApiKeys } from "@/configs/api_keys";

// The platform admin has no company, so the tenant part of the key is the platform itself. The
// session guard keeps every other role out of these screens.
export const platformKeys = createApiKeys({ companyId: "platform", role: "platform-admin" });
