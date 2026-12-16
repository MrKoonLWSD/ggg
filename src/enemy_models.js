import * as THREE from 'three';
import { toon, basic, meshBox, meshCyl, meshSphere, meshCone, meshTorus } from './gfx.js';

// Low-poly cel-shaded character builders. All characters face -Z before yaw rotation.

export const TROOPER_SPHERES = [
  { name: 'head', o: [0, 2.1, 0], r: 0.33, mult: 2.0 },
  { name: 'body', o: [0, 1.42, 0], r: 0.54, mult: 1.0 },
  { name: 'legs', o: [0, 0.58, 0], r: 0.4, mult: 0.78 },
];
export const DRONE_SPHERES = [
  { name: 'eye', o: [0, 0.02, -0.32], r: 0.34, mult: 1.85 },
  { name: 'body', o: [0, 0, 0.04], r: 0.58, mult: 1.0 },
];
export const BOSS_SPHERES = [
  { name: 'head', o: [0, 3.2, 0], r: 0.44, mult: 1.5 },
  { name: 'core', o: [0, 2.46, -0.56], r: 0.4, mult: 1.8 },
  { name: 'body', o: [0, 2.3, 0], r: 0.92, mult: 1.0 },
  { name: 'legs', o: [0, 0.82, 0], r: 0.74, mult: 0.75 },
];

function makeLeg(side, dark, armor, accent, bulky) {
  const leg = new THREE.Group();
  leg.position.set(side * (bulky ? 0.27 : 0.2), 1.08, 0);
  leg.add(meshBox(0.22, 0.52, 0.27, dark, { pos: [0, -0.26, 0], outline: 0.042 }));
  leg.add(meshBox(0.26, 0.46, 0.22, armor, { pos: [0, -0.72, -0.035], outline: 0.042 }));
  leg.add(meshBox(0.16, 0.2, 0.08, accent, { pos: [0, -0.72, -0.16], outline: 0.028 }));
  leg.add(meshBox(0.28, 0.16, 0.42, dark, { pos: [0, -1.0, -0.06], outline: 0.042 }));
  if (bulky) leg.add(meshBox(0.32, 0.18, 0.2, accent, { pos: [0, -0.5, -0.13], outline: 0.03 }));
  return leg;
}

