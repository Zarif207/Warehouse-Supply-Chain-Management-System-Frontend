import type { Metadata } from "next";
import { RegisterCompanyHomeLayout } from "@/modules/public/auth/register-company/RegisterCompanyHomeLayout";

export const metadata: Metadata = {
  title: "Create a company account | StockFlow",
  description: "Create your StockFlow company workspace.",
};

export default function RegisterCompanyPage() {
  return <RegisterCompanyHomeLayout />;
}
