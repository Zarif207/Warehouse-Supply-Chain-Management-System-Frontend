import { ActivityHomeLayout } from "@/modules/company/activity/ActivityHomeLayout";

export default function ActivityPage(props: PageProps<"/workspace/[companySlug]/activity">) {
  const { params } = props;
  return <ActivityHomeLayout params={params} />;
}