// Grunt / Breacher trooper
export function buildTrooper(accentHex, darkHex, opts = {}) {
  const bulky = !!opts.bulky;
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const scale = bulky ? 1.24 : 1.0;
  rig.scale.setScalar(scale);
  const dark = toon(darkHex), armor = toon(bulky ? 0x2b2d47 : 0xefeaf7), accent = toon(accentHex), mid = toon(0x3a3f60);
  const visor = basic(bulky ? 0xff4d4d : 0xa9f8ff);
  const glow = basic(accentHex);
  const flashMats = [dark, armor, accent, mid];

  // legs
  const legL = makeLeg(-1, dark, armor, accent, bulky);
  const legR = makeLeg(1, dark, armor, accent, bulky);
  rig.add(legL, legR);

  // hips + torso
  rig.add(meshBox(bulky ? 0.6 : 0.48, 0.24, 0.34, dark, { pos: [0, 1.14, 0], outline: 0.045 }));
  rig.add(meshBox(bulky ? 0.64 : 0.5, 0.14, 0.38, accent, { pos: [0, 1.22, -0.02], outline: 0.03 }));
  const chest = meshBox(bulky ? 0.86 : 0.64, bulky ? 0.64 : 0.54, bulky ? 0.5 : 0.38, dark, { pos: [0, 1.55, 0], outline: 0.05 });
  rig.add(chest);
  // chest armor plate + core
  rig.add(meshBox(bulky ? 0.7 : 0.5, bulky ? 0.42 : 0.34, 0.1, armor, { pos: [0, 1.6, bulky ? -0.27 : -0.21], outline: 0.036 }));
  rig.add(meshBox(bulky ? 0.14 : 0.1, bulky ? 0.24 : 0.18, 0.06, glow, { pos: [0, 1.6, bulky ? -0.33 : -0.27], outline: 0, shadow: false }));
  rig.add(meshBox(bulky ? 0.5 : 0.3, 0.09, 0.1, accent, { pos: [0, 1.8, bulky ? -0.28 : -0.21], outline: 0.028 }));
  // side ribs
  rig.add(meshBox(bulky ? 0.9 : 0.7, 0.12, 0.42, mid, { pos: [0, 1.3, 0], outline: 0.03 }));

  // backpack / thruster
  rig.add(meshBox(bulky ? 0.56 : 0.38, bulky ? 0.5 : 0.38, 0.18, mid, { pos: [0, 1.6, bulky ? 0.3 : 0.24], outline: 0.04 }));
  for (const sx of [-1, 1]) {
    rig.add(meshCyl(0.06, 0.08, 0.16, accent, { pos: [sx * (bulky ? 0.18 : 0.13), 1.42, bulky ? 0.4 : 0.33], seg: 6, outline: 0.025 }));
  }

  // shoulders
  for (const sx of [-1, 1]) {
    const sw = bulky ? 0.5 : 0.34;
    rig.add(meshBox(sw, bulky ? 0.32 : 0.22, bulky ? 0.56 : 0.42, accent, {
      pos: [sx * (bulky ? 0.62 : 0.48), 1.78, 0], rot: [0, 0, -sx * 0.2], outline: 0.045,
    }));
    rig.add(meshBox(sw * 0.7, 0.1, bulky ? 0.6 : 0.46, armor, {
      pos: [sx * (bulky ? 0.63 : 0.49), 1.93, 0], rot: [0, 0, -sx * 0.2], outline: 0.03,
    }));
    // samurai shoulder horn
    rig.add(meshCone(bulky ? 0.11 : 0.085, bulky ? 0.42 : 0.32, armor, {
      pos: [sx * (bulky ? 0.78 : 0.6), bulky ? 2.1 : 1.98, 0.02], rot: [0, 0, -sx * 0.5], seg: 5, outline: 0.03,
    }));
  }

  // arms (posed forward, holding the weapon)
  const armL = new THREE.Group(); armL.position.set(-(bulky ? 0.56 : 0.46), bulky ? 1.72 : 1.68, 0);
  armL.add(meshBox(bulky ? 0.26 : 0.19, 0.48, bulky ? 0.3 : 0.23, dark, { pos: [0, -0.26, 0], outline: 0.042 }));
  armL.add(meshBox(bulky ? 0.3 : 0.21, 0.38, bulky ? 0.32 : 0.25, accent, { pos: [0, -0.67, 0], outline: 0.042 }));
  armL.add(meshBox(bulky ? 0.28 : 0.2, 0.16, bulky ? 0.3 : 0.24, dark, { pos: [0, -0.94, 0], outline: 0.04 }));
  armL.rotation.set(1.22, 0, -0.36);
  rig.add(armL);
  const armR = new THREE.Group(); armR.position.set(bulky ? 0.56 : 0.46, bulky ? 1.72 : 1.68, 0);
  armR.add(meshBox(bulky ? 0.26 : 0.19, 0.48, bulky ? 0.3 : 0.23, dark, { pos: [0, -0.26, 0], outline: 0.042 }));
  armR.add(meshBox(bulky ? 0.3 : 0.21, 0.38, bulky ? 0.32 : 0.25, accent, { pos: [0, -0.67, 0], outline: 0.042 }));
  armR.add(meshBox(bulky ? 0.28 : 0.2, 0.16, bulky ? 0.3 : 0.24, dark, { pos: [0, -0.94, 0], outline: 0.04 }));
  armR.rotation.set(1.08, 0, 0.2);
  rig.add(armR);

  // head
  rig.add(meshCyl(0.1, 0.12, 0.14, dark, { pos: [0, 1.88, 0], seg: 8, outline: 0.03 }));
  const headBaseY = 2.08;
  rig.add(meshBox(bulky ? 0.42 : 0.36, bulky ? 0.42 : 0.4, bulky ? 0.42 : 0.36, armor, { pos: [0, headBaseY, 0.02], outline: 0.048 }));
  rig.add(meshBox(bulky ? 0.44 : 0.37, bulky ? 0.16 : 0.13, 0.1, dark, { pos: [0, headBaseY + 0.02, bulky ? -0.23 : -0.19], outline: 0.03 }));
  rig.add(meshBox(bulky ? 0.3 : 0.28, bulky ? 0.07 : 0.05, 0.05, visor, { pos: [0, headBaseY + 0.02, bulky ? -0.29 : -0.25], outline: 0, shadow: false }));
  // helmet / hair crest
  rig.add(meshBox(bulky ? 0.5 : 0.4, 0.16, 0.44, dark, { pos: [0, headBaseY + 0.24, 0.03], outline: 0.04 }));
  rig.add(meshBox(bulky ? 0.2 : 0.12, bulky ? 0.16 : 0.2, 0.3, accent, { pos: [0, headBaseY + (bulky ? 0.37 : 0.4), 0.1], rot: [0.25, 0, 0], outline: 0.03 }));
  // oni horns
  for (const sx of [-1, 1]) {
    rig.add(meshCone(bulky ? 0.085 : 0.065, bulky ? 0.4 : 0.34, accent, {
      pos: [sx * (bulky ? 0.25 : 0.2), headBaseY + (bulky ? 0.42 : 0.4), 0.02], rot: [0, 0, -sx * 0.55], seg: 5, outline: 0.028,
    }));
  }

  // weapon held in front
  const gun = new THREE.Group();
  gun.position.set(bulky ? 0.3 : 0.23, bulky ? 1.42 : 1.4, bulky ? -0.42 : -0.34);
  const gunBody = meshBox(bulky ? 0.16 : 0.12, bulky ? 0.2 : 0.17, bulky ? 0.78 : 0.64, dark, { outline: 0.036 });
  gun.add(gunBody);
  gun.add(meshBox(0.09, 0.07, bulky ? 0.44 : 0.3, accent, { pos: [0, 0.1, bulky ? -0.1 : -0.08], outline: 0.025 }));
  gun.add(meshCyl(0.032, 0.036, bulky ? 0.44 : 0.34, mid, { pos: [0, 0.025, bulky ? -0.56 : -0.46], rot: [Math.PI / 2, 0, 0], seg: 7, outline: 0.026 }));
  if (bulky) {
    gun.add(meshCyl(0.05, 0.05, 0.14, accent, { pos: [0, 0.025, -0.78], rot: [Math.PI / 2, 0, 0], seg: 7, outline: 0.026 }));
    // riot shield on left side
    const shield = new THREE.Group();
    shield.position.set(-0.42, 1.36, -0.48);
    shield.rotation.set(0.06, 0.2, 0.04);
    shield.add(meshBox(0.1, 1.05, 0.7, armor, { outline: 0.045 }));
    shield.add(meshBox(0.13, 0.22, 0.74, accent, { pos: [0, 0.22, 0], outline: 0.03 }));
    shield.add(meshBox(0.13, 0.08, 0.3, glow, { pos: [0, -0.05, 0], outline: 0, shadow: false }));
    rig.add(shield);
  } else {
    gun.add(meshBox(0.08, 0.22, 0.12, accent, { pos: [0, -0.16, 0.02], rot: [0.22, 0, 0], outline: 0.028 }));
  }
  gun.add(meshBox(0.07, 0.14, 0.08, mid, { pos: [0, -0.11, 0.22], rot: [-0.25, 0, 0], outline: 0.025 }));
  rig.add(gun);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.025, bulky ? -0.86 : -0.66);
  gun.add(muzzle);

  return {
    root, rig, scale, accentHex, flashMats,
    parts: { legL, legR, armL, armR, gun, muzzle },
    spheres: TROOPER_SPHERES, isDrone: false,
  };
}

