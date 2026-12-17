export type TCompanyPlan = "trial" | "starter" | "business";
export type TCompanyStatus = "active" | "suspended" | "ended";

export type TCompany = {
  id: string;
  name: string;
  ownerName: string;
  ownerEmail: string;
  plan: TCompanyPlan;
  status: TCompanyStatus;
  warehousesUsed: number;
  warehousesLimit: number;
  usersUsed: number;
  usersLimit: number;
  joinedOn: string;
  // Only for companies on the free trial.
  trialEndsOn?: string;
};
