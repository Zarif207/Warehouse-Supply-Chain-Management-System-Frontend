import type { ReactNode } from "react";

export type TPackKind = "box" | "bottle" | "sack" | "tin" | "pouch" | "bar" | "book";

// A small drawn pack in the colour of the text around it, from the locked drawings.
export function PackArt(props: { kind: TPackKind; className?: string }) {
  const { kind, className } = props;
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" className={className}>
      {shapes[kind]}
    </svg>
  );
}

const shapes: Record<TPackKind, ReactNode> = {
  box: (
    <>
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="stroke-muted-soft"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" className="fill-ink" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" className="fill-canvas" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </>
  ),
  bottle: (
    <>
      <rect x="20" y="3" width="8" height="5" rx="1.5" className="fill-body" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" className="fill-ink" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" className="fill-canvas" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </>
  ),
  sack: (
    <>
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        className="fill-ink"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        className="fill-canvas"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" className="fill-canvas" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </>
  ),
  tin: (
    <>
      <path d="M12 12h24v27c0 2.5-5 4.5-12 4.5S12 41.5 12 39z" />
      <path d="M30 14h6v25c0 1.5-2 2.9-6 3.8z" className="fill-ink" opacity=".13" />
      <ellipse cx="24" cy="12" rx="12" ry="4" className="fill-hairline" />
      <ellipse cx="24" cy="12" rx="9" ry="2.6" className="fill-hairline-soft" />
      <path
        d="M12 21c3 2 8 2.8 12 2.8S33 23 36 21v12c-3 2-8 2.8-12 2.8S15 35 12 33z"
        className="fill-canvas"
        opacity=".92"
      />
      <circle cx="24" cy="29.5" r="3.5" />
    </>
  ),
  pouch: (
    <>
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        className="fill-ink"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" className="fill-canvas" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </>
  ),
  bar: (
    <>
      <rect x="5" y="15" width="38" height="20" rx="4" />
      <path d="M5 29h38v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" className="fill-ink" opacity=".13" />
      <rect x="12" y="19" width="24" height="11" rx="5.5" className="fill-canvas" opacity=".92" />
      <rect x="17" y="22" width="14" height="2" rx="1" />
      <rect x="20" y="25.5" width="8" height="1.7" rx=".8" opacity=".6" />
    </>
  ),
  book: (
    <>
      <path d="M14 5h20a2 2 0 0 1 2 2v34a2 2 0 0 1-2 2H14z" />
      <rect x="11" y="5" width="5" height="38" rx="1.5" className="fill-ink" opacity=".28" />
      <rect x="19" y="13" width="13" height="9" rx="1.2" className="fill-canvas" opacity=".92" />
      <rect x="21" y="15.5" width="9" height="1.6" />
      <rect x="21" y="18.3" width="6" height="1.4" opacity=".6" />
    </>
  ),
};
