import * as THREE from "three";

// Material colours of the 3D scenes. These are scene paint, not UI classes.
export const paint = {
  red: 0xee0000,
  darkRed: 0xc50000,
  ink: 0x222222,
  road: 0x2a2a30,
  floor: 0xe7e3da,
  white: 0xffffff,
  grey: 0xc1c1c1,
  steel: 0x6a6a6a,
  amber: 0xfbbf24,
  card: 0xd9a066,
  cardLight: 0xedc08a,
  water: 0x8ec5e8,
  grass: 0xb9d3a5,
} as const;

type TVec = [number, number, number];

export function box(size: TVec, color: number, at: TVec = [0, 0, 0]) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(...size),
    new THREE.MeshLambertMaterial({ color }),
  );
  mesh.position.set(...at);
  return mesh;
}

export function group(at: TVec, ...children: THREE.Object3D[]) {
  const result = new THREE.Group();
  result.position.set(...at);
  if (children.length) result.add(...children);
  return result;
}

export function carton(at: TVec, size = 0.7, color: number = paint.card) {
  return group(
    at,
    box([size, size, size], color, [0, size / 2, 0]),
    box([size * 0.16, size * 1.02, size * 1.02], paint.cardLight, [0, size / 2, 0]),
  );
}

function wheel(x: number, z: number) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16),
    new THREE.MeshLambertMaterial({ color: paint.ink }),
  );
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, 0.3, z);
  return mesh;
}

// Faces +x.
export function truck(at: TVec, body: number = paint.red, length = 2.6) {
  return group(
    at,
    box([length, 1.3, 1.3], body, [0, 1.15, 0]),
    box([0.9, 1.05, 1.25], paint.white, [length / 2 + 0.55, 0.9, 0]),
    box([0.12, 0.4, 1.05], paint.water, [length / 2 + 1.02, 1.1, 0]),
    wheel(-length / 2 + 0.4, 0.65),
    wheel(-length / 2 + 0.4, -0.65),
    wheel(length / 2 + 0.6, 0.65),
    wheel(length / 2 + 0.6, -0.65),
  );
}

export function rack(at: TVec, bays = 4) {
  const result = group(at);
  const width = bays * 1;
  for (let level = 0; level < 3; level += 1) {
    result.add(box([width, 0.08, 0.9], paint.red, [0, 0.1 + level * 0.95, 0]));
    for (let bay = 0; bay < bays; bay += 1) {
      if ((bay * 3 + level * 5) % 7 === 3) continue;
      const colour = (bay + level) % 5 === 0 ? paint.amber : paint.card;
      result.add(carton([-width / 2 + 0.5 + bay, 0.14 + level * 0.95, 0], 0.62, colour));
    }
  }
  for (const x of [-width / 2, width / 2]) {
    for (const z of [-0.45, 0.45]) result.add(box([0.1, 2.9, 0.1], paint.ink, [x, 1.45, z]));
  }
  return result;
}

export function warehouse(at: TVec, scale = 1) {
  const result = group(
    at,
    box([3.4, 2, 2.6], paint.white, [0, 1, 0]),
    box([3.6, 0.25, 2.8], paint.red, [0, 2.1, 0]),
    box([0.9, 1.3, 0.1], paint.ink, [-0.7, 0.65, 1.33]),
    box([0.9, 1.3, 0.1], paint.steel, [0.7, 0.65, 1.33]),
  );
  result.scale.setScalar(scale);
  return result;
}

// Goes back and forth between 0 and 1.
export function swing(time: number, seconds: number) {
  return (1 - Math.cos((time / seconds) * Math.PI * 2)) / 2;
}

// Goes from 0 to 1, then starts again.
export function loop(time: number, seconds: number, offset = 0) {
  return ((((time + offset) / seconds) % 1) + 1) % 1;
}
