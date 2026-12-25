"use client";

import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import {
  createRack,
  createShelves,
  createWarehouse,
  createZone,
} from "@/modules/company/warehouses/services/warehouses.service";
import type { TWarehouseFormValues } from "@/modules/company/warehouses/warehouses.types";
import type { TWarehouseSize } from "./warehouse-sizes";

type TMade = {
  warehouseId: string | null;
  zones: Map<string, string>;
  racks: Map<string, { id: string; hasShelves: boolean }>;
};

// Makes the warehouse, then its zones, racks and shelves, one call after another. What was made is
// kept, so "Finish the rest" goes on where a failure stopped.
export function useWarehouseSetup() {
  const made = useRef<TMade>({ warehouseId: null, zones: new Map(), racks: new Map() });
  const [hasWarehouse, setHasWarehouse] = useState(false);
  const [finished, setFinished] = useState<string[]>([]);

  const run = useMutation({
    meta: { showsErrorInPlace: true },
    mutationFn: async (input: { values: TWarehouseFormValues; size: TWarehouseSize }) => {
      const state = made.current;
      const tick = (label: string) =>
        setFinished((current) => (current.includes(label) ? current : [...current, label]));

      if (!state.warehouseId) {
        state.warehouseId = (await createWarehouse(input.values)).id;
        setHasWarehouse(true);
      }
      tick(`Warehouse ${input.values.name}, with RCV and Q-01`);

      for (const [zoneIndex, plan] of input.size.zones.entries()) {
        const zoneId =
          state.zones.get(plan.letter) ?? (await createZone(state.warehouseId, plan.name)).id;
        state.zones.set(plan.letter, zoneId);

        for (let index = 0; index < plan.racks; index += 1) {
          const code = `${plan.letter}-${String(index + 1).padStart(2, "0")}`;
          let rack = state.racks.get(code);
          if (!rack) {
            const created = await createRack(zoneId, { code, gridX: index, gridY: zoneIndex });
            rack = { id: created.id, hasShelves: false };
            state.racks.set(code, rack);
          }
          if (!rack.hasShelves) {
            await createShelves(rack.id, plan.shelves);
            rack.hasShelves = true;
          }
          tick(`Rack ${code}, ${plan.shelves} shelves`);
        }
      }
    },
  });

  return { run, hasWarehouse, finished };
}
