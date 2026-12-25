import { NewSalesOrderHomeLayout } from "@/modules/company/sales-orders/NewSalesOrderHomeLayout";

export default function NewSalesOrderPage(
  props: PageProps<"/workspace/[companySlug]/sales-orders/new">,
) {
  const { params } = props;
  return <NewSalesOrderHomeLayout params={params} />;
}
