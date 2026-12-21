import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SceneCard } from "@/modules/shared/scene3d/SceneCard";
import type { TSceneName } from "@/modules/shared/scene3d/scenes";
import { Eyebrow } from "@/modules/shared/site/Eyebrow";

type TTourStopProps = {
  id: string;
  kicker: string;
  title: ReactNode;
  text: string;
  points?: string[];
  scene?: { name: TSceneName; label: string; caption: string };
  // The picture next to the text.
  children: ReactNode;
  // Puts the text on the right on wide screens.
  reverse?: boolean;
  tinted?: boolean;
};

export function TourStop(props: TTourStopProps) {
  const { id, kicker, title, text, points, scene, children, reverse, tinted } = props;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-6 py-20", tinted && "bg-surface-soft")}
    >
      <div className="mx-auto grid max-w-310 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          {scene && <SceneCard {...scene} />}
          <Eyebrow>{kicker}</Eyebrow>
          <h2 id={`${id}-heading`} className="text-section">
            {title}
          </h2>
          <p className="text-lead text-muted">{text}</p>
          {points && (
            <ul className="flex flex-col gap-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-site" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={cn("min-w-0", reverse && "lg:order-first")}>{children}</div>
      </div>
    </section>
  );
}
