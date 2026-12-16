import * as THREE from 'three';
import { toon, basic, meshBox, meshCyl, meshSphere, meshTorus } from './gfx.js';
import { WEAPONS, WEAPON_GLOW, buildWeaponPickupModel } from './weapons.js';

const PICKUP_INFO = {
  ammo: { label: 'AMMO', color: 0xffd45c, beam: 0xffc247 },
  ammoBig: { label: 'AMMO CACHE', color: 0xffb347, beam: 0xff9f3d },
  med: { label: 'MEDKIT', color: 0x7dffb2, beam: 0x52f59a },
  armor: { label: 'PLATE', color: 0x6fe8ff, beam: 0x35d6ff },
};

function makeLabel(text, cssColor) {
  const c = document.createElement('canvas');
  c.width = 320; c.height = 92;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  // slanted tag
  ctx.beginPath();
  ctx.moveTo(26, 12); ctx.lineTo(312, 12); ctx.lineTo(294, 80); ctx.lineTo(8, 80); ctx.closePath();
  ctx.fillStyle = 'rgba(8,7,22,0.86)'; ctx.fill();
  ctx.strokeStyle = cssColor; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = cssColor;
  ctx.font = '700 46px "Bebas Neue", "Rajdhani", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 160, 48);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.445), mat);
  mesh.renderOrder = 7;
  return mesh;
}

function buildModel(type, weaponId) {
  const g = new THREE.Group();
  if (type === 'weapon') {
    const m = buildWeaponPickupModel(weaponId);
    m.rotation.y = Math.PI / 2;
    m.rotation.z = 0.14;
    g.add(m);
    g.scale.setScalar(1.15);
    return g;
  }
  if (type === 'ammo' || type === 'ammoBig') {
    const big = type === 'ammoBig';
    const s = big ? 1.25 : 1;
    const dark = toon(0x23263f), olive = toon(big ? 0xff9f3d : 0x4a5a4a), yellow = basic(0xffd45c), white = toon(0xf1ece2);
    const body = meshBox(0.9 * s, 0.46 * s, 0.58 * s, olive, { outline: 0.04 });
    g.add(body);
    g.add(meshBox(0.94 * s, 0.1 * s, 0.62 * s, dark, { pos: [0, 0.25 * s, 0], outline: 0.035 }));
    g.add(meshBox(0.22 * s, 0.48 * s, 0.6 * s, yellow, { pos: [0, 0, 0], outline: 0, shadow: false }));
    g.add(meshBox(0.94 * s, 0.12 * s, 0.63 * s, dark, { pos: [0, -0.1 * s, 0], outline: 0.03 }));
    for (const sx of [-0.3, 0.3]) g.add(meshBox(0.12 * s, 0.16 * s, 0.1 * s, white, { pos: [sx * s, 0.04 * s, 0.3 * s], outline: 0.025 }));
    if (big) {
      for (let i = 0; i < 3; i++) g.add(meshCyl(0.055, 0.055, 0.3, yellow, { pos: [-0.3 + i * 0.3, 0.42, -0.12 + i * 0.1], rot: [0, 0, Math.PI / 2], seg: 6, outline: 0.02 }));
      g.add(meshBox(1.02, 0.07, 0.66, basic(0xffd45c), { pos: [0, -0.22, 0], outline: 0, shadow: false }));
    }
    return g;
  }
  if (type === 'med') {
    const white = toon(0xf2efe9), mint = toon(0x7dffb2), dark = toon(0x1e2338), pink = basic(0xff4f7a);
    g.add(meshBox(0.72, 0.46, 0.5, white, { outline: 0.045 }));
    g.add(meshBox(0.78, 0.1, 0.56, dark, { pos: [0, 0.25, 0], outline: 0.035 }));
    g.add(meshBox(0.3, 0.1, 0.05, pink, { pos: [0, 0.0, 0.26], outline: 0 }));
    g.add(meshBox(0.1, 0.3, 0.05, pink, { pos: [0, 0.0, 0.26], outline: 0 }));
    g.add(meshBox(0.74, 0.06, 0.52, mint, { pos: [0, -0.14, 0], outline: 0, shadow: false }));
    g.add(meshBox(0.2, 0.1, 0.08, dark, { pos: [0, 0.3, 0], outline: 0.03 }));
    return g;
  }
  if (type === 'armor') {
    const cyan = toon(0x35c8e8), white = toon(0xf1ecff), dark = toon(0x1c2238), glow = basic(0x8ff4ff);
    // stylised chest plate / shield
    g.add(meshBox(0.86, 0.72, 0.18, cyan, { outline: 0.05 }));
    g.add(meshBox(0.96, 0.24, 0.24, white, { pos: [0, 0.28, 0], outline: 0.04 }));
    g.add(meshBox(0.56, 0.16, 0.22, dark, { pos: [0, -0.32, 0], outline: 0.035 }));
    g.add(meshBox(0.12, 0.52, 0.22, glow, { pos: [0, 0, 0], outline: 0, shadow: false }));
    g.add(meshBox(0.58, 0.1, 0.22, dark, { pos: [0, 0.06, 0], outline: 0.03 }));
    return g;
  }
  return g;
}

