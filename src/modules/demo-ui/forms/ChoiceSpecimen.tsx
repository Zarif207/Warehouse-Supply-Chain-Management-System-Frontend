"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Choice, Switch } from "../kit/Choice";
import { Specimen } from "../lab/Specimen";

export function ChoiceSpecimen() {
  const [isOn, setIsOn] = useState(true);
  return (
    <Specimen
      ids={["E5"]}
      title="Ticks, options and switches"
      rule="A box around an option only when it needs explaining. A switch works at once; anything that waits for Save is a tick box."
    >
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-3">
        <fieldset className="flex flex-col gap-1">
          <legend className="pb-2 text-title-md">This person can</legend>
          <Choice type="checkbox" defaultChecked label="Receive goods" />
          <Choice type="checkbox" defaultChecked label="Count stock" />
          <Choice type="checkbox" label="Take orders from shops" />
          <Choice type="checkbox" disabled label="Approve orders" detail="Managers only" />
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="pb-2 text-title-md">When goods are missing</legend>
          <Choice
            isBoxed
            type="radio"
            name="missing"
            defaultChecked
            label="Wait for the rest"
            detail="The order stays open"
          />
          <Choice
            isBoxed
            type="radio"
            name="missing"
            label="Close the order"
            detail="You pay only for what came"
          />
        </fieldset>
        <div className="flex flex-col gap-1">
          <p className="pb-2 text-title-md">Alerts</p>
          <Switch
            label="Tell me when stock runs low"
            checked={isOn}
            onChange={(event) => {
              setIsOn(event.target.checked);
              toast.success(event.target.checked ? "Low stock alerts on" : "Low stock alerts off");
            }}
          />
          <Switch label="Daily summary by email" />
        </div>
      </div>
    </Specimen>
  );
}