// Hovering Wasp drone
export function buildDrone(accentHex, darkHex) {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const dark = toon(darkHex), accent = toon(accentHex), white = toon(0xefeaf7), mid = toon(0x3a3f5e);
  const glow = basic(accentHex), eyeMat = basic(0xfff2a8);
  const flashMats = [dark, accent, white, mid];

  rig.add(meshSphere(0.4, dark, { scale: [1, 0.72, 1.15], pos: [0, 0, 0.02], outline: 0.048 }));
  rig.add(meshBox(0.46, 0.2, 0.5, accent, { pos: [0, 0.16, 0.06], outline: 0.04 }));
  rig.add(meshBox(0.24, 0.12, 0.3, white, { pos: [0, 0.3, 0.06], outline: 0.03 }));
  for (const sx of [-1, 1]) {
    rig.add(meshBox(0.62, 0.11, 0.34, white, { pos: [sx * 0.58, 0.08, 0.06], rot: [0, 0, sx * 0.22], outline: 0.04 }));
    rig.add(meshBox(0.16, 0.26, 0.42, accent, { pos: [sx * 0.88, 0.1, 0.06], rot: [0, 0, sx * 0.22], outline: 0.035 }));
    rig.add(meshCyl(0.11, 0.13, 0.28, mid, { pos: [sx * 0.58, -0.1, 0.1], seg: 7, outline: 0.035 }));
    rig.add(meshCyl(0.085, 0.085, 0.06, glow, { pos: [sx * 0.58, -0.26, 0.1], seg: 7, outline: 0, shadow: false }));
    // upward wing fins
    rig.add(meshBox(0.08, 0.36, 0.26, white, { pos: [sx * 0.74, 0.34, 0.24], rot: [0.35, 0, -sx * 0.25], outline: 0.03 }));
  }
  // cyclops eye housing
  rig.add(meshTorus(0.2, 0.055, accent, { pos: [0, 0.02, -0.38], outline: 0.03, seg: 14 }));
  rig.add(meshSphere(0.13, eyeMat, { pos: [0, 0.02, -0.4], outline: 0, shadow: false }));
  rig.add(meshCyl(0.035, 0.03, 0.28, mid, { pos: [0.3, 0.4, 0.18], rot: [0.2, 0, -0.25], seg: 6, outline: 0.02 }));
  rig.add(meshSphere(0.05, glow, { pos: [0.34, 0.54, 0.15], outline: 0, shadow: false }));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.0, -0.52);
  rig.add(muzzle);
  return { root, rig, scale: 1, accentHex, flashMats, parts: { muzzle, glow, eyeMat }, spheres: DRONE_SPHERES, isDrone: true };
}

