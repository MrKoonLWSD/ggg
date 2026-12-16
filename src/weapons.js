import * as THREE from 'three';
import { toon, basic, meshBox, meshCyl, meshSphere, meshCone, meshTorus, OUTLINE_MAT } from './gfx.js';

// Weapon tuning. rpm = rounds per minute, damage is per pellet.
export const WEAPONS = {
  pistol: {
    id: 'pistol', slot: 1, name: 'KITSUNE-9', jp: '九尾', cls: 'SIDEARM',
    mag: 12, infinite: true, startReserve: 0, maxReserve: 0, ammoPerPickup: 0,
    damage: 27, headMult: 2.25, rpm: 350, auto: false, reload: 1.0, pellets: 1,
    spread: 0.011, adsSpread: 0.004, range: 75, recoil: 0.028, kick: 0.7, adsFov: 62,
    color: 0x35f2ff, glow: 0x7af7ff, fireSound: 'pistol',
    hip: [0.27, -0.25, -0.5], ads: [0.0, -0.155, -0.38], adsYaw: 0,
  },
  rifle: {
    id: 'rifle', slot: 2, name: 'ARASHI-30', jp: '嵐', cls: 'ASSAULT RIFLE',
    mag: 30, infinite: false, startReserve: 70, maxReserve: 240, ammoPerPickup: 40,
    damage: 21, headMult: 1.75, rpm: 630, auto: true, reload: 1.55, pellets: 1,
    spread: 0.021, adsSpread: 0.008, range: 95, recoil: 0.015, kick: 0.75, adsFov: 56,
    color: 0xff5a4d, glow: 0xffb347, fireSound: 'rifle',
    hip: [0.28, -0.28, -0.48], ads: [0.0, -0.205, -0.36], adsYaw: 0,
  },
  shotgun: {
    id: 'shotgun', slot: 3, name: 'ONI-12', jp: '鬼', cls: 'RIOT SHOTGUN',
    mag: 6, infinite: false, startReserve: 18, maxReserve: 54, ammoPerPickup: 8,
    damage: 13, headMult: 1.35, rpm: 82, auto: false, reload: 1.85, pellets: 8,
    spread: 0.064, adsSpread: 0.045, range: 26, recoil: 0.07, kick: 1.8, adsFov: 68,
    pump: true, color: 0xffb347, glow: 0xffd166, fireSound: 'shotgun',
    hip: [0.28, -0.27, -0.47], ads: [0.0, -0.185, -0.35], adsYaw: 0,
  },
  rail: {
    id: 'rail', slot: 4, name: 'TENGU-5', jp: '天狗', cls: 'RAIL RIFLE',
    mag: 5, infinite: false, startReserve: 8, maxReserve: 20, ammoPerPickup: 3,
    damage: 130, headMult: 2.0, rpm: 54, auto: false, reload: 2.1, pellets: 1,
    spread: 0.005, adsSpread: 0.0006, range: 130, recoil: 0.095, kick: 2.4, adsFov: 34,
    pierce: 3, scope: true, color: 0xb388ff, glow: 0xd9b8ff, fireSound: 'rail',
    hip: [0.28, -0.29, -0.45], ads: [0.0, -0.195, -0.34], adsYaw: 0,
  },
};

export const WEAPON_ORDER = ['pistol', 'rifle', 'shotgun', 'rail'];
export const WEAPON_GLOW = { pistol: 0x7af7ff, rifle: 0xffb347, shotgun: 0xffd166, rail: 0xd9b8ff };

