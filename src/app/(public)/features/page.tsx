import type { Metadata } from "next";
import { FeaturesHomeLayout } from "@/modules/public/features/FeaturesHomeLayout";

export const metadata: Metadata = {
  title: "Features | StockFlow",
  description: "A tour of StockFlow, from the receiving dock to the shop's doorstep.",
};

export default function FeaturesPage() {
  return <FeaturesHomeLayout />;
}
