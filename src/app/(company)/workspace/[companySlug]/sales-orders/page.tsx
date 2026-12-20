import { SalesOrdersHomeLayout } from "@/modules/company/sales-orders/SalesOrdersHomeLayout";

export default function SalesOrdersPage(props: PageProps<"/workspace/[companySlug]/sales-orders">) {
  const { params } = props;
  return <SalesOrdersHomeLayout params={params} />;
}
