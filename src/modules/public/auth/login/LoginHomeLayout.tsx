import { AuthSplitLayout } from "@/modules/public/auth/components/AuthSplitLayout";
import { LoginSection } from "@/modules/public/auth/login/sections/LoginSection";

export function LoginHomeLayout() {
  return (
    <AuthSplitLayout>
      <LoginSection />
    </AuthSplitLayout>
  );
}
