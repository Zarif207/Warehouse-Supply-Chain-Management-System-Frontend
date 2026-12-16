export type TPublicPlan = {
  id: "starter" | "business";
  name: string;
  // Monthly price in BDT.
  price: number;
  warehouses: number;
  users: number;
};
