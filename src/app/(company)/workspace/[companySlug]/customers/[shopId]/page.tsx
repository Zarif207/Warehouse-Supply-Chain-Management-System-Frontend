import { ShopDetailsHomeLayout } from "@/modules/company/shops/ShopDetailsHomeLayout";

export default function ShopDetailsPage(
  props: PageProps<"/workspace/[companySlug]/customers/[shopId]">,
) {
  const { params } = props;
  return <ShopDetailsHomeLayout params={params} />;
}
