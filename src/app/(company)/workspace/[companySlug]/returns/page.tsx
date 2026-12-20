import { ReturnsHomeLayout } from "@/modules/company/returns/ReturnsHomeLayout";

export default function ReturnsPage(props: PageProps<"/workspace/[companySlug]/returns">) {
  const { params } = props;
  return <ReturnsHomeLayout params={params} />;
}
