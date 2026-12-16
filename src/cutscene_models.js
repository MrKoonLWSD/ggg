import * as THREE from 'three';
import { toon, basic, OUTLINE_MAT, meshBox, meshCyl, meshSphere, meshCone, meshTorus, makeSignTexture } from './gfx.js';

// Hero vehicle / character models used only by the extraction cutscenes.
// Every model is built around its own local origin; cutscene code moves the group.

function B(w, h, d, mat, pos = [0, 0, 0], rot = [0, 0, 0], outline = 0.05, shadow = true) {
  return meshBox(w, h, d, mat, { pos, rot, outline, shadow });
}
function C(rt, rb, h, mat, pos = [0, 0, 0], rot = [0, 0, 0], seg = 10, outline = 0.05, shadow = true) {
  return meshCyl(rt, rb, h, mat, { pos, rot, seg, outline, shadow });
}
function S(r, mat, pos = [0, 0, 0], scale = [1, 1, 1], outline = 0.04) {
  return meshSphere(r, mat, { pos, scale, outline });
}
function glowMat(color, opacity = 0.9, additive = true) {
  return new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, depthWrite: false, fog: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, side: THREE.DoubleSide,
  });
}
function beamCone(radius, height, color, opacity = 0.16) {
  const mat = glowMat(color, opacity);
  const mesh = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 18, 1, true), mat);
  mesh.position.y = -height / 2;
  return mesh;
}

// ---------------------------------------------------------------------------
// Kingfisher — Nightjar gunship helicopter
// ---------------------------------------------------------------------------
export function buildHeli(accent = 0x35f2ff) {
  const g = new THREE.Group();
  const dark = toon(0x1a2340), hull = toon(0x2c3a61), light = toon(0xb9c6e2), accentM = toon(accent);
  const glass = basic(0x7af7ff), warm = basic(0xffd58a), red = basic(0xff3355), green = basic(0x4dff9a);
  // fuselage
  g.add(B(2.9, 2.3, 5.6, hull, [0, 0, 0.2], [0, 0, 0], 0.09));
  g.add(B(2.5, 1.5, 2.2, hull, [0, -0.35, -2.9], [-0.12, 0, 0], 0.09));
  g.add(B(2.2, 1.0, 1.9, dark, [0, 0.55, -2.55], [-0.22, 0, 0], 0.07));
  g.add(B(2.28, 0.72, 1.1, glass, [0, 0.6, -3.05], [-0.3, 0, 0], 0));
  g.add(B(2.96, 0.3, 4.6, light, [0, 0.55, 0.4], [0, 0, 0], 0.04));
  g.add(B(2.4, 0.42, 1.6, accentM, [0, -0.82, 1.2], [0, 0, 0], 0.045));
  // engine pods
  for (const sx of [-1, 1]) {
    g.add(B(0.95, 0.95, 2.6, dark, [sx * 1.82, 0.55, 0.5], [0, 0, 0], 0.06));
    g.add(C(0.42, 0.5, 0.5, light, [sx * 1.82, 0.55, -0.95], [Math.PI / 2, 0, 0], 8, 0.04));
    g.add(C(0.34, 0.34, 0.06, basic(0x9ff6ff), [sx * 1.82, 0.55, -1.22], [Math.PI / 2, 0, 0], 8, 0, false));
  }
  // tail boom + fin
  g.add(B(0.95, 0.85, 4.4, hull, [0, 0.55, 5.2], [0.05, 0, 0], 0.07));
  g.add(B(0.95, 0.6, 1.3, dark, [0, 0.85, 7.25], [0, 0, 0], 0.06));
  const fin = B(0.22, 2.3, 1.35, hull, [0, 1.85, 7.25], [-0.28, 0, 0], 0.06);
  g.add(fin);
  g.add(B(0.26, 0.55, 1.4, accentM, [0, 2.9, 7.55], [-0.28, 0, 0], 0.045));
  // tail rotor
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.42, 1.75, 7.5);
  for (let i = 0; i < 2; i++) tailRotor.add(B(0.06, 2.5, 0.22, light, [0, 0, 0], [i * Math.PI / 2, 0, 0], 0.02));
  g.add(tailRotor);
  // main rotor
  g.add(C(0.26, 0.34, 0.55, dark, [0, 1.45, 0.2], [0, 0, 0], 8, 0.05));
  const rotor = new THREE.Group();
  rotor.position.set(0, 1.8, 0.2);
  for (let i = 0; i < 4; i++) {
    const blade = B(11.6, 0.07, 0.44, dark, [0, 0, 0], [0, i * Math.PI / 4, 0], 0.02);
    rotor.add(blade);
    rotor.add(B(0.5, 0.13, 0.34, accentM, [5.6, 0, 0], [0, i * Math.PI / 4, 0], 0.02));
    rotor.children[rotor.children.length - 1].position.set(Math.cos(i * Math.PI / 4) * 5.5, 0, -Math.sin(i * Math.PI / 4) * 5.5);
  }
  g.add(rotor);
  const blur = new THREE.Mesh(new THREE.CircleGeometry(5.9, 36), glowMat(0xbcd8ff, 0.07, true));
  blur.rotation.x = -Math.PI / 2; blur.position.set(0, 1.86, 0.2);
  g.add(blur);
  // skids
  for (const sx of [-1, 1]) {
    g.add(C(0.08, 0.08, 4.6, dark, [sx * 1.55, -1.85, 0.2], [Math.PI / 2, 0, 0], 6, 0.03));
    g.add(C(0.06, 0.06, 0.9, dark, [sx * 1.4, -1.5, -1.3], [0, 0, sx * 0.32], 6, 0.03));
    g.add(C(0.06, 0.06, 0.9, dark, [sx * 1.4, -1.5, 1.5], [0, 0, sx * 0.32], 6, 0.03));
  }
  // side door + lights
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.05), new THREE.MeshBasicMaterial({ color: 0xffe0a0, fog: false }));
  door.position.set(1.47, 0.15, 1.15); door.rotation.y = Math.PI / 2; g.add(door);
  g.add(S(0.13, red, [-1.55, 0.35, 0.0], [1, 1, 1], 0));
  g.add(S(0.13, green, [1.55, 0.35, 0.0], [1, 1, 1], 0));
  g.add(S(0.16, basic(0xffffff), [0, 3.0, 7.55], [1, 1, 1], 0));
  g.add(S(0.2, basic(0xfff1b8), [0, -1.3, -3.5], [1, 1, 1], 0.03));
  // searchlight beam
  const beam = beamCone(2.8, 11, 0xd8f4ff, 0.15);
  beam.position.set(0, -1.35, -3.2); beam.rotation.x = -0.22;
  g.add(beam);
  const spot = new THREE.PointLight(0xfff0c8, 70, 26, 2);
  spot.position.set(0.8, -1.0, 2.2); g.add(spot);
  const nav = new THREE.PointLight(accent, 26, 18, 2); nav.position.set(0, 0, 0); g.add(nav);
  return { group: g, rotor, tailRotor, beam, spot, door, nav };
}

