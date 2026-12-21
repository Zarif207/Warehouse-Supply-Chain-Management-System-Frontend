import { z } from "zod";

// `POST /invitations/lookup` shows only what the page needs: whether the invitation is usable and
// who it is for. There is no mock file for it yet (see the demo fixture in the invitation module).
export const invitationLookupSchema = z.object({
  kind: z.enum(["EMPLOYEE", "SUPPLIER"]),
  companyName: z.string(),
  invitedEmail: z.string(),
});
export type TInvitationLookup = z.infer<typeof invitationLookupSchema>;

export type TInvitationAccepted = { kind: "EMPLOYEE" | "SUPPLIER" };