// WARDEN — the final boss. A towering samurai mech.
export function buildWarden() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const dark = toon(0x251b3b), armor = toon(0xece5f4), crimson = toon(0xc72f4a), gold = toon(0xffc65c), mid = toon(0x413a60);
  const coreMat = basic(0xffb347), eyeMat = basic(0xff5a4a);
  const flashMats = [dark, armor, crimson, gold, mid];

  // legs
  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(sx * 0.44, 1.46, 0);
    leg.add(meshBox(0.46, 0.74, 0.54, dark, { pos: [0, -0.38, 0], outline: 0.06 }));
    leg.add(meshBox(0.52, 0.66, 0.58, armor, { pos: [0, -1.0, -0.03], outline: 0.06 }));
    leg.add(meshBox(0.34, 0.28, 0.16, crimson, { pos: [0, -0.74, -0.32], outline: 0.045 }));
    leg.add(meshBox(0.3, 0.14, 0.14, gold, { pos: [0, -0.98, -0.34], outline: 0.04 }));
    leg.add(meshBox(0.6, 0.26, 0.86, dark, { pos: [0, -1.36, -0.1], outline: 0.06 }));
    leg.add(meshBox(0.3, 0.12, 0.56, crimson, { pos: [0, -1.2, -0.3], outline: 0.04 }));
    rig.add(leg); legs.push(leg);
  }
  // hips + waist
  rig.add(meshBox(1.12, 0.44, 0.66, dark, { pos: [0, 1.52, 0], outline: 0.065 }));
  rig.add(meshBox(0.9, 0.3, 0.78, crimson, { pos: [0, 1.72, -0.02], outline: 0.05 }));
  for (const sx of [-1, 0, 1]) rig.add(meshBox(0.26, 0.56, 0.2, armor, { pos: [sx * 0.42, 1.3, -0.34], rot: [-0.12, 0, sx * 0.12], outline: 0.045 }));

  // torso
  rig.add(meshBox(1.5, 1.02, 0.96, dark, { pos: [0, 2.42, 0], outline: 0.07 }));
  rig.add(meshBox(1.22, 0.74, 0.24, armor, { pos: [0, 2.5, -0.5], outline: 0.055 }));
  rig.add(meshBox(0.94, 0.2, 0.28, crimson, { pos: [0, 2.86, -0.5], outline: 0.045 }));
  for (const sx of [-1, 1]) rig.add(meshBox(0.3, 0.6, 0.28, crimson, { pos: [sx * 0.43, 2.4, -0.52], rot: [0, 0, -sx * 0.2], outline: 0.045 }));
  // reactor core
  const core = new THREE.Group();
  core.position.set(0, 2.44, -0.66);
  core.add(meshTorus(0.33, 0.075, gold, { pos: [0, 0, 0.0], outline: 0.04, seg: 18 }));
  core.add(meshSphere(0.26, coreMat, { outline: 0.045, seg: 10 }));
  rig.add(core);
  // abdomen + belt
  rig.add(meshBox(0.84, 0.24, 0.74, mid, { pos: [0, 1.98, 0], outline: 0.05 }));
  rig.add(meshBox(1.0, 0.16, 0.8, gold, { pos: [0, 1.88, 0], outline: 0.045 }));

  // back vents
  rig.add(meshBox(1.0, 0.8, 0.34, mid, { pos: [0, 2.46, 0.58], outline: 0.055 }));
  for (const sx of [-1, 1]) {
    rig.add(meshCyl(0.16, 0.2, 0.7, dark, { pos: [sx * 0.42, 2.86, 0.62], seg: 8, outline: 0.045 }));
    rig.add(meshCyl(0.13, 0.13, 0.1, coreMat, { pos: [sx * 0.42, 3.25, 0.62], seg: 8, outline: 0, shadow: false }));
  }

  // shoulders + cannons
  const cannons = [];
  for (const sx of [-1, 1]) {
    rig.add(meshBox(0.84, 0.58, 0.94, armor, { pos: [sx * 1.06, 2.94, 0.02], rot: [0, 0, -sx * 0.14], outline: 0.065 }));
    rig.add(meshBox(0.72, 0.22, 0.86, crimson, { pos: [sx * 1.08, 3.28, 0.02], rot: [0, 0, -sx * 0.14], outline: 0.05 }));
    rig.add(meshBox(0.3, 0.16, 0.96, gold, { pos: [sx * 1.28, 2.76, 0.0], rot: [0, 0, -sx * 0.14], outline: 0.04 }));
    rig.add(meshCone(0.16, 0.72, gold, { pos: [sx * 1.42, 3.52, 0.05], rot: [0, 0, -sx * 0.62], seg: 5, outline: 0.045 }));
    // shoulder cannon
    const cannon = new THREE.Group();
    cannon.position.set(sx * 1.02, 3.14, -0.42);
    cannon.add(meshCyl(0.19, 0.22, 1.1, dark, { pos: [0, 0, -0.15], rot: [Math.PI / 2, 0, 0], seg: 10, outline: 0.05 }));
    cannon.add(meshCyl(0.23, 0.23, 0.16, crimson, { pos: [0, 0, -0.42], rot: [Math.PI / 2, 0, 0], seg: 10, outline: 0.045 }));
    cannon.add(meshCyl(0.15, 0.15, 0.16, gold, { pos: [0, 0, -0.78], rot: [Math.PI / 2, 0, 0], seg: 8, outline: 0.04 }));
    const cm = new THREE.Object3D(); cm.position.set(0, 0, -0.9); cannon.add(cm);
    rig.add(cannon);
    cannons.push(cm);
  }

  // arms
  const arms = [];
  for (const sx of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(sx * 1.02, 2.66, 0);
    arm.add(meshBox(0.4, 0.7, 0.46, dark, { pos: [0, -0.38, 0], outline: 0.06 }));
    arm.add(meshBox(0.52, 0.68, 0.56, armor, { pos: [0, -1.0, -0.04], outline: 0.06 }));
    arm.add(meshBox(0.54, 0.22, 0.58, crimson, { pos: [0, -0.78, -0.04], outline: 0.045 }));
    arm.add(meshBox(0.56, 0.42, 0.6, dark, { pos: [0, -1.44, -0.06], outline: 0.06 }));
    for (let i = 0; i < 3; i++) arm.add(meshBox(0.14, 0.16, 0.14, gold, { pos: [-0.18 + i * 0.18, -1.46, -0.36], outline: 0.035 }));
    arm.rotation.set(0.36, 0, sx * 0.15);
    rig.add(arm); arms.push(arm);
  }

  // head + horns
  rig.add(meshCyl(0.2, 0.24, 0.18, mid, { pos: [0, 2.98, 0], seg: 8, outline: 0.045 }));
  rig.add(meshBox(0.52, 0.5, 0.52, armor, { pos: [0, 3.26, 0], outline: 0.06 }));
  rig.add(meshBox(0.54, 0.2, 0.2, dark, { pos: [0, 3.26, -0.24], outline: 0.045 }));
  rig.add(meshBox(0.4, 0.085, 0.08, eyeMat, { pos: [0, 3.26, -0.35], outline: 0, shadow: false }));
  rig.add(meshBox(0.62, 0.2, 0.62, crimson, { pos: [0, 3.56, 0.02], outline: 0.05 }));
  rig.add(meshBox(0.14, 0.3, 0.46, gold, { pos: [0, 3.72, -0.1], outline: 0.04 }));
  for (const sx of [-1, 1]) {
    rig.add(meshCone(0.11, 0.95, gold, { pos: [sx * 0.34, 3.98, 0.02], rot: [0, 0, -sx * 0.42], seg: 5, outline: 0.04 }));
    rig.add(meshCone(0.07, 0.5, crimson, { pos: [sx * 0.56, 3.82, 0.02], rot: [0, 0, -sx * 0.85], seg: 5, outline: 0.035 }));
  }

  const muzzle = cannons[0];
  return { root, rig, scale: 1, accentHex: 0xffc65c, flashMats, parts: { legs, arms, cannons, core, coreMat, eyeMat, muzzle }, spheres: BOSS_SPHERES, isDrone: false };
}
