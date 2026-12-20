import { isEmail, isWholeNumberAtLeast } from "@/lib/validation";
import type {
  TCompanyDraft,
  TErrors,
  TInviteDraft,
  TInviteRole,
  TStepId,
  TWarehouseDraft,
} from "./onboarding.types";

export const onboardingSteps: { id: TStepId; title: string; hint: string }[] = [
  { id: "company", title: "Your company", hint: "Name and demo data" },
  { id: "warehouse", title: "First warehouse", hint: "Address and shelf layout" },
  { id: "team", title: "Invite your team", hint: "Managers, staff and suppliers, by email" },
  {
    id: "opening",
    title: "Opening stock and dues",
    hint: "Goods on your shelves and money shops already owe",
  },
];

export const inviteRoleLabels: Record<TInviteRole, string> = {
  manager: "Warehouse manager",
  staff: "Warehouse staff",
  supplier: "Supplier",
};

export const emptyWarehouse: TWarehouseDraft = {
  name: "",
  code: "",
  address: "",
  zones: "4",
  racksPerZone: "11",
  shelvesPerRack: "12",
};

// Zones are named with one letter, so there can be 26. Racks and shelves have two digits.
const maxZones = 26;
const maxPerLevel = 99;

export function checkCompany(draft: TCompanyDraft): TErrors<TCompanyDraft> {
  const errors: TErrors<TCompanyDraft> = {};
  if (!draft.name.trim()) errors.name = "Enter the name of your company.";
  if (!draft.wantsDemoData) errors.wantsDemoData = "Choose yes or no.";
  return errors;
}

export function checkWarehouse(draft: TWarehouseDraft): TErrors<TWarehouseDraft> {
  const errors: TErrors<TWarehouseDraft> = {};
  if (!draft.name.trim()) errors.name = "Enter a name for the warehouse.";
  if (!/^[A-Z0-9]{2,5}$/.test(draft.code)) errors.code = "Use 2 to 5 letters or numbers.";
  if (!draft.address.trim()) errors.address = "Enter the address.";
  if (!isCount(draft.zones, maxZones)) errors.zones = `Enter 1 to ${maxZones}.`;
  if (!isCount(draft.racksPerZone, maxPerLevel)) errors.racksPerZone = `Enter 1 to ${maxPerLevel}.`;
  if (!isCount(draft.shelvesPerRack, maxPerLevel)) {
    errors.shelvesPerRack = `Enter 1 to ${maxPerLevel}.`;
  }
  return errors;
}

// Null while one of the three numbers cannot be used.
export function getShelfPreview(draft: TWarehouseDraft) {
  const { zones, racksPerZone, shelvesPerRack } = checkWarehouse(draft);
  if (zones || racksPerZone || shelvesPerRack) return null;
  const racks = Number(draft.racksPerZone);
  const shelves = Number(draft.shelvesPerRack);
  const rack = Math.min(3, racks);
  const shelf = Math.min(12, shelves);
  return {
    total: Number(draft.zones) * racks * shelves,
    code: `A-${rack}-${String(shelf).padStart(2, "0")}`,
    explanation: `zone A, rack ${rack}, shelf ${shelf}`,
  };
}

// Messages by row key. Empty rows are ignored: inviting nobody is the same as skipping.
export function checkInvites(invites: TInviteDraft[]): Record<number, string> {
  const errors: Record<number, string> = {};
  const seen = new Set<string>();
  for (const invite of invites) {
    const email = invite.email.trim().toLowerCase();
    if (!email) continue;
    if (!isEmail(email)) errors[invite.key] = "Enter a valid email address.";
    else if (seen.has(email)) errors[invite.key] = "This email is already in the list.";
    seen.add(email);
  }
  return errors;
}

export function getFilledInvites(invites: TInviteDraft[]) {
  return invites.filter((invite) => invite.email.trim());
}

function isCount(raw: string, max: number) {
  return isWholeNumberAtLeast(raw, 1) && Number(raw) <= max;
}
