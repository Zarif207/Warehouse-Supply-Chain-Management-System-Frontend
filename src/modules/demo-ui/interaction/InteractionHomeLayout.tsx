"use client";

import { MonitorSmartphone } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Input } from "@/components/ui/input";
import { Choice } from "../kit/Choice";
import { FilterChip } from "../kit/FilterChip";
import { PageHeading } from "../kit/Headings";
import { SegmentedControl } from "../kit/Tabs";
import { Example, Specimen } from "../lab/Specimen";
import { InviteButton } from "../screens/overlays/InviteModal";
import { AddProductButton } from "../screens/overlays/ProductDrawer";

export function InteractionHomeLayout() {
  return (
    <>
      <PageHeading title="Interaction" />
      <StateSpecimen />
      <KeyboardSpecimen />
      <MotionSpecimen />
      <WidthSpecimen />
    </>
  );
}

function StateSpecimen() {
  const [isOn, setIsOn] = useState(false);
  return (
    <Specimen
      ids={["I1", "I5"]}
      title="Every control answers"
      rule="Point at it and it changes, press it and it darkens, reach it with Tab and it gets a dark ring. Nothing you can press is smaller than 32 pixels, and the main ones are 48."
    >
      <div className="flex flex-wrap items-center gap-4">
        <BaseButton>Main 48</BaseButton>
        <BaseButton variant="soft">Second 48</BaseButton>
        <BaseButton variant="soft" size="sm">
          Small 40
        </BaseButton>
        <FilterChip isOn={isOn} onClick={() => setIsOn(!isOn)}>
          Filter 40
        </FilterChip>
        <Input aria-label="Example field" placeholder="Field 48" className="w-40" />
        <Choice type="checkbox" label="Tick 40" />
      </div>
    </Specimen>
  );
}

const keys = [
  { key: "Tab", what: "Next control. In a modal it stays inside the modal." },
  { key: "Enter", what: "Presses the button, or sends the form you are in." },
  { key: "Arrow keys", what: "Move inside tabs, options, menus, lists and the calendar." },
  { key: "Escape", what: "Closes the topmost layer only. In a flow it goes one step back." },
];

function KeyboardSpecimen() {
  return (
    <Specimen
      ids={["I2"]}
      title="Keyboard and focus"
      rule="Everything works without a mouse. A modal takes the focus, a new step reads out its title, and closing returns you to the button you came from."
    >
      <dl className="flex flex-col divide-y divide-hairline-soft">
        {keys.map((item) => (
          <div key={item.key} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
            <dt className="w-32 text-title-md">{item.key}</dt>
            <dd className="text-body-md text-muted">{item.what}</dd>
          </div>
        ))}
      </dl>
    </Specimen>
  );
}

function MotionSpecimen() {
  return (
    <Specimen
      ids={["I3"]}
      title="Movement"
      rule="It shows where something came from and never makes you wait: colours 150 ms, steps 250, drawers 300. With “reduce motion” on, things only fade."
    >
      <div className="flex flex-wrap gap-3">
        <InviteButton variant="soft" />
        <AddProductButton />
      </div>
    </Specimen>
  );
}

const widths = { phone: "max-w-93.75", tablet: "max-w-3xl", full: "max-w-full" };

function WidthSpecimen() {
  const [isShown, setIsShown] = useState(false);
  const [width, setWidth] = useState<keyof typeof widths>("phone");
  return (
    <Specimen
      ids={["I4"]}
      title="Phone, tablet, desktop"
      rule="Nothing scrolls sideways except tabs and wide tables. On a phone, actions go under the title, and buttons in a modal stack with the main one on top."
    >
      {isShown ? (
        <Example title="Live page" className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            <SegmentedControl
              label="Width"
              value={width}
              onChange={setWidth}
              options={[
                { value: "phone", label: "Phone" },
                { value: "tablet", label: "Tablet" },
                { value: "full", label: "Full" },
              ]}
            />
          </div>
          <iframe
            title="Live demo page"
            src="/demo-ui"
            className={`h-160 w-full rounded-md border border-hairline ${widths[width]}`}
          />
        </Example>
      ) : (
        <div>
          <BaseButton variant="soft" onClick={() => setIsShown(true)}>
            <MonitorSmartphone aria-hidden="true" />
            See it on a phone
          </BaseButton>
        </div>
      )}
    </Specimen>
  );
}
