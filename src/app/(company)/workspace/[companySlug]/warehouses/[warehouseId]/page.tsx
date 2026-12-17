import { WarehouseDetailsHomeLayout } from "@/modules/company/warehouses/WarehouseDetailsHomeLayout";

export default function WarehousePage(
  props: PageProps<"/workspace/[companySlug]/warehouses/[warehouseId]">,
) {
  const { params } = props;
  return <WarehouseDetailsHomeLayout params={params} />;
}
