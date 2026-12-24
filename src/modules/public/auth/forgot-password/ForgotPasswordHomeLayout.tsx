import { AuthSplitLayout } from "@/modules/public/auth/components/AuthSplitLayout";
import { ForgotPasswordSection } from "@/modules/public/auth/forgot-password/sections/ForgotPasswordSection";

export function ForgotPasswordHomeLayout() {
  return (
    <AuthSplitLayout>
      <ForgotPasswordSection />
    </AuthSplitLayout>
  );
}
