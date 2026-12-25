import { NewPurchaseOrderHomeLayout } from "@/modules/company/purchase-orders/NewPurchaseOrderHomeLayout";

export default function NewPurchaseOrderPage(
  props: PageProps<"/workspace/[companySlug]/purchase-orders/new">,
) {
  const { params } = props;
  return <NewPurchaseOrderHomeLayout params={params} />;
}