export class Pickup {
  constructor(game, spec) {
    this.game = game;
    this.world = game.world;
    this.type = spec.type;
    this.weaponId = spec.weapon || null;
    this.x = spec.x; this.z = spec.z;
    this.taken = false;
    this.bobPhase = Math.random() * Math.PI * 2;
    let color, beamColor, labelText, cssColor;
    if (this.type === 'weapon') {
      const w = WEAPONS[this.weaponId];
      color = WEAPON_GLOW[this.weaponId];
      beamColor = color;
      labelText = w.name;
      cssColor = '#' + color.toString(16).padStart(6, '0');
    } else {
      const info = PICKUP_INFO[this.type];
      color = info.color; beamColor = info.beam; labelText = info.label;
      cssColor = '#' + color.toString(16).padStart(6, '0');
    }
    this.color = color;
    this.root = new THREE.Group();
    this.root.position.set(this.x, 0, this.z);
    this.model = buildModel(this.type, this.weaponId);
    const isWeapon = this.type === 'weapon';
    this.baseY = isWeapon ? 1.15 : 0.75;
    this.model.position.y = this.baseY;
    this.root.add(this.model);
    // vertical pickup beam + floor ring
    const beamMat = new THREE.MeshBasicMaterial({ color: beamColor, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.34, 3.4, 10, 1, true), beamMat);
    beam.position.y = 1.7;
    this.root.add(beam);
    this.beamMat = beamMat;
    const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.74, 22), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06;
    this.root.add(ring);
    this.ring = ring;
    const ring2Mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 5, 20), ring2Mat);
    ring2.rotation.x = Math.PI / 2; ring2.position.y = isWeapon ? 0.95 : 0.55;
    this.root.add(ring2);
    this.ring2 = ring2;
    this.label = makeLabel(labelText, cssColor);
    this.label.position.y = isWeapon ? 2.25 : 1.62;
    this.root.add(this.label);
    this.world.root.add(this.root);
  }

  update(dt, t, camera) {
    if (this.taken) return;
    this.bobPhase += dt;
    const bob = Math.sin(t * 2.2 + this.bobPhase) * 0.12;
    this.model.position.y = this.baseY + bob;
    this.model.rotation.y += dt * (this.type === 'weapon' ? 0.9 : 0.55);
    if (this.type === 'med' || this.type === 'armor') this.model.rotation.y = Math.sin(t * 1.3 + this.bobPhase) * 0.35;
    this.ring.rotation.z = t * 0.6;
    const s = 1 + 0.08 * Math.sin(t * 3 + this.bobPhase);
    this.ring.scale.setScalar(s);
    this.beamMat.opacity = 0.18 + 0.08 * Math.sin(t * 2.6 + this.bobPhase);
    if (camera) this.label.quaternion.copy(camera.quaternion);
  }

  collect() {
    if (this.taken) return;
    this.taken = true;
    this.root.visible = false;
  }
}
