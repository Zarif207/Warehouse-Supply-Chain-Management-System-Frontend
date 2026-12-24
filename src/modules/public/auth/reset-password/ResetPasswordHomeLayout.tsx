import { AuthSplitLayout } from "@/modules/public/auth/components/AuthSplitLayout";
import { ResetPasswordSection } from "@/modules/public/auth/reset-password/sections/ResetPasswordSection";

export function ResetPasswordHomeLayout() {
  return (
    <AuthSplitLayout>
      <ResetPasswordSection />
    </AuthSplitLayout>
  );
}