// ---------------------------------------------------------------------------
// Nightjar — armoured maglev
// ---------------------------------------------------------------------------
function buildMaglevCar(i, accent, theme) {
  const car = new THREE.Group();
  const dark = toon(0x1c1838), hull = toon(i === 0 ? 0x3a2f6e : 0x2f285c), cream = toon(0xf0e6dc), gold = toon(accent), glass = basic(0xffd27a), cyan = basic(0x8fe8ff);
  // main body (length along X)
  car.add(B(9.6, 2.35, 2.75, hull, [0, 1.3, 0], [0, 0, 0], 0.08));
  car.add(B(9.2, 0.55, 2.5, dark, [0, 0.12, 0], [0, 0, 0], 0.06));
  car.add(B(9.3, 0.35, 2.85, cream, [0, 2.2, 0], [0, 0, 0], 0.05));
  car.add(B(8.8, 0.18, 2.8, gold, [0, 0.72, 0], [0, 0, 0], 0.03));
  // windows along both sides
  for (let k = 0; k < 7; k++) {
    const wx = -3.9 + k * 1.3;
    const w = B(0.95, 0.62, 0.08, glass, [wx, 1.62, 1.385], [0, 0, 0], 0, false);
    car.add(w);
  }
  for (let k = 0; k < 5; k++) {
    const wx = -3.3 + k * 1.5;
    if (i === 0 && k === 4) continue;
    car.add(B(0.95, 0.62, 0.08, glass, [wx, 1.62, -1.385], [0, 0, 0], 0, false));
  }
  // sliding door on the south side (+Z)
  let door = null;
  if (i !== 1) {
    const dx = i === 0 ? 2.0 : 0;
    car.add(B(1.6, 2.0, 0.12, dark, [dx, 1.25, 1.42], [0, 0, 0], 0.04));
    door = B(1.42, 1.86, 0.08, cyan, [dx, 1.25, 1.47], [0, 0, 0], 0.03, false);
    car.add(door);
    car.add(B(1.5, 0.14, 0.14, gold, [dx, 2.28, 1.46], [0, 0, 0], 0.03));
    // door pool light
    const pl = new THREE.PointLight(0x8fe8ff, 12, 7, 2); pl.position.set(dx, 1.3, 2.2); car.add(pl);
  }
  // roof equipment
  car.add(B(1.6, 0.42, 1.7, dark, [-2.4, 2.55, 0], [0, 0, 0], 0.05));
  car.add(B(0.5, 0.9, 0.5, hull, [2.6, 2.8, 0], [0, 0, 0], 0.04));
  // gangway
  car.add(B(0.7, 1.9, 1.7, dark, [4.95, 1.3, 0], [0, 0, 0], 0.04));
  car.add(B(0.7, 1.9, 1.7, dark, [-4.95, 1.3, 0], [0, 0, 0], 0.04));
  // bogies
  for (const bx of [-3.1, 3.1]) {
    car.add(C(0.42, 0.42, 2.5, dark, [bx, -0.25, 0], [Math.PI / 2, 0, 0], 10, 0.04));
  }
  return { car, door };
}

