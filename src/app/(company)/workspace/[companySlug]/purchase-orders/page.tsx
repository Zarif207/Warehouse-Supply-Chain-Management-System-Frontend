import { PurchaseOrdersHomeLayout } from "@/modules/company/purchase-orders/PurchaseOrdersHomeLayout";

export default function PurchaseOrdersPage(
  props: PageProps<"/workspace/[companySlug]/purchase-orders">,
) {
  const { params } = props;
  return <PurchaseOrdersHomeLayout params={params} />;
}
