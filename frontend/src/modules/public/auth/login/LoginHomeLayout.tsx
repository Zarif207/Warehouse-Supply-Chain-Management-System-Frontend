
import { AuthLayout } from "@/modules/public/auth/components/AuthLayout";
import { LoginSection } from "@/modules/public/auth/login/sections/LoginSection";

export function LoginHomeLayout() {
  return (
    <AuthLayout>
      <LoginSection />
    </AuthLayout>
  );
}
