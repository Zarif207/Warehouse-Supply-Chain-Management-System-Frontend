import { AssistantHomeLayout } from "@/modules/company/ai-assistant/AssistantHomeLayout";

export default function AssistantPage(props: PageProps<"/workspace/[companySlug]/ai-assistant">) {
  const { params } = props;
  return <AssistantHomeLayout params={params} />;
}
