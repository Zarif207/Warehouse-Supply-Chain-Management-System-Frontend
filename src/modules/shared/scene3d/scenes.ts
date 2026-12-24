import type * as THREE from "three";
import { box, carton, group, loop, paint, rack, swing, truck, warehouse } from "./parts";

export type TSceneName =
  "hero" | "journey" | "dock" | "racks" | "pack" | "transfer" | "tiers" | "deliver";

export type TScene = {
  // Half of the visible height in world units.
  zoom: number;
  // time is in seconds; progress is how far the scene has scrolled through the viewport (0 to 1).
  update: (time: number, progress: number) => void;
};

type TBuild = (root: THREE.Group) => TScene;

function conveyor(root: THREE.Group, from: number, to: number, z: number) {
  const length = to - from;
  root.add(box([length, 0.35, 1], paint.ink, [from + length / 2, 0.35, z]));
  const boxes = [0, 1, 2, 3].map((index) =>
    carton([from, 0.52, z], 0.55, index ? paint.card : paint.cardLight),
  );
  root.add(...boxes);
  return (time: number) => {
    boxes.forEach((item, index) => {
      item.position.x = from + length * loop(time, 7, index * 1.75);
    });
  };
}

const hero: TBuild = (root) => {
  root.add(box([16, 0.3, 11], paint.road, [0, -0.15, 0]));
  root.add(rack([-3.6, 0, -3.4]), rack([1, 0, -3.4]), rack([-3.6, 0, -0.9]));
  const move = conveyor(root, -2, 4.5, 1.2);
  const inbound = truck([-6, 0, 3.6]);
  const van = truck([5, 0, 3.6], paint.amber, 1.6);
  const picker = group(
    [0, 0, -0.9],
    box([0.7, 0.5, 0.9], paint.amber, [0, 0.35, 0]),
    carton([0, 0.6, 0], 0.5),
  );
  root.add(inbound, van, picker);
  return {
    zoom: 6.2,
    update: (time) => {
      move(time);
      inbound.position.x = -9 + 5 * swing(time, 9);
      van.position.x = 2.5 + 7 * loop(time, 8);
      picker.position.x = -0.5 + 4 * swing(time, 6);
    },
  };
};

const journey: TBuild = (root) => {
  root.add(
    box([10, 0.2, 9], paint.water, [-11, -0.3, 0]),
    box([22, 0.3, 9], paint.grass, [5, -0.15, 0]),
    box([22, 0.08, 1.8], paint.road, [5, 0.04, 2]),
    box([5, 1, 2], paint.ink, [-11, 0.3, -0.5]),
    box([1.2, 1.2, 1.6], paint.white, [-12.8, 1.3, -0.5]),
    box([0.3, 5, 0.3], paint.red, [-7, 2.5, -1.5]),
    box([5, 0.3, 0.3], paint.red, [-7.8, 5, -1.5]),
    warehouse([1, 0, -1.5], 1.3),
    warehouse([10, 0, -1.8], 0.7),
    group(
      [14, 0, -1.6],
      box([1.6, 1.3, 1.6], paint.card, [0, 0.65, 0]),
      box([1.9, 0.3, 1.9], paint.darkRed, [0, 1.45, 0]),
    ),
  );
  const load = group([-9.6, 3.8, -0.5], box([1.8, 0.9, 0.9], paint.amber));
  const lorry = truck([-7, 0, 2]);
  const van = truck([2, 0, 2], paint.amber, 1.4);
  root.add(load, lorry, van);
  return {
    zoom: 7.6,
    update: (time, progress) => {
      const lift = Math.min(progress / 0.25, 1);
      load.position.set(
        -9.6 + 2.4 * lift,
        4.4 - 2.6 * lift + 0.08 * Math.sin(time * 2),
        -0.5 + 2.5 * lift,
      );
      load.visible = progress < 0.3;
      const drive = Math.min(Math.max((progress - 0.25) / 0.35, 0), 1);
      lorry.position.x = -7 + 6.5 * drive;
      const deliver = Math.min(Math.max((progress - 0.6) / 0.35, 0), 1);
      van.position.x = 3 + 10 * deliver;
      van.visible = progress > 0.55;
    },
  };
};

