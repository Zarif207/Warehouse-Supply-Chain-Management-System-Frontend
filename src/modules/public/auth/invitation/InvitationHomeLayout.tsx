import { AuthLayout } from "@/modules/public/auth/components/AuthLayout";
import { InvitationSection } from "@/modules/public/auth/invitation/sections/InvitationSection";

export function InvitationHomeLayout() {
  return (
    <AuthLayout>
      <InvitationSection />
    </AuthLayout>
  );
}
