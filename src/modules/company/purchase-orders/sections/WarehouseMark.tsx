import { PackArt, type TPackKind } from "@/components/art/PackArt";

// Drawn goods on the shelves; the order list does not say what is in each truck.
const shelves: TPackKind[][] = [
  ["tin", "box", "bottle", "pouch"],
  ["bottle", "bar", "pouch", "tin"],
];

// The warehouse the trucks drive to, with its shelves (10.1).
export function WarehouseMark(props: { name?: string }) {
  const { name } = props;

  return (
    <div className="flex w-40 flex-col max-lg:hidden" aria-hidden="true">
      <svg viewBox="0 0 160 20" className="w-full fill-ink">
        <path d="M0 20 80 0l80 20z" />
      </svg>
      <div className="flex flex-col gap-1 bg-ink px-3 pb-1">
        <p className="truncate text-center text-caption-sm font-semibold text-on-primary">{name}</p>
        {shelves.map((shelf) => (
          <div
            key={shelf.join()}
            className="flex justify-around rounded-xs bg-canvas py-0.5 text-primary"
          >
            {shelf.map((kind) => (
              <PackArt key={kind} kind={kind} className="size-5" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