export function buildMaglev(accent = 0xffb347) {
  const g = new THREE.Group();
  const cars = [];
  for (let i = 0; i < 4; i++) {
    const built = buildMaglevCar(i, i === 0 ? accent : 0xd9a441 + 0, null);
    built.car.position.x = -i * 10.25;
    g.add(built.car);
    cars.push(built);
  }
  // aerodynamic nose on lead car (front = -X)
  const lead = cars[0].car;
  const dark = toon(0x1c1838), hull = toon(0x3a2f6e), cream = toon(0xf0e6dc), gold = toon(accent), glass = basic(0xffe3a0);
  lead.add(B(1.7, 2.05, 2.6, hull, [-5.35, 1.25, 0], [0, 0, 0.08], 0.08));
  lead.add(B(1.0, 1.4, 2.3, hull, [-6.15, 1.0, 0], [0, 0, 0.16], 0.08));
  lead.add(B(0.5, 1.9, 2.8, cream, [-5.7, 1.95, 0], [0, 0, -0.35], 0.05));
  lead.add(B(1.1, 0.8, 2.15, glass, [-5.9, 1.62, 0], [0, 0, -0.35], 0.03, false));
  // twin headlights
  for (const sz of [-0.85, 0.85]) {
    lead.add(S(0.22, basic(0xfff3c4), [-6.45, 0.72, sz], [1, 1, 1], 0.03));
  }
  const head = new THREE.PointLight(0xffe2a0, 60, 28, 2); head.position.set(-7.0, 1.2, 0); lead.add(head);
  // headlight beams
  const beamMat = glowMat(0xffe2a0, 0.12);
  for (const sz of [-0.85, 0.85]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 9, 14, 1, true), beamMat);
    cone.rotation.z = Math.PI / 2; cone.position.set(-10.6, 0.72, sz);
    lead.add(cone);
  }
  // roof pantograph
  lead.add(B(0.12, 2.0, 0.12, dark, [-1.3, 3.6, 0], [0, 0, -0.5], 0.03));
  lead.add(B(0.12, 2.0, 0.12, dark, [0.2, 3.6, 0], [0, 0, 0.5], 0.03));
  lead.add(B(2.2, 0.12, 0.5, gold, [0.45, 4.55, 0], [0, 0, 0.08], 0.04));
  // side neon strips per car
  for (const c of cars) {
    c.car.add(B(8.4, 0.09, 0.06, basic(accent), [0, 0.48, 1.42], [0, 0, 0], 0, false));
    c.car.add(B(8.4, 0.09, 0.06, basic(accent), [0, 2.05, 1.42], [0, 0, 0], 0, false));
  }
  return { group: g, cars };
}

// Elevated track, built once per train cutscene (world-space).
export function buildTrack(length = 190, accent = 0xffb347) {
  const g = new THREE.Group();
  const gird = toon(0x241a3c), steel = toon(0x4a3a66), glow = basic(accent);
  g.add(B(length, 0.85, 1.5, gird, [0, 2.15, 0], [0, 0, 0], 0.06));
  g.add(B(length, 0.18, 2.3, steel, [0, 2.6, 0], [0, 0, 0], 0.04));
  g.add(B(length, 0.12, 0.16, glow, [0, 1.78, 0.82], [0, 0, 0], 0, false));
  g.add(B(length, 0.12, 0.16, basic(0x8ff4ff), [0, 1.78, -0.82], [0, 0, 0], 0, false));
  return g;
}

