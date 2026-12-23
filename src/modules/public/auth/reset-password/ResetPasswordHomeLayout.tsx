import { AuthLayout } from "@/modules/public/auth/components/AuthLayout";
import { ResetPasswordSection } from "@/modules/public/auth/reset-password/sections/ResetPasswordSection";

export function ResetPasswordHomeLayout() {
  return (
    <AuthLayout>
      <ResetPasswordSection />
    </AuthLayout>
  );
}
