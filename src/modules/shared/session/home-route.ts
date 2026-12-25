import type { TMe } from "@/types/session/me.types";

// Where a signed-in user lands until the dashboards are built: the owner sees the setup checklist
// (it moves on by itself once finished), managers open purchase orders, staff open arrivals and
// suppliers their portal. A person with nothing yet creates a company.
export function getHomeRoute(me: TMe): string {
  const active =
    me.memberships.find((item) => item.company.id === me.activeCompanyId) ?? me.memberships[0];
  if (active) {
    const start = { OWNER: "dashboard", MANAGER: "purchase-orders", STAFF: "receiving" };
    return `/workspace/${active.company.slug}/${start[active.role]}`;
  }
  if (me.supplierCompanies.length > 0) return "/portal/dashboard";
  if (me.user.isPlatformAdmin) return "/platform/dashboard";
  return "/register-company?new=1";
}

// Only same-origin paths may come back from `?next=`, so a link cannot send users to another site.
// The login page itself is refused too: a signed-in user would stay stuck on it.
export function safeNextPath(raw: string | null): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return null;
  if (/^\/login(?:[/?#]|$)/.test(raw)) return null;
  return raw;
}
