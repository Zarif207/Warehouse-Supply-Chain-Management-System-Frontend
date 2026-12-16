import type { Metadata } from "next";
import { PricingHomeLayout } from "@/modules/public/pricing/PricingHomeLayout";

export const metadata: Metadata = {
  title: "Pricing | StockFlow",
  description: "Two simple plans for warehouses and distributors, with a free trial.",
};

export default function PricingPage() {
  return <PricingHomeLayout />;
}
