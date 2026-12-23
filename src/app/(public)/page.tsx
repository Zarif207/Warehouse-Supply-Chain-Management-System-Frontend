import type { Metadata } from "next";
import { LandingHomeLayout } from "@/modules/public/landing/LandingHomeLayout";

export const metadata: Metadata = {
  title: "StockFlow | Warehouse and supply chain software",
  description:
    "Purchase orders, receiving, shelves, picking, transfers and delivery in one system. Start with a 30-day free trial, no payment needed.",
};

export default function HomePage() {
  return <LandingHomeLayout />;
}
