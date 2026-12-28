import { ShopArt, type TArtProduct } from "@/components/art/ShopArt";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import type { TPickOrder } from "../picking.types";

export function ShopBox(props: { order: TPickOrder; goods?: TArtProduct[] }) {
  const { order, goods } = props;
  const { shop } = order;
  const address = order.deliveryAddress ?? shop.address ?? shop.area;

  return (
    <Panel className="flex items-center gap-4 p-4">
      <ShopArt className="w-24" awning="text-primary" goods={goods} />
      <div className="flex min-w-0 flex-col text-body-sm text-muted">
        <p className="text-title-sm font-semibold text-ink">{shop.name}</p>
        <p>
          <ShowIf condition={shop.contactPerson !== null}>{shop.contactPerson}, </ShowIf>
          <a href={`tel:${shop.phone}`} className="underline-offset-4 hover:underline">
            {shop.phone}
          </a>
        </p>
        <ShowIf condition={address !== null}>
          <p className="break-words">{address}</p>
        </ShowIf>
      </div>
    </Panel>
  );
}
