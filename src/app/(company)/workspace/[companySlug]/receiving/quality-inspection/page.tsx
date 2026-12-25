import { redirect } from "next/navigation";

// The quality check is a step of counting a delivery, so this old address opens the arrivals.
export default async function QualityInspectionPage(
  props: PageProps<"/workspace/[companySlug]/receiving/quality-inspection">,
) {
  const { params } = props;
  const { companySlug } = await params;
  redirect(`/workspace/${companySlug}/receiving`);
}
