import { PackOrderHomeLayout } from "@/modules/company/picking/PackOrderHomeLayout";

export default function PackOrderPage(
  props: PageProps<"/workspace/[companySlug]/picking/[salesOrderId]/pack">,
) {
  const { params } = props;
  return <PackOrderHomeLayout params={params} />;
}
