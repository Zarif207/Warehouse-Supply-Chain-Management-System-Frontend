
import { AuthLayout } from "@/modules/public/auth/components/AuthLayout";
import { RegisterCompanySection } from "@/modules/public/auth/register-company/sections/RegisterCompanySection";

export function RegisterCompanyHomeLayout() {
  return (
    <AuthLayout>
      <RegisterCompanySection />
    </AuthLayout>
  );
}