// ---------------------------------------------------------------------------
// Kestrel — Zaibatsu corporate VTOL
// ---------------------------------------------------------------------------
export function buildVtol(accent = 0x3df2ff) {
  const g = new THREE.Group();
  const body = toon(0x1b3a55), white = toon(0xedf2fa), gold = toon(0xf0b44a), dark = toon(0x0d1c2e);
  const glass = basic(0x7df3ff), glow = basic(accent), glowWarm = basic(0xffd88a);
  // fuselage
  g.add(B(2.5, 2.0, 5.4, body, [0, 0, 0.2], [0, 0, 0], 0.08));
  g.add(B(2.2, 1.3, 2.4, body, [0, -0.25, -2.9], [0.14, 0, 0], 0.08));
  g.add(B(2.55, 0.42, 4.2, white, [0, 0.6, 0.5], [0, 0, 0], 0.04));
  g.add(B(2.35, 0.28, 2.4, gold, [0, -0.78, 0.4], [0, 0, 0], 0.04));
  // cockpit
  g.add(B(2.05, 0.95, 1.5, glass, [0, 0.42, -2.75], [0.32, 0, 0], 0.035, false));
  g.add(B(2.1, 0.12, 0.18, dark, [0, 0.12, -3.42], [0, 0, 0], 0.03));
  // stub wings + engine ducts
  const rotors = [];
  for (const sx of [-1, 1]) {
    g.add(B(2.4, 0.34, 1.5, white, [sx * 2.2, 0.35, 0.1], [0, 0, sx * 0.08], 0.06));
    const duct = new THREE.Group();
    duct.position.set(sx * 3.15, 0.42, 0.1);
    duct.add(meshTorus(1.05, 0.26, body, { rot: [Math.PI / 2, 0, 0], seg: 20, outline: 0.05 }));
    duct.add(B(0.3, 0.3, 1.5, dark, [sx * -0.55, 0, 0], [0, 0, 0], 0.04));
    const hub = new THREE.Group();
    for (let i = 0; i < 3; i++) hub.add(B(0.22, 0.05, 1.85, dark, [0, -0.12, 0], [0, i * Math.PI / 3, 0], 0.02));
    hub.add(C(0.2, 0.24, 0.3, gold, [0, 0.06, 0], [0, 0, 0], 8, 0.04));
    duct.add(hub); rotors.push(hub);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.92, 24), glowMat(0xbff6ff, 0.22));
    disc.rotation.x = Math.PI / 2; disc.position.y = -0.16; duct.add(disc);
    const under = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20), glowMat(accent, 0.4));
    under.rotation.x = Math.PI / 2; under.position.y = -0.32; duct.add(under);
    g.add(duct);
    // wingtip nav light
    duct.add(S(0.1, sx < 0 ? basic(0xff4466) : basic(0x55ff99), [sx * 1.25, 0.1, 0], [1, 1, 1], 0));
  }
  // tail
  for (const sx of [-1, 1]) {
    g.add(B(0.24, 1.7, 1.9, body, [sx * 1.15, 0.9, 2.9], [0.25, 0, 0], 0.05));
    g.add(B(0.3, 0.5, 1.3, gold, [sx * 1.2, 1.7, 3.15], [0.25, 0, 0], 0.035));
  }
  g.add(B(2.5, 0.2, 0.7, white, [0, 1.35, 3.0], [0, 0, 0], 0.04));
  // side doors + ramp
  for (const sx of [-1, 1]) {
    g.add(B(0.08, 0.95, 1.0, glowWarm, [sx * 1.27, 0.05, 0.9], [0, 0, 0], 0, false));
  }
  const ramp = B(1.6, 0.12, 1.5, dark, [0, -0.85, 2.55], [-0.55, 0, 0], 0.04);
  g.add(ramp);
  // skids
  for (const sx of [-1, 1]) {
    g.add(C(0.08, 0.08, 3.8, dark, [sx * 1.35, -1.55, 0.3], [Math.PI / 2, 0, 0], 6, 0.035));
    g.add(C(0.06, 0.06, 0.7, dark, [sx * 1.2, -1.25, -1.0], [0, 0, sx * 0.3], 6, 0.03));
    g.add(C(0.06, 0.06, 0.7, dark, [sx * 1.2, -1.25, 1.5], [0, 0, sx * 0.3], 6, 0.03));
  }
  // navigation lights
  g.add(S(0.14, basic(0xff3b5c), [0, 0.1, -3.55], [1, 1, 1], 0));
  g.add(S(0.14, basic(0xffffff), [0, 1.48, 3.0], [1, 1, 1], 0));
  const pl = new THREE.PointLight(accent, 40, 20, 2); pl.position.set(0, -0.4, 0); g.add(pl);
  const under = beamCone(2.2, 8, accent, 0.14); under.position.set(0, -1.0, 0.2); g.add(under);
  return { group: g, rotors, pl, under };
}