function buildPistol() {
  const g = new THREE.Group();
  const dark = toon(0x24263d), mid = toon(0x3a3f63), white = toon(0xeeeae2), accent = toon(WEAPONS.pistol.color), glow = basic(WEAPONS.pistol.glow);
  // slide + frame
  g.add(meshBox(0.085, 0.09, 0.36, white, { pos: [0, 0.075, -0.1], outline: 0.035 }));
  g.add(meshBox(0.09, 0.028, 0.25, dark, { pos: [0, 0.055, -0.13], outline: 0.025 }));
  g.add(meshBox(0.078, 0.064, 0.2, dark, { pos: [0, 0.012, -0.02], outline: 0.03 }));
  // glowing fox-eye strip along slide
  g.add(meshBox(0.012, 0.02, 0.2, glow, { pos: [0.047, 0.08, -0.11], outline: 0 }));
  g.add(meshBox(0.012, 0.02, 0.2, glow, { pos: [-0.047, 0.08, -0.11], outline: 0 }));
  // barrel + compensator
  g.add(meshCyl(0.022, 0.022, 0.14, dark, { pos: [0, 0.075, -0.32], rot: [Math.PI / 2, 0, 0], seg: 8, outline: 0.025 }));
  g.add(meshBox(0.062, 0.05, 0.06, accent, { pos: [0, 0.075, -0.36], outline: 0.025 }));
  // grip
  const grip = new THREE.Group();
  grip.position.set(0, -0.12, 0.075);
  grip.rotation.x = -0.28;
  grip.add(meshBox(0.072, 0.2, 0.095, dark, { outline: 0.035 }));
  grip.add(meshBox(0.078, 0.035, 0.105, accent, { pos: [0, -0.095, 0], outline: 0.02 }));
  g.add(grip);
  // trigger guard
  g.add(meshTorus(0.036, 0.01, dark, { pos: [0, -0.035, -0.01], rot: [0, Math.PI / 2, 0], arc: Math.PI, outline: 0.012 }));
  // kitsune-ear iron sights
  g.add(meshCone(0.022, 0.065, accent, { pos: [0.03, 0.155, 0.035], rot: [0, 0, -0.2], seg: 4, outline: 0.018 }));
  g.add(meshCone(0.022, 0.065, accent, { pos: [-0.03, 0.155, 0.035], rot: [0, 0, 0.2], seg: 4, outline: 0.018 }));
  g.add(meshBox(0.016, 0.03, 0.03, dark, { pos: [0, 0.135, -0.26], outline: 0.012 }));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.075, -0.4);
  g.add(muzzle);
  return { group: g, muzzle };
}

function buildRifle() {
  const g = new THREE.Group();
  const dark = toon(0x20223a), mid = toon(0x3c4168), white = toon(0xede8e0), accent = toon(0xff5a4d), orange = toon(0xffa63d), glow = basic(0xffc45c);
  // receiver, handguard, stock
  g.add(meshBox(0.095, 0.12, 0.38, dark, { pos: [0, 0.03, -0.04], outline: 0.035 }));
  g.add(meshBox(0.1, 0.05, 0.22, white, { pos: [0, 0.095, -0.05], outline: 0.025 }));
  g.add(meshBox(0.086, 0.092, 0.34, white, { pos: [0, 0.038, -0.4], outline: 0.035 }));
  g.add(meshBox(0.094, 0.034, 0.065, accent, { pos: [0, 0.038, -0.56], outline: 0.02 }));
  g.add(meshBox(0.094, 0.034, 0.035, accent, { pos: [0, 0.038, -0.33], outline: 0.02 }));
  // stock
  const stock = new THREE.Group();
  stock.position.set(0, 0.0, 0.28);
  stock.add(meshBox(0.075, 0.12, 0.28, white, { outline: 0.035 }));
  stock.add(meshBox(0.085, 0.145, 0.055, dark, { pos: [0, -0.012, 0.15], outline: 0.03 }));
  stock.add(meshBox(0.08, 0.03, 0.16, accent, { pos: [0, 0.04, 0.02], outline: 0.02 }));
  g.add(stock);
  // barrel + muzzle brake
  g.add(meshCyl(0.02, 0.02, 0.34, dark, { pos: [0, 0.045, -0.72], rot: [Math.PI / 2, 0, 0], seg: 8, outline: 0.025 }));
  g.add(meshCyl(0.034, 0.03, 0.1, orange, { pos: [0, 0.045, -0.87], rot: [Math.PI / 2, 0, 0], seg: 8, outline: 0.025 }));
  // gas tube / under-barrel
  g.add(meshCyl(0.014, 0.014, 0.22, mid, { pos: [0, 0.085, -0.68], rot: [Math.PI / 2, 0, 0], seg: 6, outline: 0.015 }));
  // angled bayonet blade for that anime mecha look
  const blade = meshBox(0.012, 0.085, 0.36, white, { pos: [0, 0.015, -0.82], outline: 0.02 });
  blade.rotation.x = 0.02;
  g.add(blade);
  // grip + magazine
  const grip = new THREE.Group();
  grip.position.set(0, -0.115, 0.09); grip.rotation.x = -0.26;
  grip.add(meshBox(0.064, 0.17, 0.08, dark, { outline: 0.03 }));
  g.add(grip);
  const mag = new THREE.Group();
  mag.position.set(0, -0.15, -0.1); mag.rotation.x = 0.24;
  mag.add(meshBox(0.068, 0.24, 0.105, accent, { outline: 0.03 }));
  mag.add(meshBox(0.075, 0.04, 0.115, dark, { pos: [0, -0.105, 0], outline: 0.02 }));
  g.add(mag);
  // holo sight
  g.add(meshBox(0.07, 0.03, 0.13, mid, { pos: [0, 0.14, -0.03], outline: 0.025 }));
  const sL = meshBox(0.016, 0.095, 0.05, dark, { pos: [-0.038, 0.195, -0.035], outline: 0.02 }); g.add(sL);
  const sR = meshBox(0.016, 0.095, 0.05, dark, { pos: [0.038, 0.195, -0.035], outline: 0.02 }); g.add(sR);
  g.add(meshBox(0.095, 0.016, 0.05, accent, { pos: [0, 0.245, -0.035], outline: 0.02 }));
  // holo pane — own material so it can fade out while aiming down sights
  const holoMat = basic(0xffc45c, { transparent: true, depthWrite: false });
  const holo = meshBox(0.055, 0.06, 0.008, holoMat, { pos: [0, 0.195, -0.06], outline: 0, shadow: false });
  g.add(holo);
  // side detail
  g.add(meshBox(0.105, 0.035, 0.12, mid, { pos: [0, 0.02, -0.1], outline: 0.02 }));
  g.add(meshBox(0.012, 0.022, 0.12, glow, { pos: [0.054, 0.055, -0.43], outline: 0 }));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.045, -0.93);
  g.add(muzzle);
  return { group: g, muzzle, holo };
}

