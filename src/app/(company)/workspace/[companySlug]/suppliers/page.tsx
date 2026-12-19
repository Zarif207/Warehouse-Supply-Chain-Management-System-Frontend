import { SuppliersHomeLayout } from "@/modules/company/suppliers/SuppliersHomeLayout";

export default function SuppliersPage(props: PageProps<"/workspace/[companySlug]/suppliers">) {
  const { params } = props;
  return <SuppliersHomeLayout params={params} />;
}
