import { OnboardingHomeLayout } from "@/modules/company/onboarding/OnboardingHomeLayout";

export default function OnboardingPage(props: PageProps<"/workspace/[companySlug]/onboarding">) {
  const { params } = props;
  return <OnboardingHomeLayout params={params} />;
}
