import { SettingsHomeLayout } from "@/modules/company/settings/SettingsHomeLayout";

export default function SettingsPage(props: PageProps<"/workspace/[companySlug]/settings">) {
  const { params } = props;
  return <SettingsHomeLayout params={params} />;
}
