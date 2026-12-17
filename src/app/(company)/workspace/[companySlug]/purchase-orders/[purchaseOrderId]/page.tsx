import { PurchaseOrderDetailsHomeLayout } from "@/modules/company/purchase-orders/PurchaseOrderDetailsHomeLayout";

export default function PurchaseOrderPage(
  props: PageProps<"/workspace/[companySlug]/purchase-orders/[purchaseOrderId]">,
) {
  const { params } = props;
  return <PurchaseOrderDetailsHomeLayout params={params} />;
}
