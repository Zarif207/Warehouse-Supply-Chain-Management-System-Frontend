import { HelpHomeLayout } from "@/modules/company/help/HelpHomeLayout";

export default function HelpPage(props: PageProps<"/workspace/[companySlug]/help">) {
  const { params } = props;
  return <HelpHomeLayout params={params} />;
}
