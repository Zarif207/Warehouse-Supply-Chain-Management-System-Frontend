import { PutawayHomeLayout } from "@/modules/company/receiving/putaway/PutawayHomeLayout";

export default function PutawayPage(
  props: PageProps<"/workspace/[companySlug]/receiving/putaway">,
) {
  const { params } = props;
  return <PutawayHomeLayout params={params} />;
}
