import { SolutionsHomeLayout } from "@/modules/public/solutions/SolutionsHomeLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions | StockFlow",
  description: "Two simple plans for warehouses and distributors, with a free trial.",
};

export default function PricingPage() {
  return <SolutionsHomeLayout />;
}
