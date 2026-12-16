// GOTTA GET OUT — entry point.
import '@fontsource/bebas-neue/400.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/noto-sans-jp/900.css';
import './style.css';

import { Game, createDebugApi } from './game.js';
import { UI } from './ui.js';

const canvas = document.getElementById('game');

let game = null;
let last = performance.now();
let raf = 0;
let errorCount = 0;

function boot() {
  const ui = new UI();
  try {
    game = new Game(canvas, ui);
  } catch (err) {
    console.error('Failed to start GOTTA GET OUT', err);
    showFatal(err);
    return;
  }
  ui.init();
  window.__GGO__ = createDebugApi(game);
  window.__GGO_GAME__ = game;
  window.__GGO_UI__ = ui;
  window.addEventListener('error', (e) => {
    errorCount++;
    if (window.__GGO_ERRORS__) window.__GGO_ERRORS__.push(String(e.message || e.error || e));
  });
  window.__GGO_ERRORS__ = [];
  window.__GGO_ERROR_COUNT__ = () => errorCount;

  game.init();

  // wait for bundled fonts so canvas textures (signs, pickup labels) pick them up
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      try { window.dispatchEvent(new Event('resize')); } catch (e) { /* ignore */ }
    }).catch(() => {});
  }

  last = performance.now();
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (window.__GGO_MANUAL__) { last = now; return; }
    let dt = (now - last) / 1000;
    last = now;
    if (!(dt > 0)) dt = 0.016;
    if (dt > 0.05) dt = 0.05;
    try {
      game.frame(dt);
      game.render();
    } catch (err) {
      // Avoid a console flood if something breaks mid-frame.
      errorCount++;
      if (window.__GGO_ERRORS__) window.__GGO_ERRORS__.push(String(err && err.stack || err));
      if (errorCount < 4) console.error(err);
      if (errorCount > 30 && raf) { cancelAnimationFrame(raf); raf = 0; }
    }
  };
  raf = requestAnimationFrame(loop);
}

function showFatal(err) {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:40px;text-align:center;background:#070611;color:#eef1ff;font-family:Rajdhani,sans-serif';
  box.innerHTML = `<div style="font-family:'Bebas Neue',sans-serif;font-size:64px;letter-spacing:4px;color:#ffd166">COULDN'T GET OUT</div>
    <div style="max-width:560px;font-size:18px;line-height:1.5">This game needs WebGL. Try a recent desktop browser with hardware acceleration enabled.</div>
    <code style="font-size:12px;color:#98a2c9;max-width:90vw;overflow:auto">${String(err && err.message || err)}</code>`;
  document.body.appendChild(box);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
