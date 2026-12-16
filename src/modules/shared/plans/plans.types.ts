export type TPublicPlan = {
  id: "starter" | "business";
  name: string;
  // Monthly price in BDT.
  price: number;
  warehouses: number;
  users: number;
  blurb: string;
  highlights: string[];
  // The plan most teams pick; the card gets a badge and a strong border.
  popular: boolean;
};
