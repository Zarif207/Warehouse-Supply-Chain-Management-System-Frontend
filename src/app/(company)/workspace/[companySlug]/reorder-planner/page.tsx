import { ReorderPlannerHomeLayout } from "@/modules/company/reorder-planner/ReorderPlannerHomeLayout";

export default function ReorderPlannerPage(
  props: PageProps<"/workspace/[companySlug]/reorder-planner">,
) {
  const { params } = props;
  return <ReorderPlannerHomeLayout params={params} />;
}
