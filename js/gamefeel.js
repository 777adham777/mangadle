'use strict';
/* ==========================================================================
   Game feel (2026-12-03): the shell behaves like a game, not a web page.
   • Stage: on big screens the whole UI scales up from a 1600×900 design (CSS zoom), so a 1440p monitor
     shows the same screen bigger instead of wider panels and empty space. Coordinate APIs are shimmed
     to the zoomed space, so tooltips, floats and effects keep landing where they should.
   • No browser behaviour: no text selection, right-click menu or image dragging (text fields keep theirs).
   • Painted cursor (every `cursor: pointer` in the CSS becomes the hand).
   • Hotkeys with key hints on the menu, Esc opens the game menu.
   • Title screen on load; screen transitions; gold counts up; gathered items fly into the Bank.
   Loaded last (after sfx.js, beta.js).
   ========================================================================== */

const GF = { z: 1, menu: false, title: false };
const gfTyping = (t) => !!(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'));
const gfHeadless = navigator.webdriver === true;

/* ---------------------------------------------------------------- stage scaling */
// Does this browser report boxes in screen pixels under zoom (Chromium, Firefox), or in CSS pixels?
const GF_ZOOM_REAL = (() => {
  if (!('zoom' in document.documentElement.style)) return null;
  const box = document.createElement('div'), kid = document.createElement('div');
  box.style.cssText = 'position:fixed;left:0;top:0;width:10px;height:10px;zoom:2;visibility:hidden;pointer-events:none';
  kid.style.cssText = 'position:absolute;left:10px;top:0;width:1px;height:1px';
  box.appendChild(kid); document.documentElement.appendChild(box);
  const x = kid.getBoundingClientRect().left;
  box.remove();
  return x > 15;
})();
if (GF_ZOOM_REAL !== null) {
  const zr = () => (GF_ZOOM_REAL ? GF.z : 1);
  const wrapRect = (P, name) => {
    const f = P[name];
    P[name] = function () {
      const r = f.call(this), z = zr();
      return z === 1 ? r : new DOMRect(r.x / z, r.y / z, r.width / z, r.height / z);
    };
  };
  wrapRect(Element.prototype, 'getBoundingClientRect');
  wrapRect(Range.prototype, 'getBoundingClientRect');
  // Pointer coordinates are always screen pixels: bring them into the zoomed space.
  const wrapGet = (P, k) => {
    const d = Object.getOwnPropertyDescriptor(P, k);
    if (d && d.get) Object.defineProperty(P, k, { configurable: true, enumerable: d.enumerable, get() { return d.get.call(this) / GF.z; } });
  };
  for (const k of ['clientX', 'clientY', 'pageX', 'pageY', 'x', 'y']) wrapGet(MouseEvent.prototype, k);
  if (window.Touch) for (const k of ['clientX', 'clientY', 'pageX', 'pageY']) wrapGet(Touch.prototype, k);
  const efp = Document.prototype.elementFromPoint, efps = Document.prototype.elementsFromPoint;
  Document.prototype.elementFromPoint = function (x, y) { return efp.call(this, x * GF.z, y * GF.z); };
  if (efps) Document.prototype.elementsFromPoint = function (x, y) { return efps.call(this, x * GF.z, y * GF.z); };
  for (const k of ['innerWidth', 'innerHeight']) {
    const d = Object.getOwnPropertyDescriptor(window, k) || Object.getOwnPropertyDescriptor(Window.prototype, k);
    if (d && d.get) Object.defineProperty(window, k, { configurable: true, get() { return Math.round(d.get.call(window) / GF.z); } });
  }
  const dpr = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio') || Object.getOwnPropertyDescriptor(Window.prototype, 'devicePixelRatio');
  if (dpr && dpr.get) Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get() { return dpr.get.call(window) * GF.z; } });
}
function gfFit() {
  const html = document.documentElement;
  html.style.zoom = '';
  GF.z = 1;
  const w = html.clientWidth, h = html.clientHeight;
  let z = Math.min(w / 1600, h / 900);
  // Phones and small windows keep their own layout; only bigger screens scale up.
  if (GF_ZOOM_REAL === null || w < 1000 || z < 1.06) z = 1;
  z = Math.min(2.4, Math.round(z * 100) / 100);
  GF.z = z;
  html.classList.toggle('gf-zoom', z > 1);
  html.style.setProperty('--gfz', z);
  if (z > 1) html.style.zoom = z;
}
gfFit();
let gfFitT = 0;
addEventListener('resize', () => { clearTimeout(gfFitT); gfFitT = setTimeout(() => { gfFit(); if (typeof dirty !== 'undefined') dirty = true; }, 80); });

