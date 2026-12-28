import { ProductStockHomeLayout } from "@/modules/company/inventory/ProductStockHomeLayout";

export default function ProductStockPage(
  props: PageProps<"/workspace/[companySlug]/inventory/[productId]">,
) {
  return <ProductStockHomeLayout params={props.params} />;
}
