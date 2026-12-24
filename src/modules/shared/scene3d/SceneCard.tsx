import { Scene3D } from "./Scene3D";
import type { TSceneName } from "./scenes";

type TSceneCardProps = {
  name: TSceneName;
  label: string;
  caption?: string;
  className?: string;
};

// A framed scene with the caption pill from the design.
export function SceneCard(props: TSceneCardProps) {
  const { name, label, caption, className = "h-75" } = props;

  return (
    <div className="relative w-full overflow-clip rounded-lg border border-hairline-soft bg-linear-to-b from-canvas to-site-wash">
      <Scene3D name={name} label={label} className={className} />
      {caption && (
        <span className="absolute bottom-3.5 left-4 flex items-center gap-2 rounded-full bg-canvas px-3 py-1.5 text-caption-sm font-semibold shadow-float">
          <span className="size-1.5 rounded-full bg-site" aria-hidden="true" />
          {caption}
        </span>
      )}
    </div>
  );
}
