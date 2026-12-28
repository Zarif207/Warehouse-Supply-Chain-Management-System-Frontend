import { X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import type { TFailureReason } from "../dispatch.types";

// The drawing on each "why did it not go through" card.
export function ReasonArt(props: { reason: TFailureReason }) {
  const { reason } = props;

  if (reason === "SHOP_CLOSED") return <ShopArt isClosed awning="text-primary" className="w-24" />;
  if (reason === "SHOP_REFUSED") {
    return (
      <span aria-hidden="true" className="relative block">
        <PackArt kind="box" className="size-16 text-pack-rose" />
        <span className="absolute -top-1 -right-3 flex size-6 items-center justify-center rounded-full bg-error-strong text-canvas">
          <X className="size-4" />
        </span>
      </span>
    );
  }

  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="h-16 w-24">
      {reason === "WRONG_ADDRESS" ? (
        <>
          <rect y="44" width="96" height="18" rx="4" className="fill-ink" />
          <path d="M8 53h12M32 53h12M56 53h12M80 53h8" strokeWidth="3" className="stroke-canvas" />
          <path
            d="M48 2c-10 0-17 7-17 16 0 11 17 24 17 24s17-13 17-24c0-9-7-16-17-16z"
            className="fill-primary"
          />
          <circle cx="48" cy="18" r="6" className="fill-canvas" />
        </>
      ) : null}
      {reason === "NO_PAYMENT" ? (
        <>
          <rect x="6" y="10" width="84" height="44" rx="8" className="fill-success/25" />
          <circle cx="48" cy="32" r="13" className="fill-success" />
          <rect x="40" y="30" width="16" height="4" rx="2" className="fill-canvas" />
        </>
      ) : null}
      {reason === "OTHER" ? (
        <>
          <path
            d="M20 6h56a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H44L28 62V50h-8a10 10 0 0 1-10-10V16A10 10 0 0 1 20 6z"
            className="fill-primary/30"
          />
          <g className="fill-primary-text">
            <circle cx="34" cy="28" r="5" />
            <circle cx="48" cy="28" r="5" />
            <circle cx="62" cy="28" r="5" />
          </g>
        </>
      ) : null}
    </svg>
  );
}
