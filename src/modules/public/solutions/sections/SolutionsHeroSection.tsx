"use client";

import { useState } from "react";

export type TSolutionTab = {
  id: string;
  label: string;
  caption: string;
  coldRoomLabel: string;
  statusLabel: string;
};

type TSolutionsHeroSectionProps = {
  tabs: TSolutionTab[];
};

export function SolutionsHeroSection(props: TSolutionsHeroSectionProps) {
  const { tabs } = props;
  const [activeId, setActiveId] = useState(tabs[0]?.id);
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <section aria-labelledby="solutions-title" className="bg-canvas text-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-16 sm:px-6 lg:py-20">
        <p className="flex items-center gap-2 text-caption font-medium text-primary">
          <span aria-hidden className="h-0.5 w-3 bg-primary" />
          Solutions
        </p>

        <h1
          id="solutions-title"
          className="max-w-3xl text-display-xl font-bold tracking-tight sm:text-5xl"
        >
          Every warehouse is different. The mistakes are{" "}
          <span className="relative isolate whitespace-nowrap before:absolute before:inset-x-[-2%] before:bottom-[4%] before:-z-10 before:h-[42%] before:-rotate-1 before:rounded-sm before:bg-primary/20 before:content-['']">
            the same.
          </span>
        </h1>

        <p className="max-w-xl text-body-md text-muted">
          Pick your business and see how StockFlow is set up for it.
        </p>

        <div role="tablist" aria-label="Business type" className="flex flex-wrap gap-3 pt-1">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;

            return (
              <button
                key={tab.id}
                id={`solution-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="solution-panel"
                onClick={() => setActiveId(tab.id)}
                className={
                  isActive
                    ? "rounded-lg border border-primary bg-primary px-4 py-2.5 text-caption font-semibold text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    : "rounded-lg border border-hairline bg-white px-4 py-2.5 text-caption font-medium text-ink transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="solution-panel"
          role="tabpanel"
          aria-labelledby={`solution-tab-${activeTab.id}`}
          className="relative mt-4 flex h-72 items-center justify-center overflow-hidden rounded-3xl border border-hairline bg-sky-100 sm:h-96 lg:h-104"
        >
          <WarehouseScene
            coldRoomLabel={activeTab.coldRoomLabel}
            statusLabel={activeTab.statusLabel}
          />

          <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-caption font-medium shadow-sm">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {activeTab.caption}
          </p>
        </div>
      </div>
    </section>
  );
}

type TWarehouseSceneProps = {
  coldRoomLabel: string;
  statusLabel: string;
};

function WarehouseScene(props: TWarehouseSceneProps) {
  const { coldRoomLabel, statusLabel } = props;

  return (
    <svg
      role="img"
      aria-label="Isometric illustration of a warehouse with a delivery truck at its loading door"
      viewBox="0 0 480 320"
      className="h-full max-h-full w-auto max-w-full p-6 sm:p-8"
    >
      {/* ground */}
      <polygon points="60,215 250,130 420,210 225,300" fill="white" opacity="0.75" />

      {/* trees */}
      {[
        [346, 112],
        [364, 106],
        [382, 100],
      ].map(([x, y]) => (
        <g key={x}>
          <line x1={x} y1={y + 6} x2={x} y2={y + 22} stroke="#5b6b73" strokeWidth="2" />
          <circle cx={x} cy={y} r="9" fill="#4fb67a" />
          <circle cx={x - 2} cy={y - 2} r="4" fill="#7fd6a0" />
        </g>
      ))}

      {/* side wall */}
      <polygon points="100,130 190,170 190,232 100,192" fill="#d9d3cb" />
      {/* front wall */}
      <polygon points="190,170 300,120 300,182 190,232" fill="#ece7df" />
      {/* roof */}
      <polygon points="92,128 212,72 312,118 190,176" fill="#7fb2e5" />
      <g stroke="#a9cdf0" strokeWidth="1.2">
        <line x1="116" y1="117" x2="214" y2="162" />
        <line x1="140" y1="106" x2="238" y2="151" />
        <line x1="164" y1="95" x2="262" y2="140" />
        <line x1="188" y1="84" x2="286" y2="129" />
      </g>

      {/* roof status tag */}
      <g>
        <rect x="170" y="113" width="84" height="14" rx="7" fill="white" />
        <circle cx="179" cy="120" r="2.5" fill="#4fb67a" />
        <text x="215" y="123" textAnchor="middle" fontSize="7" fontWeight="600" fill="#2b3a42">
          {statusLabel}
        </text>
      </g>

      {/* front wall sign + door (skewed to follow the wall) */}
      <g transform="translate(190 170) skewY(-24.4)">
        <rect x="14" y="10" width="76" height="11" rx="2" fill="#2f6bd6" />
        <text x="52" y="18.2" textAnchor="middle" fontSize="6" fontWeight="700" fill="white">
          {coldRoomLabel}
        </text>
        <rect x="26" y="30" width="34" height="40" fill="#44586b" />
        <rect x="26" y="30" width="34" height="5" fill="#33465a" />
      </g>

      {/* truck (side view skewed to follow the ground plane) */}
      <g transform="translate(228 196) skewY(24.4) scale(0.8)">
        <rect x="0" y="0" width="92" height="38" rx="3" fill="#f6f2ea" />
        <rect x="0" y="30" width="92" height="8" fill="#d9d3cb" />
        <rect x="94" y="12" width="40" height="26" rx="4" fill="#2f6bd6" />
        <rect x="118" y="16" width="14" height="10" rx="2" fill="#cfe3fa" />
        <circle cx="22" cy="40" r="7" fill="#26323a" />
        <circle cx="72" cy="40" r="7" fill="#26323a" />
        <circle cx="116" cy="40" r="7" fill="#26323a" />
      </g>
    </svg>
  );
}
