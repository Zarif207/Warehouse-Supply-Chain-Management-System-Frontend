import { AlertsHomeLayout } from "@/modules/company/alerts/AlertsHomeLayout";

export default function AlertsPage(props: PageProps<"/workspace/[companySlug]/alerts">) {
  const { params } = props;
  return <AlertsHomeLayout params={params} />;
}
