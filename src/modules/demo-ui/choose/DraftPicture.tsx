import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import { cn } from "@/lib/cn";
import type { TDraftScreen } from "./screens.data";

type TDraftPictureProps = { screen: TDraftScreen; option: number; isLarge?: boolean };

// The drawing, with its phone version beside it when the screen has one.
export function DraftPicture(props: TDraftPictureProps) {
  const { screen, option, isLarge = false } = props;
  const base = `/demo-ui/shots/${screen.id}/${option}`;
  const name = `${screen.name}, option ${option}`;
  return (
    <span className="grid grid-cols-9 gap-2">
      <BaseImage
        src={`${base}/${isLarge ? "large" : "small"}`}
        alt={name}
        sizes="50vw"
        unoptimized
        className={cn(
          "aspect-1806/1128 rounded-sm border border-hairline-soft",
          screen.hasPhone ? "col-span-7" : "col-span-9",
        )}
      />
      {screen.hasPhone ? (
        <BaseImage
          src={`${base}/phone`}
          alt={`${name}, on a phone`}
          sizes="12vw"
          unoptimized
          className="col-span-2 aspect-884/1914 rounded-sm border border-hairline-soft"
        />
      ) : null}
    </span>
  );
}