function buildShotgun() {
  const g = new THREE.Group();
  const dark = toon(0x212338), mid = toon(0x454a6e), orange = toon(0xff9a3d), yellow = toon(0xffd45c), glow = basic(0xffd166);
  // receiver
  g.add(meshBox(0.1, 0.125, 0.4, dark, { pos: [0, 0.025, -0.02], outline: 0.04 }));
  g.add(meshBox(0.106, 0.055, 0.2, orange, { pos: [0, 0.075, -0.12], outline: 0.025 }));
  // barrel + heat shield
  g.add(meshCyl(0.036, 0.036, 0.62, mid, { pos: [0, 0.065, -0.51], rot: [Math.PI / 2, 0, 0], seg: 10, outline: 0.03 }));
  g.add(meshCyl(0.048, 0.048, 0.11, orange, { pos: [0, 0.065, -0.8], rot: [Math.PI / 2, 0, 0], seg: 10, outline: 0.03 }));
  g.add(meshBox(0.09, 0.03, 0.22, dark, { pos: [0, 0.112, -0.46], outline: 0.02 }));
  // magazine tube
  g.add(meshCyl(0.027, 0.027, 0.5, dark, { pos: [0, 0.002, -0.47], rot: [Math.PI / 2, 0, 0], seg: 8, outline: 0.025 }));
  // pump handle (animated on fire)
  const pump = new THREE.Group();
  pump.position.set(0, -0.005, -0.43);
  pump.add(meshBox(0.11, 0.08, 0.2, orange, { outline: 0.035 }));
  for (let i = 0; i < 4; i++) pump.add(meshBox(0.118, 0.086, 0.018, dark, { pos: [0, 0, -0.07 + i * 0.045], outline: 0 }));
  g.add(pump);
  // stock + grip
  const stock = new THREE.Group();
  stock.position.set(0, -0.01, 0.3); stock.rotation.x = 0.08;
  stock.add(meshBox(0.085, 0.135, 0.3, orange, { outline: 0.035 }));
  stock.add(meshBox(0.095, 0.16, 0.05, dark, { pos: [0, -0.01, 0.16], outline: 0.03 }));
  stock.add(meshBox(0.092, 0.04, 0.16, yellow, { pos: [0, 0.02, 0.0], outline: 0.02 }));
  g.add(stock);
  const grip = new THREE.Group();
  grip.position.set(0, -0.115, 0.1); grip.rotation.x = -0.32;
  grip.add(meshBox(0.07, 0.17, 0.085, dark, { outline: 0.03 }));
  g.add(grip);
  // shell holder on side
  for (let i = 0; i < 4; i++) {
    g.add(meshCyl(0.016, 0.016, 0.07, yellow, { pos: [0.06, 0.005 + (i % 2) * 0.045, -0.06 - Math.floor(i / 2) * 0.07], rot: [Math.PI / 2, 0, 0], seg: 6, outline: 0.012 }));
  }
  // oni horns on the muzzle
  g.add(meshCone(0.03, 0.15, yellow, { pos: [-0.052, 0.055, -0.79], rot: [-0.5, 0, -0.5], seg: 5, outline: 0.02 }));
  g.add(meshCone(0.03, 0.15, yellow, { pos: [0.052, 0.055, -0.79], rot: [-0.5, 0, 0.5], seg: 5, outline: 0.02 }));
  g.add(meshBox(0.02, 0.03, 0.03, glow, { pos: [0, 0.13, -0.1], outline: 0 }));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.065, -0.89);
  g.add(muzzle);
  return { group: g, muzzle, pump };
}

