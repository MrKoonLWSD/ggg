# GOTTA GET OUT — とにかく脱出

A cel-shaded anime-style first-person shooter built with Vite + Three.js. You are **Rook** of Nightjar-7. Five extractions. Every single one goes wrong.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production bundle in dist/
npm run preview   # serve the production build
npm run test      # level-data validation tests (node:test)
```

Desktop browser with mouse + keyboard recommended (pointer lock is used for mouse look).

## Controls

| Input | Action |
| --- | --- |
| `W A S D` | Move |
| Mouse | Look |
| `LMB` | Fire |
| `RMB` | Aim down sights (rail rifle scopes in) |
| `Shift` | Sprint |
| `Space` | Jump |
| `Ctrl` / `C` | Crouch |
| `R` | Reload |
| `1`–`4` / `Q` / wheel | Switch weapon |
| `E` | Call extraction (on the pad) |
| `Esc` | Pause |
| `Space` (in cutscenes) | Skip cutscene |
| `M` | Mute |

## Missions

1. **COLD OPEN** — Pier 9 docks, night. Your chopper gets a missile.
2. **DEAD LINE** — Kagerō rail yard, sunset. The maglev leaves without you.
3. **GLASSHOUSE** — Zaibatsu Spire, night. The VTOL is a trap.
4. **UNDERTOW** — Neon Bazaar, rain. Gekko's boat meets a gunship.
5. **HEAVEN'S GATE** — Orbital lift at dawn. WARDEN, a three-phase boss, then the ending.

Each mission is a race across the level to a marked extraction pad. At the pad press `E` to trigger a short in-engine cutscene, then continue from the results screen.

## Arsenal & pickups

- **KITSUNE-9** pistol — infinite reserve, starting sidearm.
- **ARASHI-30** assault rifle — unlocks from Mission 2.
- **ONI-12** shotgun — unlocks from Mission 3.
- **TENGU-5** rail rifle — pierces targets, scoped; unlocks from Mission 4.

Weapon pickups grant the gun or refill ammo if you already own it. Pickups on the map: `m`/`M` ammo boxes, `+` medkit, `A` armor plate. Red barrels explode, damaging enemies and Rook alike.

## Difficulty

`RECRUIT`, `AGENT`, `NIGHTMARE` — selectable in the mission briefing; scales enemy damage, enemy health, and pickup generosity.

## Project layout

```
index.html          DOM shell: HUD, menus, overlays
src/style.css       UI styling (HUD, screens, overlays)
src/main.js         Boot + RAF loop + debug hooks
src/game.js         Game state machine, camera/player, boss, debug API
src/levels.js       5 level grids, themes, enemy/weapon/extraction data
src/world.js        World construction, collision, raycasts, obstacles
src/worldart.js     Modular level art kit (walls, floors, skyline)
src/worldprops.js   Props (crates, barrels, vehicles, torii, etc.)
src/worlddecor.js   Extraction pad, lanterns, holograms, torii
src/enemies.js      Enemy definitions and AI (grunt, breacher, drone, boss)
src/enemy_models.js Procedural enemy models
src/weapons.js      Weapon definitions + first-person viewmodels
src/combat.js       Firing, hit detection, pickups, damage, explosions
src/cutscenes.js    In-engine extraction/boss/final cutscenes
src/cutscene_models.js  Chopper, maglev, VTOL, hydrofoil, dropship, holo-Mira, WARDEN
src/gfx.js          Toon materials, outlines, particles, tracers, explosions, sky
src/audio.js        Procedural WebAudio SFX + music
src/ui.js           HUD/menu controller
tests/levels.test.mjs  Level validation tests
```

## Debug hooks (for automated checks)

`window.__GGO__` exposes a debug API when the page loads: `manual(true)` pauses the RAF loop so `step(dt, n)` can advance deterministically; `startLevel(i)`, `teleport(x, z)`, `triggerExtraction()`, `finishCutscene()`, `killAll()`, `damageBoss(n)`, `god(bool)`, `hurt(n)`, `state()`, and more. Errors captured during a run are in `__GGO_ERRORS__` / `__GGO_ERROR_COUNT__()`.
