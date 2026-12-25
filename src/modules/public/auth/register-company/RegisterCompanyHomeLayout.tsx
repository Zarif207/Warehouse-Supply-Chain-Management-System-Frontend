import { Suspense } from "react";
import { RegisterFlow } from "./sections/RegisterFlow";
import { SignUpFrame } from "./sections/SignUpFrame";

// Screens 2.1 and 3.1 share the address: a visitor signs up, a signed-in person names a company.
export function RegisterCompanyHomeLayout() {
  return (
    <Suspense fallback={<SignUpFrame />}>
      <RegisterFlow />
    </Suspense>
  );
}
