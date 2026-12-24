import { ApiError } from "@/lib/apiError";
import type { TInvitationLookup } from "@/types/session/invitation.types";

// DEMO FIXTURE (mocks only): `mock-data` has no invitation example. Try these tokens in the URL
// fragment, for example `/invitation#token=demo-expired`. Never used in production.
export function lookupDemoInvitation(token: string): TInvitationLookup {
  if (token === "demo-expired") {
    throw new ApiError({
      status: 409,
      code: "INVITATION_EXPIRED",
      message: "This invitation has expired.",
    });
  }
  if (token === "demo-valid" || token === "demo-supplier" || token === "demo-other-email") {
    return {
      kind: token === "demo-supplier" ? "SUPPLIER" : "EMPLOYEE",
      companyName: "City Traders",
      invitedEmail: token === "demo-other-email" ? "someone.else@example.com" : "imran@example.com",
    };
  }
  throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Invitation not found." });
}
