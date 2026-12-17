import { DashboardHomeLayout } from "@/modules/company/dashboard/DashboardHomeLayout";

export default function DashboardPage(props: PageProps<"/workspace/[companySlug]/dashboard">) {
  const { params } = props;
  return <DashboardHomeLayout params={params} />;
}
