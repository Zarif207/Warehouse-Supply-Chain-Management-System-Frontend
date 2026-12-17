export type TPlanId = "starter" | "business";

export type TPlan = {
  id: TPlanId;
  name: string;
  // Monthly price in BDT.
  price: number;
  warehouses: number;
  users: number;
};
