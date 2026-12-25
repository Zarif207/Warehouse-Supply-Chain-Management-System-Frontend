import { ShopsHomeLayout } from "@/modules/company/customers/ShopsHomeLayout";

export default function CustomersPage(props: PageProps<"/workspace/[companySlug]/customers">) {
  const { params } = props;
  return <ShopsHomeLayout params={params} />;
}
