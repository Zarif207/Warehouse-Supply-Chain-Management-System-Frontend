import { SupplierDetailsHomeLayout } from "@/modules/company/suppliers/SupplierDetailsHomeLayout";

export default function SupplierDetailsPage(
  props: PageProps<"/workspace/[companySlug]/suppliers/[supplierId]">,
) {
  const { params } = props;
  return <SupplierDetailsHomeLayout params={params} />;
}