const dock: TBuild = (root) => {
  root.add(
    box([11, 0.3, 7], paint.floor, [0, -0.15, 0]),
    box([0.3, 3, 7], paint.white, [-5, 1.5, 0]),
  );
  root.add(box([0.1, 2.2, 2.4], paint.ink, [-4.8, 1.1, 0]));
  const lorry = truck([1, 0, 0]);
  lorry.rotation.y = 0;
  const cartons = [0, 1, 2].map((index) => carton([-3.5, 0, -2 + index * 0.9]));
  root.add(lorry, ...cartons);
  return {
    zoom: 3.6,
    update: (time) => {
      lorry.position.x = -1.6 + 3.4 * swing(time, 8);
      cartons.forEach((item, index) => {
        item.position.y = 0.25 * Math.max(0, Math.sin(time * 2 - index));
      });
    },
  };
};

const racks: TBuild = (root) => {
  root.add(
    box([11, 0.3, 7], paint.floor, [0, -0.15, 0]),
    rack([-2.4, 0, -1.8]),
    rack([2.4, 0, -1.8]),
    rack([-2.4, 0, 1.2]),
  );
  const lifter = group(
    [2, 0, 1.4],
    box([1.2, 0.6, 0.9], paint.amber, [0, 0.4, 0]),
    box([0.12, 2, 0.12], paint.ink, [0.65, 1, 0]),
    carton([1.1, 0.5, 0], 0.55),
  );
  root.add(lifter);
  return {
    zoom: 3.6,
    update: (time) => {
      lifter.position.x = 0.4 + 3.4 * swing(time, 7);
      lifter.children[2].position.y = 0.4 + 1.2 * swing(time, 3.5);
    },
  };
};

const pack: TBuild = (root) => {
  root.add(box([11, 0.3, 6], paint.floor, [0, -0.15, 0]));
  const move = conveyor(root, -4, 2.5, 0);
  root.add(box([1.6, 1.1, 1.4], paint.red, [-4.4, 0.55, 0]), truck([4.6, 0, 0], paint.amber, 1.6));
  return { zoom: 3.2, update: move };
};

const transfer: TBuild = (root) => {
  root.add(
    box([14, 0.3, 6], paint.grass, [0, -0.15, 0]),
    box([14, 0.08, 1.6], paint.road, [0, 0.04, 1.4]),
    warehouse([-4.6, 0, -1], 0.9),
    warehouse([4.6, 0, -1], 0.9),
  );
  const lorry = truck([0, 0, 1.4], paint.red, 1.8);
  root.add(lorry);
  return {
    zoom: 3.4,
    update: (time) => {
      lorry.position.x = -5 + 9 * loop(time, 7);
    },
  };
};

const tiers: TBuild = (root) => {
  root.add(
    box([16, 0.3, 7], paint.grass, [0, -0.15, 0]),
    box([16, 0.08, 1.4], paint.road, [0, 0.04, 2]),
  );
  root.add(warehouse([-5, 0, -0.8], 0.8));
  const added = [0, 1, 2].map((index) => warehouse([-0.5 + index * 2.8, 0, -0.8], 0.7));
  const lorry = truck([0, 0, 2], paint.red, 1.4);
  root.add(...added, lorry);
  return {
    zoom: 3.6,
    update: (time) => {
      const shown = Math.floor(loop(time, 8) * 4);
      added.forEach((item, index) => {
        item.visible = index < shown;
      });
      lorry.position.x = -8 + 16 * loop(time, 9);
    },
  };
};

const deliver: TBuild = (root) => {
  root.add(
    box([12, 0.3, 8], paint.grass, [0, -0.15, 0]),
    box([12, 0.08, 1.6], paint.road, [0, 0.04, 2]),
    warehouse([-3, 0, -1.6]),
    group(
      [3, 0, -1.2],
      box([2, 1.5, 1.8], paint.white, [0, 0.75, 0]),
      box([2.3, 0.3, 2.1], paint.red, [0, 1.65, 0]),
    ),
  );
  const van = truck([0, 0, 2], paint.amber, 1.4);
  const parcel = carton([3, 0, 0.6], 0.6);
  root.add(van, parcel);
  return {
    zoom: 3.8,
    update: (time) => {
      van.position.x = -5 + 8 * swing(time, 9);
      parcel.position.y = 0.3 * swing(time, 1.6);
    },
  };
};

export const scenes: Record<TSceneName, TBuild> = {
  hero,
  journey,
  dock,
  racks,
  pack,
  transfer,
  tiers,
  deliver,
};
