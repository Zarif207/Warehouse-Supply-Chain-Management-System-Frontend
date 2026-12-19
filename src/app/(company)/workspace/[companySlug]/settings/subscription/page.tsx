import { SubscriptionHomeLayout } from "@/modules/company/settings/subscription/SubscriptionHomeLayout";

export default function SubscriptionPage(
  props: PageProps<"/workspace/[companySlug]/settings/subscription">,
) {
  const { params } = props;
  return <SubscriptionHomeLayout params={params} />;
}
