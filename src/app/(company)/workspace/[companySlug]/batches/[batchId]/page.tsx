import { BatchDetailsHomeLayout } from "@/modules/company/batches/BatchDetailsHomeLayout";

export default function BatchDetailsPage(
  props: PageProps<"/workspace/[companySlug]/batches/[batchId]">,
) {
  const { params } = props;
  return <BatchDetailsHomeLayout params={params} />;
}
