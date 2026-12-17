import type { Metadata } from "next";
import { LoginHomeLayout } from "@/modules/public/auth/login/LoginHomeLayout";

export const metadata: Metadata = {
  title: "Sign in | StockFlow",
  description: "Sign in to your StockFlow company workspace.",
};

export default function LoginPage() {
  return <LoginHomeLayout />;
}
