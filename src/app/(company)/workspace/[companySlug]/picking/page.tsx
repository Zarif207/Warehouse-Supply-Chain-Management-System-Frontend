import { PickingHomeLayout } from "@/modules/company/picking/PickingHomeLayout";

export default function PickingPage(props: PageProps<"/workspace/[companySlug]/picking">) {
  const { params } = props;
  return <PickingHomeLayout params={params} />;
}
