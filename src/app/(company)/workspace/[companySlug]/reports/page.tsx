import { ReportsHomeLayout } from "@/modules/company/reports/ReportsHomeLayout";

export default function ReportsPage(props: PageProps<"/workspace/[companySlug]/reports">) {
  const { params } = props;
  return <ReportsHomeLayout params={params} />;
}
