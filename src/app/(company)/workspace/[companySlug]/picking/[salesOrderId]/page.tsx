import { PickOrderHomeLayout } from "@/modules/company/picking/PickOrderHomeLayout";

export default function PickOrderPage(
  props: PageProps<"/workspace/[companySlug]/picking/[salesOrderId]">,
) {
  const { params } = props;
  return <PickOrderHomeLayout params={params} />;
}
