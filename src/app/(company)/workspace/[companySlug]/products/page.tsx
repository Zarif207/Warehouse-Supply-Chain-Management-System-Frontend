import { ProductsHomeLayout } from "@/modules/company/products/ProductsHomeLayout";

export default function ProductsPage(props: PageProps<"/workspace/[companySlug]/products">) {
  const { params } = props;
  return <ProductsHomeLayout params={params} />;
}
