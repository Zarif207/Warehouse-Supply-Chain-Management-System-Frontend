export type TPlanUsage = {
  planName: string;
  warehousesUsed: number;
  warehousesLimit: number;
  usersUsed: number;
  usersLimit: number;
};

// TEMPORARY demo numbers: `GET /me` does not carry plan usage. Replace with `GET /subscription`
// in integrate-workspace-insights-api.
export const placeholderPlanUsage: TPlanUsage = {
  planName: "Business",
  warehousesUsed: 2,
  warehousesLimit: 5,
  usersUsed: 9,
  usersLimit: 30,
};
