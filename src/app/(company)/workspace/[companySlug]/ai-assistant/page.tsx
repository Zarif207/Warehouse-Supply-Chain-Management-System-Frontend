import { AssistantHomeLayout } from "@/modules/company/ai-assistant/AssistantHomeLayout";

type TAssistantPageProps = {
  params: Promise<{ companySlug: string }>;
};

export default function AIAssistantPage(props: TAssistantPageProps) {
  const { params } = props;

  return <AssistantHomeLayout params={params} />;
}