// ---------------------------------------------------------------------------
// Gekko — neon hydrofoil
// ---------------------------------------------------------------------------
export function buildHydrofoil(accent = 0x3df2ff) {
  const g = new THREE.Group();
  const hull = toon(0x1d2a4a), dark = toon(0x111730), teal = toon(0x1f9f9a), orange = toon(0xff8a3d);
  const glowP = basic(0xff3d9a), glowC = basic(accent), glowY = basic(0xffd447), warm = basic(0xffd9a0);
  // main hull pointing -Z
  g.add(B(2.3, 0.7, 6.6, hull, [0, 0.45, 0], [0, 0, 0], 0.07));
  g.add(B(1.7, 0.5, 1.7, hull, [0, 0.5, -3.85], [0.22, 0, 0], 0.06));
  g.add(B(0.9, 0.35, 1.0, hull, [0, 0.62, -4.55], [0.3, 0, 0], 0.05));
  g.add(B(2.34, 0.16, 6.3, teal, [0, 0.76, 0.1], [0, 0, 0], 0.035));
  g.add(B(0.14, 0.2, 6.5, glowP, [1.17, 0.34, 0], [0, 0, 0], 0, false));
  g.add(B(0.14, 0.2, 6.5, glowP, [-1.17, 0.34, 0], [0, 0, 0], 0, false));
  // hydrofoil struts + skis
  for (const sz of [-1.6, 1.6]) {
    for (const sx of [-1, 1]) g.add(B(0.12, 0.9, 0.34, dark, [sx * 0.95, -0.25, sz], [0, 0, sx * 0.42], 0.03));
  }
  g.add(B(3.4, 0.12, 0.7, dark, [0, -0.72, -1.6], [0, 0, 0], 0.04));
  g.add(B(3.4, 0.12, 0.9, dark, [0, -0.72, 1.6], [0, 0, 0], 0.04));
  // cabin
  g.add(B(1.7, 0.95, 2.7, hull, [0, 1.32, 0.55], [0, 0, 0], 0.06));
  g.add(B(1.5, 0.62, 1.5, basic(0x5fe8ff), [0, 1.36, -0.85], [0.28, 0, 0], 0.035, false));
  g.add(B(1.8, 0.12, 2.9, teal, [0, 1.84, 0.55], [0, 0, 0], 0.04));
  g.add(B(0.1, 0.13, 2.6, glowC, [0.87, 1.2, 0.55], [0, 0, 0], 0, false));
  g.add(B(0.1, 0.13, 2.6, glowC, [-0.87, 1.2, 0.55], [0, 0, 0], 0, false));
  // rear lantern arch + mast
  g.add(C(0.06, 0.06, 3.2, dark, [0, 2.3, 2.5], [0, 0, 0], 6, 0.03));
  g.add(B(2.6, 0.1, 0.12, dark, [0, 3.1, 2.5], [0, 0, 0], 0.03));
  for (let i = 0; i < 3; i++) {
    const lx = -0.9 + i * 0.9;
    g.add(C(0.015, 0.015, 0.34, dark, [lx, 2.9, 2.5], [0, 0, 0], 4, 0));
    g.add(S(0.25, [glowP, glowY, glowC][i], [lx, 2.55, 2.5], [1, 1.3, 1], 0.03));
  }
  // cargo + lights
  g.add(B(1.5, 0.55, 1.2, orange, [0, 1.05, 2.35], [0, 0, 0], 0.05));
  for (const sz of [-2.2, 2.2]) {
    g.add(S(0.11, basic(0xff4466), [1.0, 0.86, sz], [1, 1, 1], 0));
    g.add(S(0.11, basic(0x55ff99), [-1.0, 0.86, sz], [1, 1, 1], 0));
  }
  const cabinLight = new THREE.PointLight(0x8ff4ff, 22, 12, 2); cabinLight.position.set(0, 1.8, 0); g.add(cabinLight);
  const rearLight = new THREE.PointLight(0xff5bb0, 20, 12, 2); rearLight.position.set(0, 2.2, 2.6); g.add(rearLight);
  return { group: g, cabinLight, rearLight };
}

// Wake rings for the hydrofoil
export function buildWake(color = 0x7af7ff) {
  const g = new THREE.Group();
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.05, 30), glowMat(color, 0.55));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.03;
    g.add(m); rings.push(m);
  }
  return { group: g, rings };
}

