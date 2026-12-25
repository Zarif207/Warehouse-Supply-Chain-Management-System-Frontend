import { Avatar } from "@/components/Avatar";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import type { TPickOrder } from "../picking.types";

export function ShopBox(props: { order: TPickOrder }) {
  const { order } = props;
  const { shop } = order;
  const address = order.deliveryAddress ?? shop.address ?? shop.area;

  return (
    <Panel className="flex items-center gap-4 p-4">
      <Avatar name={shop.name} className="size-14 bg-info-soft text-title-sm text-info" />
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
