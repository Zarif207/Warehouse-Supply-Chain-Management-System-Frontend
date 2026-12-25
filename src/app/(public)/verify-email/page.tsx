import type { Metadata } from "next";
import { VerifyEmailHomeLayout } from "@/modules/public/auth/verify-email/VerifyEmailHomeLayout";

export const metadata: Metadata = {
  title: "Confirm your email | StockFlow",
  robots: { index: false, follow: false },
};

export default function VerifyEmailPage() {
  return <VerifyEmailHomeLayout />;
}
