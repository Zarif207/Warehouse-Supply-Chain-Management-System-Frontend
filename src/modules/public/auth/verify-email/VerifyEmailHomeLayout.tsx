import { AuthSplitLayout } from "@/modules/public/auth/components/AuthSplitLayout";
import { VerifyEmailSection } from "@/modules/public/auth/verify-email/sections/VerifyEmailSection";

export function VerifyEmailHomeLayout() {
  return (
    <AuthSplitLayout>
      <VerifyEmailSection />
    </AuthSplitLayout>
  );
}
