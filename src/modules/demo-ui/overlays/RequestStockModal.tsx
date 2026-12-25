"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Input } from "@/components/ui/input";
import { products } from "../demo.data";
import { Choice } from "../kit/Choice";
import { Facts } from "../kit/Facts";

// The housekeeping-front "Create Request" frame, with our goods: choose, check, done.
export function RequestStockButton() {
  const [quantities, setQuantities] = useState<Record<string, string>>({ "MR-5K": "40" });
  return (
    <MultipageModal>
      <Trigger />
      <MultipageModal.Page id="goods" title="Request stock" size="lg">
        <GoodsStep quantities={quantities} onChange={setQuantities} />
      </MultipageModal.Page>
      <MultipageModal.Page id="check" title="Check your request" size="lg">
        <CheckStep quantities={quantities} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function Trigger() {
  const { open } = useMultipageModalSelector();
  return <BaseButton onClick={() => open("goods")}>Request stock</BaseButton>;
}

type TGoodsStepProps = {
  quantities: Record<string, string>;
  onChange: (quantities: Record<string, string>) => void;
};

function GoodsStep(props: TGoodsStepProps) {
  const { quantities, onChange } = props;
  const { goTo } = useMultipageModalSelector();
  const [search, setSearch] = useState("");
  const rows = products.filter((product) =>
    `${product.name} ${product.sku}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const count = Object.keys(quantities).length;

  const toggle = (sku: string) => {
    const { [sku]: current, ...others } = quantities;
    onChange(current === undefined ? { ...quantities, [sku]: "1" } : others);
  };

  return (
    <>
      <MultipageModal.Body className="gap-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search product"
            placeholder="Product or SKU"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-12"
          />
        </div>
        <NoResultFoundWrapper data={rows} title="No product matches">
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {rows.map((product) => {
              const quantity = quantities[product.sku];
              return (
                <li key={product.sku} className="flex min-h-18 items-center gap-4">
                  <Choice
                    type="checkbox"
                    label={product.name}
                    detail={product.sku}
                    checked={quantity !== undefined}
                    onChange={() => toggle(product.sku)}
                    className="flex-1"
                  />
                  <ShowIf condition={quantity !== undefined}>
                    <Input
                      aria-label={`Pieces of ${product.name}`}
                      inputMode="numeric"
                      value={quantity ?? ""}
                      onChange={(event) =>
                        onChange({ ...quantities, [product.sku]: event.target.value })
                      }
                      className="w-24"
                    />
                    <span className="-ml-2 text-body-sm text-muted">pieces</span>
                  </ShowIf>
                </li>
              );
            })}
          </ul>
        </NoResultFoundWrapper>
      </MultipageModal.Body>
      <MultipageModal.Footer className="items-center sm:*:flex-none">
        <BaseButton disabled={count === 0} onClick={() => goTo("check")}>
          Continue
        </BaseButton>
        <p className="text-body-sm text-muted" aria-live="polite">
          {count === 0 ? "Choose at least one product" : `${count} chosen`}
        </p>
      </MultipageModal.Footer>
    </>
  );
}

function CheckStep(props: { quantities: Record<string, string> }) {
  const { goTo } = useMultipageModalSelector();
  const [isSending, setIsSending] = useState(false);
  const chosen = products.filter((product) => props.quantities[product.sku] !== undefined);

  const send = () => {
    setIsSending(true);
    setTimeout(
      () =>
        goTo(MODAL_KEYS.success, {
          title: "Request sent",
          message: "The Dhaka warehouse has it. You get a message when the goods leave.",
        }),
      900,
    );
  };

  return (
    <>
      <MultipageModal.Body>
        <Facts
          items={chosen.map((product) => ({
            term: product.name,
            value: `${props.quantities[product.sku]} pieces`,
          }))}
        />
      </MultipageModal.Body>
      <MultipageModal.Footer className="items-center sm:*:flex-none">
        <BaseButton isLoading={isSending} onClick={send}>
          Send request
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
