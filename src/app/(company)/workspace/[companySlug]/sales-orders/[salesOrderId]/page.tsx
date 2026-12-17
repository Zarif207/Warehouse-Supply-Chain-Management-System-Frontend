import { SalesOrderDetailsHomeLayout } from "@/modules/company/sales-orders/SalesOrderDetailsHomeLayout";

export default function SalesOrderPage(
  props: PageProps<"/workspace/[companySlug]/sales-orders/[salesOrderId]">,
) {
  const { params } = props;
  return <SalesOrderDetailsHomeLayout params={params} />;
}