/* ---------------------------------------------------------------- no browser behaviour */
document.addEventListener('contextmenu', (e) => { if (!gfTyping(e.target) && !(typeof devOn === 'function' && devOn())) e.preventDefault(); });
document.addEventListener('dragstart', (e) => { if (!gfTyping(e.target)) e.preventDefault(); });
document.addEventListener('selectstart', (e) => { if (!gfTyping(e.target) && !e.target.closest?.('.selectable, .beta-f, #modal-body textarea')) e.preventDefault(); });

/* ---------------------------------------------------------------- cursor */
// Two painted cursors; every rule that asks for `cursor: pointer` gets the hand.
const GF_CUR = (() => {
  const svg = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const arrow = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><path d='M3 2 L3 22 L8.5 17 L12.5 26 L16.5 24.2 L12.6 15.6 L20 15.2 Z' fill='#0a0a0c' stroke='#0a0a0c' stroke-width='3' stroke-linejoin='round'/><path d='M3 2 L3 22 L8.5 17 L12.5 26 L16.5 24.2 L12.6 15.6 L20 15.2 Z' fill='#f2f2f4' stroke='#6a6c75' stroke-width='1.4' stroke-linejoin='round'/><path d='M5 6 L5 17 L8 14' fill='none' stroke='#fff' stroke-width='1.2' stroke-linecap='round' opacity='.8'/></svg>`;
  const hand = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><path d='M9 3.5c1.2 0 2 .9 2 2v7.2l.6-.1V10c0-1.1.9-1.9 2-1.9s2 .8 2 1.9v2.6l.5-.1v-1.4c0-1.1.9-1.9 2-1.9s1.9.8 1.9 1.9v2l.4-.1c0-1.1.9-1.7 1.9-1.7 1.1 0 1.9.8 1.9 1.9v5.6c0 4.4-3.3 7.8-7.6 7.8h-2.3c-2.6 0-4.4-1-5.9-3.1l-4-5.7c-.7-1-.5-2.2.4-2.8.9-.7 2.1-.5 2.9.4L7 18.3V5.5c0-1.1.8-2 2-2z' fill='#f2f2f4' stroke='#0a0a0c' stroke-width='2.4' stroke-linejoin='round' paint-order='stroke'/><path d='M9 3.5c1.2 0 2 .9 2 2v7.2l.6-.1V10c0-1.1.9-1.9 2-1.9s2 .8 2 1.9v2.6l.5-.1v-1.4c0-1.1.9-1.9 2-1.9s1.9.8 1.9 1.9v2l.4-.1c0-1.1.9-1.7 1.9-1.7 1.1 0 1.9.8 1.9 1.9v5.6c0 4.4-3.3 7.8-7.6 7.8h-2.3c-2.6 0-4.4-1-5.9-3.1l-4-5.7c-.7-1-.5-2.2.4-2.8.9-.7 2.1-.5 2.9.4L7 18.3V5.5c0-1.1.8-2 2-2z' fill='none' stroke='#6a6c75' stroke-width='1.1' stroke-linejoin='round'/></svg>`;
  return { arrow: `${svg(arrow)} 3 2, default`, hand: `${svg(hand)} 9 3, pointer` };
})();
function gfCursors() {
  if (matchMedia('(hover: none)').matches) return;
  document.documentElement.style.setProperty('--gf-cur', GF_CUR.arrow);
  document.documentElement.style.setProperty('--gf-hand', GF_CUR.hand);
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch (e) { continue; }
    const walk = (list) => { for (const r of list) { if (r.style && r.style.cursor === 'pointer') r.style.cursor = GF_CUR.hand; if (r.cssRules) walk(r.cssRules); } };
    walk(rules);
  }
  document.documentElement.classList.add('gf-cursor');
}
gfCursors();

