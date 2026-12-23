import type { Metadata } from "next";
import { ResetPasswordHomeLayout } from "@/modules/public/auth/reset-password/ResetPasswordHomeLayout";

export const metadata: Metadata = {
  title: "Choose a new password | StockFlow",
  description: "Set a new password for your StockFlow account.",
  // The address holds a one-time token, so it must never reach another site.
  referrer: "no-referrer",
};

export default function ResetPasswordPage() {
  return <ResetPasswordHomeLayout />;
}
