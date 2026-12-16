# GOTTA GET OUT — とにかく脱出

A cel-shaded anime-style first-person shooter built with Vite + Three.js. You are **Rook** of Nightjar-7. Five extractions. Every single one goes wrong.

## Run

### Campaign (single-player)

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production bundle in dist/
npm run preview   # serve the production build
```

### Multiplayer arena

The branch adds an authoritative WebSocket deathmatch server (`server/index.js`, `/ws`) for the **NEON FOUNDRY** arena.

```bash
npm run build     # build the client into dist/
npm run server    # serve dist/ + WebSocket arena on http://localhost:8080 (alias: npm start)
```

Open the same URL from each player's browser and pick **MULTIPLAYER ARENA** on the title screen. In the lobby set your callsign and server URL (defaults to the page's host + `/ws`), connect, and the match starts automatically. When the server is empty it fills the arena with 3 bots so you can play solo; more humans replace nothing — up to 8 players share the map.

- **Development:** run `npm run dev` (Vite on `:5173`) and `npm run server` together in separate terminals. Vite proxies `/ws` to `ws://localhost:8080`.
- **Server options:** environment variables `PORT` (default `8080`), `FRAG_LIMIT` (default `25`), `TIME_LIMIT_MIN` (default `5`), `BOTS` (default `3`, max 4). `GET /health` and `GET /api/status` report room state.
- **Match rules:** free-for-all deathmatch on a 31×25 mirrored arena; all four weapons are available on spawn with fresh ammo; weapon caches refill reserve ammo; medkits, armor, ammo boxes and destructible barrels respawn on timers. Respawn is 3.5s with brief spawn protection; the match ends at the frag or time limit and auto-restarts after 10s.
- **Server authority:** the room resolves hitscan (including rail pierce, headshots, shotgun falloff and barrel chain explosions), pickups, deaths, respawns, scoring and bot AI. Clients predict movement and send inputs at 20 Hz, then send fire intent for the server to resolve.

### Tests

```bash
npm test          # campaign level validation + arena map/room/WebSocket tests (node:test)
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
| `Esc` | Pause / leave arena |
| `Space` (in cutscenes) | Skip cutscene |
| `M` | Mute |

Arena controls match the campaign (WASD, mouse look, LMB fire, RMB aim, Shift sprint, Space jump, Ctrl/C crouch, R reload, 1–4/Q/wheel weapon switch). The HUD shows the live scoreboard, match timer, ping, kill feed, death/respawn overlay and end-of-match results.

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
src/arena.js        Arena client: WebSocket, remotes, pickups/barrels, shot prediction
src/levels.js       5 level grids, themes, enemy/weapon/extraction data + shared arena alias
src/shared/arena-map.js  Canonical NEON FOUNDRY layout, collision/AI helpers, spawns/pickups
src/shared/weapon-defs.js  Shared weapon stats used by client and server
server/index.js     HTTP static host + WebSocket arena server
server/arena_room.js  Authoritative match, combat, pickups, barrels, bots
server/map.js       Server collision/raycast/pathfinding wrapper over shared map helpers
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
tests/arena.test.mjs   Arena map, room logic and live WebSocket tests
```

## Debug hooks (for automated checks)

`window.__GGO__` exposes a debug API when the page loads: `manual(true)` pauses the RAF loop so `step(dt, n)` can advance deterministically; `startLevel(i)`, `teleport(x, z)`, `triggerExtraction()`, `finishCutscene()`, `killAll()`, `damageBoss(n)`, `god(bool)`, `hurt(n)`, `state()`, and more. Arena-specific hooks: `openArena()`, `connectArena(url, name)`, `arenaState()`, `leaveArena()`. Errors captured during a run are in `__GGO_ERRORS__` / `__GGO_ERROR_COUNT__()`.
