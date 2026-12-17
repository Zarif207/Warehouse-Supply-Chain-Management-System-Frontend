import { DispatchHomeLayout } from "@/modules/company/dispatch/DispatchHomeLayout";

export default function DispatchPage(props: PageProps<"/workspace/[companySlug]/dispatch">) {
  const { params } = props;
  return <DispatchHomeLayout params={params} />;
}
