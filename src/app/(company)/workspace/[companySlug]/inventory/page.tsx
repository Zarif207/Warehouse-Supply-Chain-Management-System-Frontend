import { InventoryHomeLayout } from "@/modules/company/inventory/InventoryHomeLayout";

export default function InventoryPage(props: PageProps<"/workspace/[companySlug]/inventory">) {
  const { params } = props;
  return <InventoryHomeLayout params={params} />;
}
