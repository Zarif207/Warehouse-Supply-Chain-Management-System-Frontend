import { ReceivingHomeLayout } from "@/modules/company/receiving/ReceivingHomeLayout";

export default function ReceivingPage(props: PageProps<"/workspace/[companySlug]/receiving">) {
  const { params } = props;
  return <ReceivingHomeLayout params={params} />;
}
