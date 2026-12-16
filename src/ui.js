// DOM / HUD / menu controller for GOTTA GET OUT.
import { LEVELS } from './levels.js';
import { WEAPONS, WEAPON_ORDER } from './weapons.js';
import { DIFFS } from './game.js';
import { currentSpread } from './combat.js';

const $ = (id) => document.getElementById(id);
const cssColor = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);

const SHORT_OBJECTIVES = [
  'REACH THE EXTRACTION PAD',
  'REACH PLATFORM 7',
  'REACH THE ROOFTOP PAD',
  'REACH LOCK 13',
  "REACH HEAVEN'S GATE",
];

const HIT_COLORS = { hit: '#f6f9ff', head: '#ffd166', kill: '#ff3d6e' };

function makeEl(tag, cls, html) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (html != null) el.innerHTML = html;
  return el;
}

const COMPASS_PX = 4.2;        // pixels per degree
const COMPASS_W = 396;
const COMPASS_CENTER = COMPASS_W / 2;
const SCREENS = ['title', 'arena', 'select', 'briefing', 'pause', 'dead', 'results', 'ending'];

function defaultArenaUrl() {
  if (typeof location === 'undefined') return 'ws://localhost:8080/ws';
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  const host = location.host || 'localhost:8080';
  return `${proto}//${host}/ws`;
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function wrapDeg(d) {
  d = ((d + 180) % 360 + 360) % 360 - 180;
  return d;
}

function threatFor(level) {
  let n = 0;
  for (const row of level.grid) for (const ch of row) if (ch === 'a' || ch === 'h' || ch === 'd') n++;
  return Math.max(1, Math.min(5, Math.round(n / 6)));
}

export class UI {
  constructor() {
    this.game = null;
    this.screen = null;
    this.compassTicks = [];
    this.hitT = 0;
    this.hitScale = 1;
    this.dmgT = 0;
    this.dmgK = 0;
    this.bossPulseT = 0;
    this.bossBar = null;
    this.tcTimer = 0;
    this._wallLast = 0;
    this.hintTimer = 0;
    this.floaters = [];
    this.tcT = 0;
    this.tcDur = 4.4;
    this.fadeT = 0;
    this.fadeDur = 0.75;
    this.fadeMode = 'level';
    this._cache = {};
    this._built = false;
  }

  // Called once after Game exists.
  init() {
    if (this._built) return;
    this._built = true;
    this.hud = $('hud');
    this.overlay = $('overlay');
    this.fadeEl = $('fade');
    this.letterboxEl = $('letterbox');
    this.crosshair = $('crosshair');
    this.hitmarker = $('hitmarker');
    this.reloadBar = $('reload-bar');
    this.promptEl = $('prompt');
    this.promptText = $('prompt-text');
    this.vitals = $('vitals');
    this.weaponHud = $('weapon-hud');
    this.bossBarEl = $('boss-bar');
    this.scopeOverlay = $('scope-overlay');
    this.subtitleEl = $('subtitle');
    this.skipHint = $('skip-hint');
    this.titleCard = $('title-card');
    this.controlsHint = $('controls-hint');
    this.compassStrip = $('compass-strip');
    this.compassObj = $('compass-obj');
    this.toastsEl = $('toasts');
    this.feedEl = $('feed');
    this.arenaBoardEl = $('arena-board');
    this.arenaDeathEl = $('arena-death');
    this.arenaResultEl = $('arena-result');

    // dynamic: lock hint + damage vignette
    this.lockHint = makeEl('div', 'hidden', 'CLICK TO ENGAGE MOUSE LOOK');
    this.lockHint.id = 'lock-hint';
    this.overlay.appendChild(this.lockHint);
    this.dmgEl = makeEl('div', '');
    this.dmgEl.id = 'dmg-flash';
    this.overlay.appendChild(this.dmgEl);

    this._buildCompass();
    this._buildSlots();
    this._bind();
    this._titleCache = {};
    this.syncMute();
  }

  // -------------------------------------------------------------------------
  // Build static bits
  // -------------------------------------------------------------------------
  _buildCompass() {
    const strip = this.compassStrip;
    strip.style.width = `${720 * COMPASS_PX}px`;
    const names = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    let html = '';
    for (let copy = 0; copy < 2; copy++) {
      for (let b = 0; b < 360; b += 15) {
        const left = ((b + copy * 360) * COMPASS_PX).toFixed(2);
        const idx = b / 45;
        const card = Number.isInteger(idx);
        const cls = card ? `c-tick major card${b === 0 ? ' n' : ''}` : 'c-tick';
        const label = card ? names[idx] : '';
        html += `<div class="${cls}" style="left:${left}px">${label ? `<span>${label}</span>` : ''}</div>`;
      }
    }
    strip.innerHTML = html;
  }

  _buildSlots() {
    const el = $('slots');
    el.innerHTML = '';
    this.slotEls = {};
    for (let i = 0; i < WEAPON_ORDER.length; i++) {
      const id = WEAPON_ORDER[i];
      const def = WEAPONS[id];
      const s = makeEl('div', 'slot', `
        <span class="slot-key">${i + 1}</span>
        <span class="slot-name">${def.name.split('-')[0]}</span>
        <span class="slot-ammo">—</span>`);
      s.dataset.id = id;
      el.appendChild(s);
      this.slotEls[id] = { root: s, ammo: s.querySelector('.slot-ammo') };
    }
  }

  _bind() {
    const g = () => this.game;
    const click = (id, fn) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const game = g();
        try { game.audio.init(); } catch (err) { /* ignore */ }
        fn(game, e);
      });
    };

    click('btn-start', (game) => { game.audio.play('confirm'); game.openSelect(); });
    click('btn-title-arena', (game) => { game.audio.play('confirm'); game.openArena(); });
    click('btn-arena-back', (game) => { game.quitToTitle(); });
    click('btn-arena-connect', (game) => {
      const nameEl = $('arena-name');
      const urlEl = $('arena-url');
      const name = ((nameEl && nameEl.value) || '').trim() || 'ROOK';
      let url = ((urlEl && urlEl.value) || '').trim();
      if (!url) url = defaultArenaUrl();
      if (!/^wss?:\/\//i.test(url)) url = (location.protocol === 'https:' ? 'wss://' : 'ws://') + url;
      try { localStorage.setItem('ggo_callsign_v1', name); } catch (e) { /* ignore */ }
      game.connectArena(url, name);
    });
    for (const id of ['arena-name', 'arena-url']) {
      const el = $(id);
      if (!el) continue;
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); const b = $('btn-arena-connect'); if (b) b.click(); }
      });
      el.addEventListener('click', (e) => e.stopPropagation());
    }
    click('btn-howto', (game) => {
      game.audio.play('ui');
      $('howto-panel').classList.toggle('hidden');
    });
    const soundBtns = ['btn-sound', 'btn-pause-sound'];
    for (const id of soundBtns) click(id, (game) => game.toggleMute());

    click('btn-select-back', (game) => { game.backToTitle(); });
    click('btn-brief-back', (game) => {
      game.audio.play('ui');
      game.state = 'select';
      game.openSelect();
    });
    click('btn-deploy', (game) => { game.startLevel(game.levelIndex); });

    click('btn-resume', (game) => game.resume());
    click('btn-pause-restart', (game) => {
      this.hideScreens();
      game.startLevel(game.levelIndex);
    });
    click('btn-pause-quit', (game) => game.quitToTitle());

    click('btn-retry', (game) => game.restartLevel());
    click('btn-retry-boss', (game) => game.retryBossCheckpoint());
    click('btn-dead-quit', (game) => game.quitToTitle());

    click('btn-next-results', (game) => { game.audio.play('confirm'); game.nextMission(); });
    click('btn-results-title', (game) => game.quitToTitle());

    click('btn-ending-title', (game) => game.quitToTitle());
    click('btn-ending-select', (game) => { game.quitToTitle(); game.openSelect(); });
  }

  // -------------------------------------------------------------------------
  // Screens
  // -------------------------------------------------------------------------
  _showScreen(name) {
    for (const s of SCREENS) {
      const el = $(`screen-${s}`);
      if (el) el.classList.toggle('hidden', s !== name);
    }
    this.screen = name;
  }

  hideScreens() {
    for (const s of SCREENS) {
      const el = $(`screen-${s}`);
      if (el) el.classList.add('hidden');
    }
    this.screen = null;
  }

  showTitle() {
    this._showScreen('title');
    this.hideHud();
    this._titleCache = {};
    $('howto-panel').classList.add('hidden');
    const game = this.game;
    const btn = $('btn-start');
    if (btn) btn.textContent = game && game.unlocked > 1 ? `CONTINUE · M0${Math.min(LEVELS.length, game.unlocked)}` : 'START OPERATION';
    this.syncMute();
  }

  _renderSelect() {
    const game = this.game;
    const list = $('mission-list');
    list.innerHTML = '';
    let clearedCount = 0;
    LEVELS.forEach((level, i) => {
      const unlocked = i < game.unlocked;
      const cleared = game.cleared.has(level.id);
      if (cleared) clearedCount++;
      const threat = threatFor(level);
      const color1 = cssColor(level.theme.cutscene.accent);
      const color2 = cssColor(level.theme.neon[1] ?? level.theme.neon[0]);
      const card = makeEl('button', `mission-card${unlocked ? '' : ' locked'}${cleared ? ' cleared' : ''}`);
      card.type = 'button';
      card.dataset.index = String(i);
      card.dataset.num = String(level.num).padStart(2, '0');
      card.style.setProperty('--c1', color1);
      card.style.setProperty('--c2', color2);
      card.innerHTML = `
        <div class="mc-top">
          <span class="mc-num">M0${level.num}</span>
          <span class="mc-status">${lockedLabel(unlocked, cleared)}</span>
        </div>
        <div class="mc-jp">${level.jp}</div>
        <div class="mc-title">${level.title}</div>
        <div class="mc-loc">${level.location}</div>
        <div class="mc-meta">
          <span>THREAT</span>
          <span class="mc-threat">${'◆'.repeat(threat)}${'◇'.repeat(5 - threat)}</span>
        </div>
        <div class="mc-cta">${unlocked ? (cleared ? 'REPLAY ▸' : 'BRIEFING ▸') : 'LOCKED'}</div>`;
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const gm = this.game;
        gm.audio.init();
        if (!unlocked) { gm.audio.play('deny'); return; }
        gm.openBriefing(i);
      });
      list.appendChild(card);
    });
    $('select-progress').textContent = `${clearedCount} / ${LEVELS.length} CLEARED`;
    this.syncMute();
  }

  showSelect() {
    this._showScreen('select');
    this._renderSelect();
  }

  _renderDiffList() {
    const game = this.game;
    const wrap = $('diff-list');
    wrap.innerHTML = '';
    for (const id of Object.keys(DIFFS)) {
      const d = DIFFS[id];
      const b = makeEl('button', `diff-btn${game.diffId === id ? ' active' : ''}`, `
        <div class="diff-head"><span class="diff-name">${d.name}</span><span class="diff-tag">${d.tag}</span></div>
        <div class="diff-desc">${d.desc}</div>
        <div class="diff-mult">ENEMY HP ×${d.enemyHp.toFixed(2)} · SPEED ×${d.enemySpeed.toFixed(2)} · DAMAGE ×${d.enemyDmg.toFixed(2)} · SCORE ×${d.scoreMult.toFixed(2)}</div>`);
      b.type = 'button';
      b.dataset.diff = id;
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        game.audio.init();
        game.audio.play('select');
        game.setDifficulty(id);
        this._renderDiffList();
      });
      wrap.appendChild(b);
    }
  }

  showBriefing(index) {
    const game = this.game;
    const level = LEVELS[index];
    if (!level) return;
    this._showScreen('briefing');
    $('brief-eyebrow').textContent = `MISSION 0${level.num} // BRIEFING`;
    $('brief-title').textContent = level.title;
    $('brief-jp').textContent = level.jp;
    $('brief-location').textContent = level.location;
    $('brief-clock').textContent = level.clock;
    $('brief-text').textContent = level.briefing;
    $('brief-objective-text').textContent = level.objective;
    $('brief-vehicle').textContent = level.theme.cutscene.vehicle.toUpperCase();

    const lo = $('brief-loadout');
    lo.innerHTML = '';
    level.startWeapons.forEach((id, i) => {
      const def = WEAPONS[id];
      const card = makeEl('div', 'loadout-card', `
        <span class="lc-key">${i + 1}</span>
        <span class="lc-body">
          <span class="lc-name">${def.name}</span>
          <span class="lc-sub">${def.cls} · ${def.infinite ? '∞ RESERVE' : `${def.mag} / ${def.startReserve}`}</span>
        </span>`);
      card.style.setProperty('--wc', cssColor(def.glow));
      lo.appendChild(card);
    });
    this._renderDiffList();
    $('btn-deploy').textContent = game.diffId === 'nightmare' ? 'DEPLOY · NIGHTMARE ▸' : 'DEPLOY ▸';
    this._titleCache = {};
    this.syncMute();
  }

  showPause() {
    this._showScreen('pause');
    const arena = !!(this.game && this.game.mode === 'arena');
    const restart = $('btn-pause-restart');
    if (restart) restart.classList.toggle('hidden', arena);
    const quit = $('btn-pause-quit');
    if (quit) quit.textContent = arena ? 'LEAVE ARENA → TITLE' : 'ABANDON → TITLE';
    this.syncMute();
  }

  // -------------------------------------------------------------------------
  // Multiplayer arena UI
  // -------------------------------------------------------------------------
  showArenaLobby() {
    this._showScreen('arena');
    this.hideHud();
    this.hideArenaOverlays();
    const urlEl = $('arena-url');
    if (urlEl && !urlEl.value) urlEl.value = defaultArenaUrl();
    const nameEl = $('arena-name');
    if (nameEl && !nameEl.value) {
      let saved = '';
      try { saved = localStorage.getItem('ggo_callsign_v1') || ''; } catch (e) { /* ignore */ }
      nameEl.value = saved || ('ROOK-' + Math.floor(10 + Math.random() * 89));
    }
    this.setArenaStatus('READY — START THE SERVER WITH `npm run server` IF IT IS NOT ALREADY RUNNING', '');
    this.syncMute();
  }

  setArenaStatus(text, kind = '') {
    const el = $('arena-status');
    if (!el) return;
    el.textContent = text;
    el.className = 'arena-status' + (kind ? ` ${kind}` : '');
  }

  startArenaHud(level, info = {}) {
    this.startHud(level);
    $('meta-name').textContent = `ARENA // ${level.title}`;
    $('tc-num').textContent = 'MULTIPLAYER ARENA';
    $('tc-title').textContent = level.title;
    $('tc-jp').textContent = level.jp;
    $('tc-loc').textContent = level.location;
    this.setObjective(`DEATHMATCH · FIRST TO ${info.fragLimit ?? 25}`);
    this.controlsHint.textContent = 'WASD MOVE · SHIFT SPRINT · SPACE JUMP · CTRL CROUCH · R RELOAD · 1-4 WEAPONS · ESC MENU';
    this.hideArenaOverlays();
    if (this.arenaBoardEl) this.arenaBoardEl.classList.remove('hidden');
    this._cache.boardKey = '';
    this._cache.aName = ''; this._cache.aTime = ''; this._cache.aKills = ''; this._cache.aScore = '';
    this._cache.arenaObjHidden = false;
  }

  hideArenaOverlays() {
    this.hideArenaDeath();
    this.hideArenaResult();
    if (this.arenaBoardEl) {
      this.arenaBoardEl.classList.add('hidden');
      this.arenaBoardEl.innerHTML = '';
      this._cache.boardKey = '';
    }
  }

  updateArenaBoard(data) {
    const el = this.arenaBoardEl;
    if (!el || !data) return;
    const players = data.players || [];
    const key = players.map((p) => `${p.id}:${p.name}:${p.kills || 0}:${p.deaths || 0}:${p.alive ? 1 : 0}:${p.bot ? 1 : 0}`).join('|') +
      `|${data.myId}|${data.fragLimit}`;
    if (this._cache.boardKey === key) return;
    this._cache.boardKey = key;
    el.innerHTML = '';
    const head = makeEl('div', 'ab-head');
    head.appendChild(makeEl('span', '', 'DEATHMATCH'));
    head.appendChild(makeEl('b', '', `FIRST TO ${data.fragLimit ?? 25}`));
    el.appendChild(head);
    const list = makeEl('div', 'ab-list');
    players.slice(0, 8).forEach((pl, idx) => {
      const row = makeEl('div', `ab-row${pl.id === data.myId ? ' me' : ''}${pl.alive ? '' : ' down'}`);
      row.appendChild(makeEl('span', 'ab-rank', String(idx + 1)));
      const name = makeEl('span', 'ab-name', '');
      name.textContent = (pl.bot ? '◆ ' : '') + String(pl.name || 'OPERATIVE');
      row.appendChild(name);
      row.appendChild(makeEl('span', 'ab-kd', `${pl.kills || 0} / ${pl.deaths || 0}`));
      list.appendChild(row);
    });
    if (!players.length) list.appendChild(makeEl('div', 'ab-empty', 'WAITING FOR OPERATIVES…'));
    el.appendChild(list);
  }

  showArenaDeath(info) {
    const el = this.arenaDeathEl;
    if (!el) return;
    const by = $('arena-death-by');
    if (by) {
      by.innerHTML = '';
      const lbl = document.createElement('span');
      lbl.textContent = 'BY ';
      const b = document.createElement('b');
      b.textContent = (info && info.byName) || 'WORLD';
      const rest = document.createElement('span');
      let wname = '';
      if (info && info.weapon) wname = WEAPONS[info.weapon] ? WEAPONS[info.weapon].name : String(info.weapon).toUpperCase();
      rest.textContent = (wname ? ` · ${wname}` : '') + (info && info.head ? ' · HEADSHOT' : '');
      by.appendChild(lbl); by.appendChild(b); by.appendChild(rest);
    }
    const sec = $('arena-death-sec');
    if (sec) sec.textContent = Math.max(1, Math.ceil(((info && info.respawnMs) || 3500) / 1000));
    el.classList.remove('hidden');
  }

  updateArenaDeath(seconds) {
    const sec = $('arena-death-sec');
    if (!sec) return;
    const v = String(Math.max(0, Math.ceil(seconds)));
    if (sec.textContent !== v) sec.textContent = v;
  }

  hideArenaDeath() {
    if (this.arenaDeathEl) this.arenaDeathEl.classList.add('hidden');
  }

  showArenaResult(result) {
    const el = this.arenaResultEl;
    if (!el) return;
    const title = $('arena-result-title');
    const reason = $('arena-result-reason');
    const board = $('arena-result-board');
    const winner = result && result.winner;
    if (title) title.textContent = winner ? `${winner.name} WINS` : 'MATCH COMPLETE';
    if (reason) reason.textContent = String((result && result.reason) || 'MATCH OVER').toUpperCase();
    if (board) {
      board.innerHTML = '';
      const hdr = makeEl('div', 'arb-row head');
      ['#', 'OPERATIVE', 'FRAGS', 'DEATHS'].forEach((t, i) => {
        const s = document.createElement('span');
        s.textContent = t;
        if (i === 0) s.className = 'arb-rank';
        hdr.appendChild(s);
      });
      board.appendChild(hdr);
      const myId = this.game && this.game.arena ? this.game.arena.myId : null;
      ((result && result.scoreboard) || []).forEach((row, idx) => {
        const r = makeEl('div', `arb-row${row.id === myId ? ' me' : ''}`);
        const vals = [String(idx + 1), (row.bot ? '◆ ' : '') + String(row.name || 'OPERATIVE'), String(row.kills || 0), String(row.deaths || 0)];
        vals.forEach((v, i) => {
          const s = document.createElement('span');
          s.textContent = v;
          if (i === 0) s.className = 'arb-rank';
          r.appendChild(s);
        });
        board.appendChild(r);
      });
    }
    el.classList.remove('hidden');
  }

  updateArenaResult(seconds) {
    const sec = $('arena-result-sec');
    if (!sec) return;
    const v = String(Math.max(0, Math.ceil(seconds)));
    if (sec.textContent !== v) sec.textContent = v;
  }

  hideArenaResult() {
    if (this.arenaResultEl) this.arenaResultEl.classList.add('hidden');
  }

  arenaKillFeed(byName, victimName, weaponName, head, byMe, victimMe) {
    const el = makeEl('div', `feed-item arena${head ? ' head' : ''}${byMe ? ' mine' : ''}${victimMe ? ' died' : ''}`);
    const span = document.createElement('span');
    span.textContent = `${byName} ▸ ${victimName}`;
    const b = document.createElement('b');
    b.textContent = `${String(weaponName || '').toUpperCase()}${head ? ' ⌖' : ''}`;
    el.appendChild(span);
    el.appendChild(b);
    this.feedEl.appendChild(el);
    while (this.feedEl.querySelectorAll('.feed-item').length > 6) {
      const first = this.feedEl.querySelector('.feed-item');
      const idx = this.floaters.findIndex((f) => f.el === first);
      if (idx >= 0) this.floaters.splice(idx, 1);
      if (first && first.parentNode) first.parentNode.removeChild(first);
    }
    this.floaters.push({ el, t: 0, dur: 3.6, slideIn: 26, slideOut: 12, inFrac: 0.06, outFrac: 0.84 });
  }

  hideTitleCard(instant = false) {
    this.tcT = 0;
    if (this.titleCard) {
      this.titleCard.classList.add('hidden');
      this.titleCard.style.opacity = '0';
      if (instant) this.titleCard.style.transform = 'translateX(-50%) scale(1)';
    }
  }

  showDead(canBossRetry = false) {
    this._showScreen('dead');
    this.tcT = 0;
    if (this.titleCard) { this.titleCard.classList.add('hidden'); this.titleCard.style.opacity = '0'; }
    $('btn-retry-boss').classList.toggle('hidden', !canBossRetry);
    $('dead-eyebrow').textContent = canBossRetry ? 'WARDEN // LETHAL FORCE' : 'EXTRACTION STATUS: TERMINATED';
  }

  _statsHtml(stats, diff) {
    const acc = stats.shots > 0 ? Math.round((stats.hits / stats.shots) * 100) : 0;
    const score = Math.round(stats.score * (diff && diff.scoreMult ? 1 : 1));
    return [
      ['TIME', fmtTime(stats.time), false],
      ['KILLS', stats.kills, false],
      ['HEADSHOTS', stats.headshots, stats.headshots > 0],
      ['ACCURACY', `${acc}%`, acc >= 50],
      ['SCORE', score, true],
    ].map(([label, val, hi]) => `<div class="stat-cell"><span>${label}</span><b class="${hi ? 'hi' : ''}">${val}</b></div>`).join('');
  }

  showResults(level, stats) {
    this._showScreen('results');
    this.hideHud();
    const r = level.results;
    $('results-stamp').textContent = r.stamp || 'EXTRACTION FAILED';
    $('results-code').textContent = r.code || '';
    $('results-headline').textContent = r.headline || '';
    $('results-text').textContent = r.text || '';
    $('results-stats').innerHTML = this._statsHtml(stats, this.game.diff);
    $('btn-next-results').textContent = r.nextLabel || 'REROUTE ▸';
  }

  showEnding(level, stats) {
    this._showScreen('ending');
    this.hideHud();
    const r = level.results;
    $('ending-code').textContent = r.code || '';
    $('ending-headline').textContent = r.headline || 'OUT.';
    $('ending-stamp').textContent = r.stamp || 'EXTRACTION COMPLETE';
    $('ending-text').textContent = r.text || '';
    $('ending-stats').innerHTML = this._statsHtml(stats, this.game.diff);
  }

  syncMute() {
    const muted = !!(this.game && this.game.audio && this.game.audio.muted);
    const label = `SOUND: ${muted ? 'OFF' : 'ON'}`;
    for (const id of ['btn-sound', 'btn-pause-sound']) {
      const b = $(id);
      if (b) b.textContent = label;
    }
  }

  // -------------------------------------------------------------------------
  // HUD visibility
  // -------------------------------------------------------------------------
  showHud() {
    this.hud.classList.remove('hidden');
  }

  hideHud() {
    this.hud.classList.add('hidden');
    this.hud.classList.remove('in-cutscene');
    this.tcT = 0;
    if (this.titleCard) this.titleCard.classList.add('hidden');
    const sb = $('boss-bar');
    if (sb) sb.classList.add('hidden');
    this.bossBar = null;
    if (this.lockHint) this.lockHint.classList.add('hidden');
  }

  startHud(level) {
    this.showHud();
    this.hud.classList.remove('in-cutscene');
    this._cache = {};
    $('meta-name').textContent = `M0${level.num} // ${level.title}`;
    $('meta-time').textContent = '00:00';
    $('meta-kills').textContent = '0';
    $('meta-score').textContent = '0';
    $('mission-meta').querySelectorAll('.bump').forEach((e) => e.classList.remove('bump'));
    this.setObjective(SHORT_OBJECTIVES[level.num - 1] || 'REACH THE EXTRACTION PAD');
    this.setBossBar(null);
    this.prompt(null);
    this.setSubtitle(null);
    this.hitT = 0;
    if (this.hitmarker) this.hitmarker.style.opacity = '0';
    this.dmgT = 0; this.dmgK = 0;
    if (this.dmgEl) this.dmgEl.style.opacity = '0';
    this.scopeOverlay.classList.remove('on');
    this.bossBarEl.classList.remove('phase-pulse');
    this.compassObj.style.opacity = '0';
    // clear any leftover transient elements from a previous mission
    for (const f of this.floaters) { if (f.el.parentNode) f.el.parentNode.removeChild(f.el); }
    this.floaters = [];

    // title card
    $('tc-num').textContent = `MISSION 0${level.num}`;
    $('tc-title').textContent = level.title;
    $('tc-jp').textContent = level.jp;
    $('tc-loc').textContent = level.location;
    this.titleCard.classList.remove('hidden');
    this.titleCard.style.opacity = '0';
    this.titleCard.style.transform = 'translateX(-50%) scale(1.08)';
    this.tcT = this.tcDur;

    // controls hint
    this.controlsHint.style.opacity = '1';
    if (this.hintTimer) clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => { this.controlsHint.style.opacity = '0'; this.hintTimer = 0; }, 16000);

    this.fadePulse(true);
    this.hideScreens();
  }

  isHudTarget(target) {
    return !!(target && target.closest && target.closest('#hud, #overlay'));
  }

  // -------------------------------------------------------------------------
  // HUD setters / transient feedback
  // -------------------------------------------------------------------------
  setObjective(text) {
    const el = $('objective-text');
    if (el && text != null) el.textContent = text;
  }

  setSubtitle(line) {
    if (!line) {
      this.subtitleEl.classList.add('hidden');
      return;
    }
    $('sub-speaker').textContent = line.s || 'COMMS';
    $('sub-speaker').style.color = line.color || '#5de8ff';
    $('sub-text').textContent = line.text || '';
    this.subtitleEl.classList.remove('hidden');
    // retrigger entry animation
    this.subtitleEl.style.animation = 'none';
    void this.subtitleEl.offsetWidth;
    this.subtitleEl.style.animation = '';
  }

  prompt(text) {
    if (text == null) {
      this.promptEl.classList.add('hidden');
      return;
    }
    if (this._cache.prompt !== text) {
      this._cache.prompt = text;
      this.promptText.textContent = String(text).toUpperCase();
    }
    this.promptEl.classList.remove('hidden');
  }

  setBossBar(data) {
    if (!data) {
      this.bossBar = null;
      this.bossBarEl.classList.add('hidden');
      return;
    }
    this.bossBar = { ...data, ratio: data.ratio ?? 1, phase: data.phase ?? 1 };
    this.bossBarEl.classList.remove('hidden');
    $('boss-name').textContent = data.name || 'WARDEN';
    $('boss-title').textContent = data.title || '';
    $('boss-phase').textContent = `PHASE ${this.bossBar.phase}`;
    const fill = $('boss-fill');
    if (fill) fill.style.width = `${Math.max(0, Math.min(100, this.bossBar.ratio * 100))}%`;
  }

  bossPhasePulse(phase) {
    $('boss-phase').textContent = `PHASE ${phase}`;
    this.bossBarEl.classList.remove('phase-pulse');
    void this.bossBarEl.offsetWidth;
    this.bossBarEl.classList.add('phase-pulse');
  }

  bumpKill() { /* reserved for future kill-streak feedback */ }

  setActiveSlot(id) {
    if (!this.slotEls) return;
    for (const wid of WEAPON_ORDER) {
      const s = this.slotEls[wid];
      if (s) s.root.classList.toggle('active', wid === id);
    }
  }

  hitMarker(kind = 'hit') {
    this.hitT = 0.26;
    this.hitKind = kind;
    this.hitmarker.style.color = HIT_COLORS[kind] || HIT_COLORS.hit;
    this.hitmarker.style.opacity = '1';
    this._cache.hitT = this.hitT;
  }

  toast(text, kind = 'ammo', color = 0x3df2ff) {
    const el = makeEl('div', `toast ${kind}`, '');
    el.textContent = text;
    el.style.setProperty('--c', cssColor(color));
    this.toastsEl.appendChild(el);
    while (this.toastsEl.querySelectorAll('.toast').length > 4) {
      const first = this.toastsEl.querySelector('.toast');
      const idx = this.floaters.findIndex((f) => f.el === first);
      if (idx >= 0) this.floaters.splice(idx, 1);
      if (first && first.parentNode) first.parentNode.removeChild(first);
    }
    this.floaters.push({ el, t: 0, dur: 2.9, slideIn: 34, slideOut: 18, inFrac: 0.07, outFrac: 0.84 });
  }

  killFeed(label, pts, head = false) {
    const el = makeEl('div', `feed-item${head ? ' head' : ''}`, '');
    const span = document.createElement('span');
    span.textContent = label;
    const b = document.createElement('b');
    b.textContent = pts || '';
    el.appendChild(span);
    el.appendChild(b);
    this.feedEl.appendChild(el);
    while (this.feedEl.querySelectorAll('.feed-item').length > 6) {
      const first = this.feedEl.querySelector('.feed-item');
      const idx = this.floaters.findIndex((f) => f.el === first);
      if (idx >= 0) this.floaters.splice(idx, 1);
      if (first && first.parentNode) first.parentNode.removeChild(first);
    }
    this.floaters.push({ el, t: 0, dur: 3.1, slideIn: 26, slideOut: 12, inFrac: 0.06, outFrac: 0.82 });
  }

  _updateFloaters(dt) {
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.t += dt;
      const k = f.t / f.dur;
      if (k >= 1) {
        if (f.el.parentNode) f.el.parentNode.removeChild(f.el);
        this.floaters.splice(i, 1);
        continue;
      }
      let op = 1, tx = 0;
      if (k < f.inFrac) {
        const a = k / f.inFrac;
        op = a; tx = (1 - a) * f.slideIn;
      } else if (k > f.outFrac) {
        const a = (k - f.outFrac) / (1 - f.outFrac);
        op = 1 - a; tx = a * f.slideOut;
      }
      f.el.style.opacity = op.toFixed(3);
      f.el.style.transform = `translateX(${tx.toFixed(1)}px)`;
    }
  }

  damageFlash(k = 1) {
    this.dmgK = Math.max(this.dmgK, Math.min(1, k));
    this.dmgT = 0.45;
  }

  // -------------------------------------------------------------------------
  // Cutscene / overlay chrome
  // -------------------------------------------------------------------------
  letterbox(on, instant = false) {
    if (instant) {
      this.letterboxEl.classList.add('instant');
      this.letterboxEl.classList.toggle('on', !!on);
      void this.letterboxEl.offsetWidth;
      requestAnimationFrame(() => this.letterboxEl.classList.remove('instant'));
    } else {
      this.letterboxEl.classList.toggle('on', !!on);
    }
    if (this.hud) this.hud.classList.toggle('in-cutscene', !!on);
    const ov = document.getElementById('overlay');
    if (ov) ov.classList.toggle('in-cutscene', !!on);
  }

  showSkipHint(v) {
    this.skipHint.classList.toggle('hidden', !v);
  }

  setLockHint(v) {
    if (!this.lockHint) return;
    if (!v) this.lockHint.classList.add('hidden');
    else if (this.game && this.game.state === 'playing' && !this.game.bypassLock) this.lockHint.classList.remove('hidden');
  }

  fadePulse(startLevel = false) {
    const el = this.fadeEl;
    if (!el) return;
    this.fadeMode = startLevel ? 'level' : 'white';
    this.fadeDur = startLevel ? 0.8 : 0.65;
    this.fadeT = this.fadeDur;
    el.style.background = startLevel ? '#05040d' : '#ffffff';
    el.style.opacity = '1';
  }

  _updateFade(dt) {
    if (this.fadeT <= 0) return;
    this.fadeT = Math.max(0, this.fadeT - dt);
    const k = this.fadeT / this.fadeDur;
    const el = this.fadeEl;
    if (k <= 0) {
      el.style.opacity = '0';
      el.style.background = '';
    } else {
      // ease-out fade
      el.style.opacity = (k * k).toFixed(3);
    }
  }

  _updateTitleCard(dt) {
    if (this.tcT <= 0) return;
    this.tcT = Math.max(0, this.tcT - dt);
    const el = this.titleCard;
    const elapsed = this.tcDur - this.tcT;
    if (this.tcT <= 0) {
      el.style.opacity = '0';
      el.classList.add('hidden');
      return;
    }
    let op = 1, scale = 1;
    const inDur = 0.4, outDur = 0.6;
    if (elapsed < inDur) {
      const a = elapsed / inDur;
      const e = 1 - Math.pow(1 - a, 3);
      op = e; scale = 1.08 - 0.08 * e;
    } else if (elapsed > this.tcDur - outDur) {
      const a = Math.max(0, (elapsed - (this.tcDur - outDur)) / outDur);
      op = 1 - a; scale = 1 - 0.02 * a;
    }
    el.style.opacity = op.toFixed(3);
    el.style.transform = `translateX(-50%) scale(${scale.toFixed(4)})`;
  }

  updateTitle(_dt) { /* reserved */ }

  // -------------------------------------------------------------------------
  // Per-frame HUD update
  // -------------------------------------------------------------------------
  updateHud(dt) {
    const game = this.game;
    const p = game && game.player;
    if (!p || !game.world) return;
    const c = this._cache;
    const state = game.state;
    const arena = game.mode === 'arena' && game.arena ? game.arena : null;

    // JS-driven transient overlays (independent of CSS animation timeline)
    this._updateFloaters(dt);
    // Title card + fade follow wall-clock time so they still clear on slow frames
    // (manual/headless stepping mode keeps using the simulated dt).
    let wdt = dt;
    if (typeof window !== 'undefined' && !window.__GGO_MANUAL__) {
      const now = performance.now();
      if (this._wallLast) wdt = Math.max(dt, Math.min(0.3, (now - this._wallLast) / 1000));
      this._wallLast = now;
    } else {
      this._wallLast = 0;
    }
    this._updateFade(wdt);
    this._updateTitleCard(wdt);

    // ---- vitals ----
    const hp = Math.max(0, Math.round(p.hp));
    if (c.hp !== hp) {
      c.hp = hp;
      $('hp-num').textContent = hp;
      $('hp-bar').style.width = `${Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100))}%`;
      this.vitals.classList.toggle('low', p.hp < 35);
    }
    const ar = Math.round(p.armor);
    if (c.armor !== ar) {
      c.armor = ar;
      $('armor-num').textContent = ar;
      $('armor-bar').style.width = `${Math.max(0, Math.min(100, (p.armor / p.maxArmor) * 100))}%`;
    }

    // ---- weapon / ammo ----
    const wid = p.weapon;
    const def = WEAPONS[wid];
    const inv = game.inv[wid];
    if (def && inv) {
      if (c.weapon !== wid) {
        c.weapon = wid;
        $('weapon-name').textContent = def.name;
        $('weapon-jp').textContent = def.jp;
        $('weapon-cls').textContent = `${def.cls} · ${def.infinite ? '∞ RESERVE' : `${def.mag} MAG`}`;
        this.setActiveSlot(wid);
      }
      const res = def.infinite ? '∞' : String(inv.reserve);
      if (c.mag !== inv.mag || c.res !== res) {
        c.mag = inv.mag; c.res = res;
        $('ammo-mag').textContent = inv.mag;
        $('ammo-res').textContent = res;
        const low = inv.mag <= Math.max(1, Math.ceil(def.mag * 0.25));
        this.weaponHud.classList.toggle('low-ammo', low && inv.mag > 0);
        this.weaponHud.classList.toggle('no-ammo', inv.mag <= 0);
      }
      // slots
      for (const id of WEAPON_ORDER) {
        const s = this.slotEls[id];
        const wdef = WEAPONS[id], winv = game.inv[id];
        if (!s || !winv) continue;
        const owned = winv.owned;
        const key = `${id}:${owned}:${winv.mag}:${winv.reserve}`;
        if (c[`slot_${id}`] !== key) {
          c[`slot_${id}`] = key;
          s.root.classList.toggle('owned', owned);
          s.root.classList.toggle('active', owned && id === wid);
          s.ammo.textContent = owned ? `${winv.mag}/${wdef.infinite ? '∞' : winv.reserve}` : '—';
        }
      }
    }

    // ---- reload bar ----
    const reloading = p.reloadT > 0;
    if (c.reloading !== reloading) {
      c.reloading = reloading;
      this.reloadBar.classList.toggle('hidden', !reloading);
    }
    if (reloading) {
      const prog = Math.max(0, Math.min(1, 1 - p.reloadT / p.reloadDur));
      $('reload-fill').style.width = `${(prog * 100).toFixed(1)}%`;
    }

    // ---- mission meta ----
    if (arena) {
      const nameTxt = `ARENA // ${game.level ? game.level.title : 'NEON FOUNDRY'}`;
      if (c.aName !== nameTxt) { c.aName = nameTxt; $('meta-name').textContent = nameTxt; }
      const tm = fmtTime(arena.timeLeft || 0);
      if (c.aTime !== tm) { c.aTime = tm; $('meta-time').textContent = tm; }
      const mine = arena.players.get(arena.myId) || {};
      const kills = mine.kills || 0;
      if (c.aKills !== kills) {
        c.aKills = kills;
        const el = $('meta-kills');
        el.textContent = kills;
        el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
      }
      const score = mine.score ?? kills;
      if (c.aScore !== score) {
        c.aScore = score;
        const el = $('meta-score');
        el.textContent = score;
        el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
      }
    } else {
      const tm = fmtTime(game.stats.time);
      if (c.time !== tm) { c.time = tm; $('meta-time').textContent = tm; }
      if (c.kills !== game.stats.kills) {
        c.kills = game.stats.kills;
        const el = $('meta-kills');
        el.textContent = game.stats.kills;
        el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
      }
      if (c.score !== game.stats.score) {
        c.score = game.stats.score;
        const el = $('meta-score');
        el.textContent = game.stats.score;
        el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
      }
    }

    // ---- boss bar ----
    if (this.bossBar) {
      const boss = game.boss;
      let ratio = this.bossBar.ratio;
      let phase = this.bossBar.phase;
      if (boss) {
        ratio = boss.dead ? 0 : Math.max(0, boss.hp / boss.maxHp);
        phase = boss.bossPhase || 1;
        if (c.bossPhase !== phase) {
          c.bossPhase = phase;
          $('boss-phase').textContent = `PHASE ${phase}`;
        }
      }
      const pct = (Math.max(0, Math.min(1, ratio)) * 100).toFixed(1);
      if (c.bossPct !== pct) {
        c.bossPct = pct;
        $('boss-fill').style.width = `${pct}%`;
      }
    } else {
      c.bossPhase = 0; c.bossPct = null;
    }

    // ---- crosshair / scope ----
    if (def) {
      const spread = currentSpread(game);
      const gap = 5 + spread * 420;
      const hide = p.dead || (arena && arena.ended) || p.adsT > 0.55 || (p.sprinting && p.sprintAmt > 0.4);
      const op = hide ? 0 : 1;
      if (c.chGap !== gap || c.chOp !== op) {
        c.chGap = gap; c.chOp = op;
        this.crosshair.style.setProperty('--gap', `${gap.toFixed(1)}px`);
        this.crosshair.style.setProperty('--op', op);
      }
      const scoped = !!(def.scope && p.adsT > 0.72 && state === 'playing' && !p.dead);
      if (c.scoped !== scoped) {
        c.scoped = scoped;
        this.scopeOverlay.classList.toggle('on', scoped);
        this.crosshair.classList.toggle('no-gap', scoped);
      }
    }

    // ---- hitmarker ----
    if (this.hitT > 0) {
      this.hitT = Math.max(0, this.hitT - dt);
      const k = this.hitT / 0.26;
      const scale = 1.5 - 0.55 * k;
      this.hitmarker.style.opacity = String(Math.min(1, k * 1.6));
      this.hitmarker.style.transform = `scale(${scale.toFixed(3)})`;
      if (this.hitT <= 0) this.hitmarker.style.opacity = '0';
    }

    // ---- damage flash ----
    if (this.dmgT > 0) {
      this.dmgT = Math.max(0, this.dmgT - dt);
      const k = this.dmgT / 0.45;
      this.dmgEl.style.opacity = (k * this.dmgK * 0.85).toFixed(3);
      if (this.dmgT <= 0) { this.dmgEl.style.opacity = '0'; this.dmgK = 0; }
    }

    // ---- compass + objective marker ----
    const heading = (((-p.yaw * 180) / Math.PI) % 360 + 360) % 360;
    this.compassStrip.style.transform = `translate3d(${(COMPASS_CENTER - heading * COMPASS_PX).toFixed(1)}px,0,0)`;
    if (arena) {
      if (c.arenaObjHidden !== true) {
        c.arenaObjHidden = true;
        this.compassObj.style.opacity = '0';
        $('obj-dist').textContent = '';
      }
    } else {
      c.arenaObjHidden = false;
      let tx = game.world.extractionPos.x, tz = game.world.extractionPos.z;
      if (game.bossFight && game.boss && !game.boss.dead) { tx = game.boss.x; tz = game.boss.z; }
      const dx = tx - p.pos.x, dz = tz - p.pos.z;
      const dist = Math.hypot(dx, dz);
      const bearing = ((Math.atan2(dx, -dz) * 180) / Math.PI + 360) % 360;
      const delta = wrapDeg(bearing - heading);
      const objX = Math.max(12, Math.min(COMPASS_W - 12, COMPASS_CENTER + delta * COMPASS_PX));
      const objOff = Math.abs(delta) > 46;
      if (c.objX !== objX || c.objOff !== objOff) {
        c.objX = objX; c.objOff = objOff;
        this.compassObj.style.transform = `translate3d(${objX.toFixed(1)}px,0,0)`;
        this.compassObj.style.opacity = objOff ? '0.5' : '1';
      }
      const distM = `${Math.max(1, Math.round(dist))}M`;
      if (c.distM !== distM) { c.distM = distM; $('obj-dist').textContent = distM; }
    }

    // ---- lock hint ----
    const needLock = state === 'playing' && !game.bypassLock && !p.dead && !(arena && arena.ended) && document.pointerLockElement !== game.canvas;
    if (c.needLock !== needLock) {
      c.needLock = needLock;
      this.lockHint.classList.toggle('hidden', !needLock);
    }
  }
}

function lockedLabel(unlocked, cleared) {
  if (!unlocked) return 'LOCKED';
  if (cleared) return 'CLEARED';
  return 'AVAILABLE';
}
