import { z } from "zod";

// `POST /invitations/lookup` shows only what the page needs: who it is for and until when it works.
export const invitationLookupSchema = z.object({
  kind: z.enum(["EMPLOYEE", "SUPPLIER"]),
  companyName: z.string(),
  invitedEmail: z.string(),
  expiresAt: z.string(),
});
export type TInvitationLookup = z.infer<typeof invitationLookupSchema>;

export type TInvitationAccepted = { kind: "EMPLOYEE" | "SUPPLIER" };
