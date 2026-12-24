import type { Metadata } from "next";
import { VerifyEmailHomeLayout } from "@/modules/public/auth/verify-email/VerifyEmailHomeLayout";

export const metadata: Metadata = {
  title: "Verify your email | StockFlow",
  description: "Confirm your email address to activate your StockFlow account.",
  referrer: "no-referrer",
};

export default function VerifyEmailPage() {
  return <VerifyEmailHomeLayout />;
}