function buildRail() {
  const g = new THREE.Group();
  const dark = toon(0x1f2138), mid = toon(0x3c4168), white = toon(0xebe6fa), purple = toon(0x9d6bff), cyan = toon(0x35f2ff), glow = basic(0xe2c6ff);
  // long body
  g.add(meshBox(0.08, 0.1, 0.56, dark, { pos: [0, 0.03, -0.06], outline: 0.035 }));
  g.add(meshBox(0.088, 0.052, 0.26, white, { pos: [0, 0.075, 0.0], outline: 0.025 }));
  g.add(meshBox(0.086, 0.03, 0.12, purple, { pos: [0, 0.04, -0.27], outline: 0.02 }));
  // stock
  const stock = new THREE.Group();
  stock.position.set(0, 0.0, 0.3);
  stock.add(meshBox(0.07, 0.11, 0.3, white, { outline: 0.035 }));
  stock.add(meshBox(0.085, 0.15, 0.05, dark, { pos: [0, -0.02, 0.16], outline: 0.03 }));
  stock.add(meshBox(0.06, 0.065, 0.12, dark, { pos: [0, -0.055, 0.06], outline: 0.02 }));
  stock.add(meshBox(0.09, 0.035, 0.1, purple, { pos: [0, 0.035, 0.03], outline: 0.02 }));
  g.add(stock);
  // twin rails
  for (const sx of [-0.028, 0.028]) {
    g.add(meshBox(0.022, 0.028, 0.72, mid, { pos: [sx, 0.045, -0.64], outline: 0.022 }));
    g.add(meshBox(0.024, 0.02, 0.1, purple, { pos: [sx, 0.082, -0.92], outline: 0.02 }));
  }
  // glowing accelerator coils
  for (let i = 0; i < 4; i++) {
    const z = -0.4 - i * 0.14;
    g.add(meshBox(0.118, 0.11, 0.045, purple, { pos: [0, 0.045, z], outline: 0.025 }));
    g.add(meshBox(0.124, 0.04, 0.022, glow, { pos: [0, 0.045, z], outline: 0, shadow: false }));
  }
  // scope
  g.add(meshBox(0.06, 0.035, 0.18, mid, { pos: [0, 0.13, -0.08], outline: 0.02 }));
  g.add(meshCyl(0.046, 0.04, 0.28, dark, { pos: [0, 0.19, -0.1], rot: [Math.PI / 2, 0, 0], seg: 12, outline: 0.028 }));
  g.add(meshCyl(0.05, 0.05, 0.045, purple, { pos: [0, 0.19, -0.24], rot: [Math.PI / 2, 0, 0], seg: 12, outline: 0.02 }));
  g.add(meshCyl(0.044, 0.048, 0.04, dark, { pos: [0, 0.19, 0.04], rot: [Math.PI / 2, 0, 0], seg: 12, outline: 0.02 }));
  g.add(meshCyl(0.036, 0.036, 0.008, basic(0x9be8ff), { pos: [0, 0.19, 0.063], rot: [Math.PI / 2, 0, 0], seg: 12, outline: 0, shadow: false }));
  // bipod stubs + grip + magazine
  g.add(meshBox(0.02, 0.11, 0.025, mid, { pos: [-0.07, -0.015, -0.74], rot: [0, 0, 0.35], outline: 0.018 }));
  g.add(meshBox(0.02, 0.11, 0.025, mid, { pos: [0.07, -0.015, -0.74], rot: [0, 0, -0.35], outline: 0.018 }));
  const grip = new THREE.Group();
  grip.position.set(0, -0.12, 0.1); grip.rotation.x = -0.25;
  grip.add(meshBox(0.062, 0.17, 0.08, dark, { outline: 0.03 }));
  g.add(grip);
  const mag = new THREE.Group();
  mag.position.set(0, -0.115, -0.06); mag.rotation.x = 0.12;
  mag.add(meshBox(0.06, 0.17, 0.1, dark, { outline: 0.03 }));
  mag.add(meshBox(0.068, 0.03, 0.108, purple, { pos: [0, -0.075, 0], outline: 0.018 }));
  g.add(mag);
  g.add(meshBox(0.01, 0.022, 0.2, cyan, { pos: [0.045, 0.035, -0.2], outline: 0 }));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.045, -1.0);
  g.add(muzzle);
  return { group: g, muzzle };
}

export function createViewmodels() {
  const root = new THREE.Group();
  root.name = 'viewmodels';
  const models = {};
  const builders = { pistol: buildPistol, rifle: buildRifle, shotgun: buildShotgun, rail: buildRail };
  for (const id of WEAPON_ORDER) {
    const built = builders[id]();
    built.group.visible = false;
    built.group.position.set(...WEAPONS[id].hip);
    root.add(built.group);
    models[id] = built;
  }
  return { root, models };
}

export function buildWeaponPickupModel(id) {
  const built = id === 'rifle' ? buildRifle() : id === 'shotgun' ? buildShotgun() : id === 'rail' ? buildRail() : buildPistol();
  const g = built.group;
  g.scale.setScalar(1.55);
  return g;
}
