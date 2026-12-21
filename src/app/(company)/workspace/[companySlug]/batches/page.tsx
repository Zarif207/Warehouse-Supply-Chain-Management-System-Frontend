import { BatchesHomeLayout } from "@/modules/company/batches/BatchesHomeLayout";

export default function BatchesPage(props: PageProps<"/workspace/[companySlug]/batches">) {
  const { params } = props;
  return <BatchesHomeLayout params={params} />;
}
