import type { TMe } from "@/types/session/me.types";

// Where a signed-in user lands: the active company workspace, the platform, or the supplier portal.
export function getHomeRoute(me: TMe): string {
  const active =
    me.memberships.find((item) => item.company.id === me.activeCompanyId) ?? me.memberships[0];
  if (active) return `/workspace/${active.company.slug}/dashboard`;
  if (me.user.isPlatformAdmin) return "/platform/dashboard";
  if (me.supplierCompanies.length > 0) return "/portal/dashboard";
  return "/login";
}

// Only same-origin paths may come back from `?next=`, so a link cannot send users to another site.
export function safeNextPath(raw: string | null): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return null;
  return raw;
}