// ---------------------------------------------------------------------------
// Aurora — Zaibatsu heavy dropship
// ---------------------------------------------------------------------------
export function buildDropship(accent = 0xffd166) {
  const g = new THREE.Group();
  const hull = toon(0x2c2340), dark = toon(0x171226), cream = toon(0xe9dfd2), crimson = toon(0xd9434a), gold = toon(accent);
  const glass = basic(0x8ff3ff), glow = basic(0xffb347), warm = basic(0xffe0a0);
  // main fuselage
  g.add(B(4.2, 3.4, 8.6, hull, [0, 0, 0.4], [0, 0, 0], 0.1));
  g.add(B(3.6, 2.2, 2.6, hull, [0, -0.45, -5.1], [0.12, 0, 0], 0.1));
  g.add(B(4.3, 0.5, 7.0, cream, [0, 1.15, 0.7], [0, 0, 0], 0.06));
  g.add(B(4.26, 0.34, 5.2, crimson, [0, -0.55, 1.2], [0, 0, 0], 0.05));
  g.add(B(4.36, 0.2, 8.0, gold, [0, 1.62, 0.4], [0, 0, 0], 0.05));
  // cockpit
  g.add(B(3.3, 1.1, 1.8, glass, [0, 0.55, -4.75], [0.34, 0, 0], 0.04, false));
  g.add(B(3.4, 0.2, 0.3, dark, [0, 0.0, -5.62], [0, 0, 0], 0.04));
  // stub wings + engines
  const rotors = [];
  for (const sx of [-1, 1]) {
    g.add(B(3.2, 0.6, 2.4, hull, [sx * 3.2, 0.6, 0.9], [0, 0, sx * 0.06], 0.08));
    g.add(B(2.6, 0.25, 2.6, cream, [sx * 3.2, 0.95, 0.9], [0, 0, sx * 0.06], 0.04));
    const eng = new THREE.Group(); eng.position.set(sx * 4.1, 0.5, 0.9);
    eng.add(meshTorus(1.05, 0.3, dark, { rot: [Math.PI / 2, 0, 0], seg: 20, outline: 0.06 }));
    const hub = new THREE.Group();
    for (let i = 0; i < 4; i++) hub.add(B(0.26, 0.06, 1.9, dark, [0, -0.12, 0], [0, i * Math.PI / 4, 0], 0.02));
    eng.add(hub); rotors.push(hub);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.92, 24), glowMat(0xffd9a0, 0.25));
    disc.rotation.x = Math.PI / 2; disc.position.y = -0.18; eng.add(disc);
    const jet = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20), glowMat(0xffa63d, 0.5));
    jet.rotation.x = Math.PI / 2; jet.position.y = -0.36; eng.add(jet);
    g.add(eng);
    // tilt thruster pods at rear
    const pod = new THREE.Group(); pod.position.set(sx * 2.7, 0.2, 3.7);
    pod.add(C(0.62, 0.72, 2.0, dark, [0, 0, 0], [Math.PI / 2, 0, 0], 10, 0.06));
    pod.add(C(0.5, 0.5, 0.1, glow, [0, 0, 1.02], [Math.PI / 2, 0, 0], 10, 0, false));
    g.add(pod);
  }
  // tail
  g.add(B(3.6, 0.55, 2.2, hull, [0, 0.7, 4.9], [0, 0, 0], 0.07));
  for (const sx of [-1, 1]) {
    const fin = B(0.3, 2.6, 2.1, crimson, [sx * 1.75, 1.75, 4.8], [-0.3, 0, sx * 0.24], 0.06);
    g.add(fin);
    g.add(B(0.34, 0.6, 1.2, gold, [sx * 1.95, 3.0, 5.2], [-0.3, 0, sx * 0.24], 0.04));
  }
  // rear ramp + hold glow
  const ramp = new THREE.Group(); ramp.position.set(0, -1.55, 4.3); ramp.rotation.x = 0.95;
  ramp.add(B(2.8, 0.2, 2.6, dark, [0, 0, -1.2], [0, 0, 0], 0.05));
  ramp.add(B(2.3, 0.06, 2.0, warm, [0, 0.13, -1.2], [0, 0, 0], 0, false));
  g.add(ramp);
  const hold = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), new THREE.MeshBasicMaterial({ color: 0xffd591, fog: false }));
  hold.position.set(0, -0.5, 4.52); g.add(hold);
  // skids
  for (const sx of [-1, 1]) {
    g.add(C(0.1, 0.1, 5.4, dark, [sx * 2.0, -2.25, 0.4], [Math.PI / 2, 0, 0], 6, 0.04));
    g.add(C(0.08, 0.08, 0.9, dark, [sx * 1.8, -1.85, -1.5], [0, 0, sx * 0.25], 6, 0.035));
    g.add(C(0.08, 0.08, 0.9, dark, [sx * 1.8, -1.85, 2.0], [0, 0, sx * 0.25], 6, 0.035));
  }
  // lights
  g.add(S(0.16, basic(0xff3b5c), [0, -0.6, -5.9], [1, 1, 1], 0));
  g.add(S(0.16, basic(0xffffff), [0, 3.1, 5.25], [1, 1, 1], 0));
  g.add(S(0.16, basic(0xffffff), [2.95, 3.1, 0.9], [1, 1, 1], 0));
  g.add(S(0.16, basic(0xffffff), [-2.95, 3.1, 0.9], [1, 1, 1], 0));
  const pl = new THREE.PointLight(accent, 50, 28, 2); pl.position.set(0, 0, 0); g.add(pl);
  const holdL = new THREE.PointLight(0xffcf8a, 40, 16, 2); holdL.position.set(0, -0.6, 5.3); g.add(holdL);
  const spot = beamCone(3.2, 12, accent, 0.13); spot.position.set(0, -2.1, 0); g.add(spot);
  return { group: g, rotors, ramp, pl, holdL, spot, hold };
}

