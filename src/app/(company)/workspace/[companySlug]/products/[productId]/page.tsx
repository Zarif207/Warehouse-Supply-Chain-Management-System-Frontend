import { ProductDetailsHomeLayout } from "@/modules/company/products/ProductDetailsHomeLayout";

export default function ProductDetailsPage(
  props: PageProps<"/workspace/[companySlug]/products/[productId]">,
) {
  const { params } = props;
  return <ProductDetailsHomeLayout params={params} />;
}
