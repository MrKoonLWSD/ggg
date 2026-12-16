// Pure weapon tuning data shared by the campaign and the multiplayer arena.
// No THREE.js imports here: the authoritative game server imports this module
// directly in Node, while the client re-exports it from src/weapons.js.

// rpm = rounds per minute, damage is per pellet.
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