/* ---------------------------------------------------------------- hotkeys */
// key → view. A key only works when its menu entry is on screen (so locked menus stay locked).
const GF_KEYS = { o: 'home', c: 'character', b: 'hero', l: 'hero:collection', m: 'market', e: 'power', q: 'quests', t: 'techniques', f: 'battle', s: 'settings' };
const gfNavBtn = (v) => document.querySelector(`#rail [data-nav="${v}"], #hud [data-nav="${v}"]`);
const gfSkillBtns = () => [...document.querySelectorAll('#rail [data-nav^="realm:"]')].filter((b, i, a) => a.findIndex((x) => x.dataset.nav === b.dataset.nav) === i);
function gfKeyHints() {
  for (const [k, v] of Object.entries(GF_KEYS)) { const b = gfNavBtn(v); if (b && b.dataset.key !== k) b.dataset.key = k.toUpperCase(); }
  gfSkillBtns().slice(0, 9).forEach((b, i) => { if (b.dataset.key !== String(i + 1)) b.dataset.key = String(i + 1); });
}
new MutationObserver(gfKeyHints).observe(document.getElementById('rail'), { childList: true });
gfKeyHints();
// Anything already open that Esc should close first (dialogs, reveals, pinned cards).
const gfOverlayOpen = () => !!document.querySelector('#modal.show, #beta-cover.show, .rv-on, .reveal.show, .chest-on, .tt-pin, .sg-open, [role="dialog"].show') || document.body.classList.contains('menu-open');
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || gfTyping(e.target)) return;
  if (GF.title) { e.preventDefault(); gfTitleKey(e); return; }
  if (e.key === 'Escape') {
    if (GF.menu) { gfMenu(false); e.preventDefault(); return; }
    if (gfOverlayOpen()) return;
    gfMenu(true); e.preventDefault(); return;
  }
  if (GF.menu || e.repeat || gfOverlayOpen()) return;
  const k = e.key.toLowerCase();
  let b = null;
  if (/^[1-9]$/.test(k)) b = gfSkillBtns()[+k - 1];
  else if (GF_KEYS[k]) b = gfNavBtn(GF_KEYS[k]);
  if (b) { e.preventDefault(); b.click(); }
});

/* ---------------------------------------------------------------- game menu (Esc) */
function gfMenuHTML() {
  const row = (attr, icon, label, key) => `<button class="gf-mi" ${attr}>${ui(icon)}<span>${label}</span>${key ? `<kbd>${key}</kbd>` : ''}</button>`;
  const nav = (v, icon, label, key) => (gfNavBtn(v) || v === 'home' || v === 'settings' ? row(`data-nav="${v}" data-gfclose`, icon, label, key) : '');
  return `<div class="gf-menu-card" role="dialog" aria-modal="true" aria-label="Menu">
    <h2 class="gf-menu-h">Menu</h2>
    ${row('data-gfclose', 'play', 'Resume', 'Esc')}
    ${nav('home', 'home', 'Overview', 'O')}${nav('character', 'character', 'Character', 'C')}${nav('hero', 'bank', 'Bank', 'B')}${nav('quests', 'quest', 'Quests', 'Q')}
    ${nav('settings', 'settings', 'Settings', 'S')}
    ${row('data-betareport data-gfclose', 'info', 'Report a bug')}
    ${row('data-gftitle', 'log', 'Main menu')}
    <p class="gf-menu-keys"><kbd>1</kbd>–<kbd>9</kbd> skills · <kbd>F</kbd> combat</p></div>`;
}
function gfMenu(open) {
  let el = document.getElementById('gf-menu');
  if (!el) { el = document.createElement('div'); el.id = 'gf-menu'; document.body.appendChild(el); }
  GF.menu = open;
  if (open) { el.innerHTML = gfMenuHTML(); const f = el.querySelector('.gf-mi'); if (f) f.focus({ preventScroll: true }); }
  el.classList.toggle('show', open);
}
document.addEventListener('click', (e) => {
  const m = document.getElementById('gf-menu');
  if (GF.menu && m && e.target === m) { gfMenu(false); return; }
  const t = e.target.closest('[data-gfclose], [data-gftitle], [data-gfmenu]');
  if (!t) return;
  if ('gftitle' in t.dataset) { gfMenu(false); gfTitleOpen(); }
  else if ('gfmenu' in t.dataset) gfMenu(!GF.menu);
  else setTimeout(() => gfMenu(false), 0);
});

