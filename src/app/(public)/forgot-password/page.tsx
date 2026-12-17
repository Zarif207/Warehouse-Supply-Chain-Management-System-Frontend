import type { Metadata } from "next";
import { ForgotPasswordHomeLayout } from "@/modules/public/auth/forgot-password/ForgotPasswordHomeLayout";

export const metadata: Metadata = {
  title: "Password recovery | StockFlow",
  description: "Recover access to your StockFlow account.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordHomeLayout />;
}
