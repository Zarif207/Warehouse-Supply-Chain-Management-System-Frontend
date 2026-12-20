import { InvoicesHomeLayout } from "@/modules/company/invoices/InvoicesHomeLayout";

export default function InvoicesPage(props: PageProps<"/workspace/[companySlug]/invoices">) {
  const { params } = props;
  return <InvoicesHomeLayout params={params} />;
}