/* ---------------------------------------------------------------- title screen */
function gfTitleWorld() {
  const v = (S && S.ui && S.ui.view) || '';
  const r = v.startsWith('realm:') ? v.split(':')[1] : S && S.action ? SKILLS[S.action.skill].realm : null;
  return r && REALMS[r] && r !== 'combat' ? r : 'shinobi';
}
// The main menu: the world you were in, painted; the logo; Continue (with where you are), Settings, Report a bug.
const GF_MOTES = { shinobi: 'leaf', seas: 'spray', soul: 'ash' };
function gfTitleSave() {
  const r = gfTitleWorld(), bits = [REALMS[r].name, `Total level ${fmt(totalLevel())}`];
  if (S.action) bits.push(findAction(S.action.skill, S.action.id).name);
  else if (S.combat && S.combat.zone != null && ZONES[S.combat.zone]) bits.push(ZONES[S.combat.zone].name);
  return bits.map(esc).join(' · ');
}
function gfTitleOpen() {
  let el = document.getElementById('gf-title');
  if (!el) { el = document.createElement('div'); el.id = 'gf-title'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Main menu'); document.body.appendChild(el); }
  const r = gfTitleWorld(), fresh = !S.goal && totalLevel() <= Object.keys(SKILLS).length + 2;
  const build = typeof BETA !== 'undefined' ? `Pre-alpha · build ${BETA.build}` : '';
  const motes = Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${7 + ((i * 13) % 9)}s;--w:${-((i * 7) % 11)}s;--s:${0.6 + ((i * 5) % 7) / 10}"></i>`).join('');
  el.innerHTML = `<div class="gft-sky" style="background-image:url(assets/backgrounds/combat/${r}.webp)"></div>
    <div class="gft-motes m-${GF_MOTES[r] || 'leaf'}">${motes}</div><div class="gft-shade"></div>
    <div class="gft-main">
      <div class="gft-logo"><span class="gft-l1">Anime</span><span class="gft-l2">Idle RPG</span></div>
      <nav class="gft-menu">
        <button class="gft-mi go sel" data-gft="go"><span class="gft-t">${fresh ? 'Start' : 'Continue'}</span>${fresh ? '' : `<small>${gfTitleSave()}</small>`}</button>
        <button class="gft-mi" data-gft="settings"><span class="gft-t">Settings</span></button>
        <button class="gft-mi" data-gft="bug"><span class="gft-t">Report a bug</span></button>
      </nav>
    </div>
    <div class="gft-keys"><kbd>↑</kbd><kbd>↓</kbd> choose <kbd>Enter</kbd> confirm</div>
    <small class="gft-build">${build}</small>`;
  el.classList.remove('out'); el.classList.add('show');
  GF.title = true;
  if (typeof musicPlay === 'function') musicPlay('title');
  setTimeout(() => { const b = el.querySelector('.gft-mi.sel'); if (b && GF.title) b.focus({ preventScroll: true }); }, 50);
}
function gfTitleClose(then) {
  const el = document.getElementById('gf-title');
  if (!el || !GF.title) return;
  GF.title = false;
  el.classList.add('out');
  setTimeout(() => el.classList.remove('show', 'out'), 650);
  if (typeof musicPlay === 'function') musicPlay(null);   // back to the page's own track
  if (then) then();
}
function gfTitlePick(b) {
  const k = b.dataset.gft;
  if (k === 'go') gfTitleClose();
  else if (k === 'settings') gfTitleClose(() => setView('settings'));
  else if (k === 'bug') gfTitleClose(() => { const t = document.createElement('button'); t.dataset.betareport = ''; t.hidden = true; document.body.appendChild(t); t.click(); t.remove(); });
}
function gfTitleKey(e) {
  const items = [...document.querySelectorAll('#gf-title .gft-mi')];
  let i = items.findIndex((b) => b.classList.contains('sel'));
  const k = e.key.toLowerCase();
  if (k === 'arrowdown' || k === 'arrowup' || k === 's' || k === 'w') {
    i = (i + (k === 'arrowdown' || k === 's' ? 1 : items.length - 1)) % items.length;
    items.forEach((b, j) => b.classList.toggle('sel', j === i));
    items[i].focus({ preventScroll: true });
  } else if (k === 'enter' || k === ' ') { if (items[i]) gfTitlePick(items[i]); }
  else if (k === 'escape') gfTitleClose();
}
document.addEventListener('pointerover', (e) => {
  const b = GF.title && e.target.closest && e.target.closest('#gf-title .gft-mi');
  if (b && !b.classList.contains('sel')) { document.querySelectorAll('#gf-title .gft-mi').forEach((x) => x.classList.toggle('sel', x === b)); b.focus({ preventScroll: true }); }
});
document.addEventListener('click', (e) => { const b = GF.title && e.target.closest('#gf-title .gft-mi'); if (b) gfTitlePick(b); });
if (!gfHeadless && !(typeof SIM !== 'undefined' && SIM) && !/[?&]notitle\b/.test(location.search)) gfTitleOpen();

/* ---------------------------------------------------------------- screen transitions */
// A changed page slides in, its panels one after another; redraws of the same page stay still.
new MutationObserver(() => {
  const m = document.getElementById('main');
  if (m.classList.contains('static')) return;
  m.classList.remove('gf-enter'); void m.offsetWidth; m.classList.add('gf-enter');
  clearTimeout(GF.enterT); GF.enterT = setTimeout(() => m.classList.remove('gf-enter'), 700);
}).observe(document.getElementById('main'), { childList: true });

/* ---------------------------------------------------------------- gold counts up */
GF.gold = null;
const gfUpdate0 = update;
update = function () {
  gfUpdate0.apply(this, arguments);
  const el = document.getElementById('r-gold');
  if (!el) return;
  const g = Math.floor(S.gold);
  if (GF.gold === null || g < GF.gold || g - GF.gold < 2) GF.gold = g;
  else GF.gold += Math.max(1, Math.ceil((g - GF.gold) * 0.18));
  const t = fmt(GF.gold);
  if (el.textContent !== t) el.textContent = t;
};

/* ---------------------------------------------------------------- loot flies to the Bank */
GF.flyAt = 0;
function gfBankTarget() {
  const els = [...document.querySelectorAll('#rail .nq[data-nav="hero"], #tabbar [data-nav="hero"]')];
  return els.find((b) => b.getBoundingClientRect().width > 0) || null;
}
function gfFly(id, from) {
  const to = gfBankTarget();
  if (!to || !from || typeof tile !== 'function' || !ITEMS[id]) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const el = document.createElement('div');
  el.className = 'gf-fly';
  el.innerHTML = tile(id, null, { cls: 'xs' });
  const sx = a.left + a.width / 2, sy = a.top + a.height / 2, ex = b.left + b.width / 2, ey = b.top + b.height / 2;
  el.style.left = sx + 'px'; el.style.top = sy + 'px';
  document.body.appendChild(el);
  const dx = ex - sx, dy = ey - sy, lift = -Math.min(160, Math.abs(dx) * 0.35 + 60);
  const anim = el.animate([
    { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 0 },
    { transform: `translate(calc(-50% + ${dx * 0.25}px), calc(-50% + ${lift}px)) scale(1.15)`, opacity: 1, offset: 0.3 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.45)`, opacity: 0.9 },
  ], { duration: 720, easing: 'cubic-bezier(.45,0,.55,1)' });
  anim.onfinish = () => { el.remove(); to.classList.remove('gf-catch'); void to.offsetWidth; to.classList.add('gf-catch'); };
}
on('action', (d) => {
  if (document.hidden || !d.gains) return;
  const now = performance.now();
  if (now - GF.flyAt < 450) return;
  const id = Object.keys(d.gains).find((k) => d.gains[k] > 0);
  if (!id) return;
  const from = document.querySelector(`[data-focus="${d.skill}"] .fo-tile`) || document.querySelector('#nowbar .tile');
  if (!from) return;
  GF.flyAt = now;
  gfFly(id, from);
});
on('kill', (d) => {
  if (document.hidden || !d.loot) return;
  const ids = (Array.isArray(d.loot) ? d.loot.map((x) => (typeof x === 'string' ? x : x && (x.id || x[0]))) : Object.keys(d.loot)).filter((k) => k && ITEMS[k]);
  const from = document.querySelector('[data-portrait="enemy"]');
  ids.slice(0, 3).forEach((id, i) => setTimeout(() => gfFly(id, from), 260 + i * 120));
});

/* ---------------------------------------------------------------- Overview hub: pick a world */
document.addEventListener('click', (e) => {
  const w = e.target.closest('[data-hubworld]');
  if (!w) return;
  S.ui.hub = w.dataset.hubworld;
  dirty = true;
});
