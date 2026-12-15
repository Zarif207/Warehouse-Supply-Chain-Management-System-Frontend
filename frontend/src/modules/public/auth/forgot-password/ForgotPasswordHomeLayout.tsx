
import { AuthLayout } from "@/modules/public/auth/components/AuthLayout";
import { ForgotPasswordSection } from "@/modules/public/auth/forgot-password/sections/ForgotPasswordSection";

export function ForgotPasswordHomeLayout() {
  return (
    <AuthLayout>
      <ForgotPasswordSection />
    </AuthLayout>
  );
}
