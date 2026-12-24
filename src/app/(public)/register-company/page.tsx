import type { Metadata } from "next";
import { RegisterCompanyHomeLayout } from "@/modules/public/auth/register-company/RegisterCompanyHomeLayout";

export const metadata: Metadata = {
  title: "Create organization | StockFlow",
  description: "Create your StockFlow company workspace and set up your first warehouse.",
};

export default function RegisterCompanyPage() {
  return <RegisterCompanyHomeLayout />;
}