// ---------------------------------------------------------------------------
// Simple stylised people (Vanta, Gekko) + hologram Mira
// ---------------------------------------------------------------------------
export function buildFigure(opts = {}) {
  const coat = toon(opts.coat ?? 0x2a2a44), pants = toon(opts.pants ?? 0x1a1a2e), skin = toon(opts.skin ?? 0xe8b89a);
  const accent = toon(opts.accent ?? 0xffb347), dark = toon(0x14121f);
  const g = new THREE.Group();
  const rig = new THREE.Group(); g.add(rig);
  // legs
  for (const sx of [-1, 1]) {
    rig.add(B(0.26, 0.86, 0.28, pants, [sx * 0.18, 0.43, 0], [0, 0, 0], 0.045));
    rig.add(B(0.3, 0.2, 0.44, dark, [sx * 0.18, 0.1, -0.04], [0, 0, 0], 0.04));
  }
  // torso / coat
  rig.add(B(0.72, 0.86, 0.42, coat, [0, 1.3, 0], [0, 0, 0], 0.055));
  rig.add(B(0.78, 0.3, 0.46, accent, [0, 1.05, 0], [0, 0, 0], 0.04));
  rig.add(B(0.2, 0.7, 0.08, accent, [0, 1.4, -0.23], [0, 0, 0], 0.03));
  // long coat tails
  if (opts.coatTails !== false) {
    rig.add(B(0.7, 0.95, 0.12, coat, [0, 0.62, 0.24], [0.2, 0, 0], 0.045));
  }
  // arms
  const armL = new THREE.Group(); armL.position.set(-0.46, 1.68, 0);
  armL.add(B(0.22, 0.8, 0.26, coat, [0, -0.4, 0], [0, 0, 0], 0.045));
  armL.add(B(0.22, 0.22, 0.26, accent, [0, -0.44, 0], [0, 0, 0], 0.035));
  armL.add(S(0.13, skin, [0, -0.86, 0], [1, 1, 1], 0.03));
  armL.rotation.set(opts.armLx ?? 0.1, 0, -0.12);
  rig.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.46, 1.68, 0);
  armR.add(B(0.22, 0.8, 0.26, coat, [0, -0.4, 0], [0, 0, 0], 0.045));
  armR.add(B(0.22, 0.22, 0.26, accent, [0, -0.44, 0], [0, 0, 0], 0.035));
  armR.add(S(0.13, skin, [0, -0.86, 0], [1, 1, 1], 0.03));
  armR.rotation.set(opts.armRx ?? 0.1, 0, 0.12);
  rig.add(armR);
  // head
  rig.add(C(0.11, 0.13, 0.16, skin, [0, 1.82, 0], [0, 0, 0], 7, 0.03));
  rig.add(S(0.28, skin, [0, 2.08, 0], [1, 1.08, 1], 0.045));
  if (opts.hat) {
    rig.add(C(0.62, 0.64, 0.08, accent, [0, 2.28, 0], [0, 0, 0], 12, 0.04));
    rig.add(C(0.3, 0.34, 0.34, accent, [0, 2.44, 0], [0, 0, 0], 10, 0.045));
    rig.add(B(0.64, 0.07, 0.64, dark, [0, 2.32, 0], [0, 0, 0], 0.03));
    rig.add(B(0.3, 0.1, 0.3, dark, [0, 2.06, -0.2], [0, 0, 0], 0.025));
  } else {
    rig.add(B(0.54, 0.2, 0.56, dark, [0, 2.28, 0.02], [0.1, 0, 0], 0.04));
    rig.add(B(0.32, 0.7, 0.2, dark, [0, 1.98, 0.26], [0.15, 0, 0], 0.04));
    // mask / visor
    rig.add(B(0.5, 0.24, 0.14, dark, [0, 2.08, -0.24], [0, 0, 0], 0.035));
    rig.add(B(0.36, 0.07, 0.04, basic(opts.visor ?? 0xff3b3b), [0, 2.14, -0.32], [0, 0, 0], 0, false));
  }
  return { group: g, rig, armL, armR };
}

