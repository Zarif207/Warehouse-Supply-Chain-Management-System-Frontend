import { InvoiceDetailsHomeLayout } from "@/modules/company/invoices/InvoiceDetailsHomeLayout";

export default function InvoicePage(
  props: PageProps<"/workspace/[companySlug]/invoices/[invoiceId]">,
) {
  const { params } = props;
  return <InvoiceDetailsHomeLayout params={params} />;
}
