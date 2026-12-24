import { ReportDetailsHomeLayout } from "@/modules/platform/problem-reports/ReportDetailsHomeLayout";

export default function ProblemReportPage(
  props: PageProps<"/platform/problem-reports/[reportId]">,
) {
  const { params } = props;
  return <ReportDetailsHomeLayout params={params} />;
}
