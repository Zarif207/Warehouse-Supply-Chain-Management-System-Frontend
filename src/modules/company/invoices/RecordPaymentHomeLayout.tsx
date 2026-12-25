"use client";

import { useRouter } from "next/navigation";
import { Suspense, use } from "react";
import { ShopDetailsHomeLayout } from "@/modules/company/customers/ShopDetailsHomeLayout";
import { RecordPaymentModal } from "./payment/RecordPaymentModal";

type TRecordPaymentHomeLayoutProps = {
  params: Promise<{ companySlug: string; shopId: string }>;
};

// For the route /customers/{shopId}/payment: the shop's page with the payment dialog open over it.
export function RecordPaymentHomeLayout(props: TRecordPaymentHomeLayoutProps) {
  const { params } = props;

  return (
    <>
      <ShopDetailsHomeLayout params={params} />
      <Suspense fallback={null}>
        <RecordPaymentOverShop params={params} />
      </Suspense>
    </>
  );
}

function RecordPaymentOverShop(props: TRecordPaymentHomeLayoutProps) {
  const { params } = props;
  const { companySlug, shopId } = use(params);
  const router = useRouter();

  return (
    <RecordPaymentModal
      shopId={shopId}
      isOpen
      onClose={() => router.replace(`/workspace/${companySlug}/customers/${shopId}`)}
    />
  );
}
