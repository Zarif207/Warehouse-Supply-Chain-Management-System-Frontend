export type TStepId = "company" | "warehouse" | "team" | "opening";

export type TCompanyDraft = { name: string; wantsDemoData: "" | "yes" | "no" };

export type TWarehouseDraft = {
  name: string;
  code: string;
  address: string;
  zones: string;
  racksPerZone: string;
  shelvesPerRack: string;
};

export type TInviteRole = "manager" | "staff" | "supplier";

export type TInviteDraft = { key: number; email: string; role: TInviteRole };

export type TErrors<TDraft> = Partial<Record<keyof TDraft, string>>;

// "skipped" steps can still be opened and filled in later.
export type TStepResult = "saved" | "skipped";
