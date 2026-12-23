export type TPricingPlan = {
  name: string;
  // BDT per company per month
  monthlyPrice: number;
  isPopular: boolean;
  features: string[];
};

export const FREE_TRIAL_DAYS = 30;

// The one place for plan prices. The landing page reads it, and /pricing should too.
export const PRICING_PLANS: TPricingPlan[] = [
  {
    name: "Starter",
    monthlyPrice: 500,
    isPopular: false,
    features: ["1 warehouse", "5 users", "Suppliers are free"],
  },
  {
    name: "Business",
    monthlyPrice: 1500,
    isPopular: true,
    features: ["5 warehouses", "30 users", "Transfers between warehouses"],
  },
];
