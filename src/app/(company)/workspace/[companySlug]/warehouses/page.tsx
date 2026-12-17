import { WarehousesHomeLayout } from "@/modules/company/warehouses/WarehousesHomeLayout";

export default function WarehousesPage(props: PageProps<"/workspace/[companySlug]/warehouses">) {
  const { params } = props;
  return <WarehousesHomeLayout params={params} />;
}
