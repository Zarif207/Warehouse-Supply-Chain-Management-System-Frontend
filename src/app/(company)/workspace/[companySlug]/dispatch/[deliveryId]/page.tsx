import { CompleteDeliveryHomeLayout } from "@/modules/company/dispatch/CompleteDeliveryHomeLayout";

export default function CompleteDeliveryPage(
  props: PageProps<"/workspace/[companySlug]/dispatch/[deliveryId]">,
) {
  const { params } = props;
  return <CompleteDeliveryHomeLayout params={params} />;
}
