import { PortalOrderDetailsHomeLayout } from "@/modules/supplier-portal/purchase-orders/PortalOrderDetailsHomeLayout";

export default function PortalOrderDetailsPage(
  props: PageProps<"/portal/purchase-orders/[purchaseOrderId]">,
) {
  const { params } = props;
  return <PortalOrderDetailsHomeLayout params={params} />;
}