export function buildHoloMira(accent = 0x3df2ff) {
  const g = new THREE.Group();
  const matA = new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const matB = new THREE.MeshBasicMaterial({ color: 0xff4f9a, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const fig = new THREE.Group();
  // stylised holographic woman: long coat, long hair, holding a datapad
  const add = (geoLike, mat) => { fig.add(geoLike); traverseMat(geoLike, mat); return geoLike; };
  function traverseMat(obj, mat) {
    obj.traverse((o) => {
      if (o.isMesh) {
        if (o.material === OUTLINE_MAT) { o.visible = false; return; }
        o.material = mat; o.castShadow = false;
      }
    });
  }
  // legs
  for (const sx of [-1, 1]) add(B(0.2, 1.05, 0.22, matA, [sx * 0.16, 0.54, 0], [0, 0, 0], 0.03, false), matA);
  // coat / dress
  add(B(0.62, 0.7, 0.34, matA, [0, 1.55, 0], [0, 0, 0], 0.035, false), matB);
  const skirt = meshCone(0.62, 1.1, matA, { pos: [0, 0.95, 0], seg: 8, outline: 0.03, shadow: false });
  fig.add(skirt); traverseMat(skirt, matB);
  // arms
  add(B(0.16, 0.72, 0.18, matA, [-0.44, 1.6, -0.1], [-0.7, 0, -0.1], 0.03, false), matB);
  add(B(0.16, 0.72, 0.18, matA, [0.44, 1.45, -0.35], [-1.1, 0, 0.2], 0.03, false), matB);
  // datapad
  add(B(0.42, 0.28, 0.04, matA, [0.52, 1.42, -0.72], [-1.1, 0.2, 0], 0.02, false), matA);
  // head + hair
  add(S(0.25, matA, [0, 2.2, 0], [1, 1.12, 1], 0.035), matB);
  add(B(0.52, 0.9, 0.2, matA, [0, 2.0, 0.22], [0.12, 0, 0], 0.035, false), matB);
  for (const sx of [-1, 1]) add(B(0.14, 0.8, 0.18, matA, [sx * 0.3, 2.02, 0.06], [0, 0, sx * 0.08], 0.03, false), matB);
  // visor glow
  add(B(0.3, 0.06, 0.05, matA, [0, 2.24, -0.23], [0, 0, 0], 0, false), matA);
  g.add(fig);
  // giant holo label
  const tex = makeSignTexture('MIRA', { color: '#ff4f9a', bg: '#0a0618' });
  const aspect = tex.userData.aspect;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6 / aspect), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95, fog: false, side: THREE.DoubleSide }));
  panel.position.set(0, 3.75, 0);
  panel.rotation.y = Math.PI; // face the same way as the figure (towards the camera)
  g.add(panel);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.06, 6, 36), matA);
  frame.rotation.x = Math.PI / 2; frame.position.y = 0.4; g.add(frame);
  const frame2 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.04, 6, 32), matB);
  frame2.rotation.x = Math.PI / 2; frame2.position.y = 0.24; g.add(frame2);
  // scan rings
  const scans = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 0.84, 30), matA.clone());
    m.rotation.x = -Math.PI / 2; g.add(m); scans.push(m);
  }
  const pl = new THREE.PointLight(accent, 55, 24, 2); pl.position.set(0, 2.4, 0); g.add(pl);
  return { group: g, fig, panel, frame, frame2, scans, pl, matA, matB };
}

// Rocket / missile streak model
export function buildMissileModel(color = 0xfff0c0) {
  const g = new THREE.Group();
  g.add(C(0.09, 0.12, 0.9, toon(0x2a2a3e), [0, 0, 0], [Math.PI / 2, 0, 0], 6, 0.03));
  g.add(S(0.16, basic(color), [0, 0, -0.5], [1, 1, 1.3], 0));
  g.add(S(0.2, basic(0xff7a3d), [0, 0, 0.55], [1, 1, 1.8], 0));
  return g;
}
