import { WarehouseMapHomeLayout } from "@/modules/company/warehouses/WarehouseMapHomeLayout";

export default function WarehouseMapPage(
  props: PageProps<"/workspace/[companySlug]/warehouses/[warehouseId]/map">,
) {
  const { params } = props;
  return <WarehouseMapHomeLayout params={params} />;
}
