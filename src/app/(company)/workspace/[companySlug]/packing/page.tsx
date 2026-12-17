import { redirect } from "next/navigation";

// Picking and packing share one screen, so the packing route opens it.
export default async function PackingPage(props: PageProps<"/workspace/[companySlug]/packing">) {
  const { params } = props;
  const { companySlug } = await params;
  redirect(`/workspace/${companySlug}/picking`);
}
