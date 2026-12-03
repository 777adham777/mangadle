'use strict';
/* ==========================================================================
   ANIME IDLE RPG — sprite effects (2026-12-03)
   Every effect in the game is a pixel sprite sheet from the PVFX Foundry pack (CC0), imported by
   tools/vfx_import.py into assets/vfx with its timings in js/vfx-data.js.
   vfx(id, host, x, y, o) plays one at (x, y) inside host (its pivot lands there). One shared
   requestAnimationFrame steps every live effect; nothing runs when none is live.
   o: s (scale, default VFX_S), rot (deg), flip, delay (ms), filter (CSS), z, cls, blend, alpha (0-1),
      loop (keep a one-shot looping), dur (ms, ends a loop), speed (1 = the pack's timing), fade.
   Returns a handle { el, stop() }, or null (reduced motion, simulation, hidden tab, unknown id).
   vfxAt(id, el, o): centred on an element, in the fixed layer over the whole screen.
   vfxTile(id, host, o): a seamless tiling loop (rain, leaves) covering host, on a canvas.
   Loaded after vfx-data.js and draw-util.js (calmMotion), before arena.js.
   ========================================================================== */

const VFX_S = 3;
const vfxLive = [];
let vfxRaf = 0;
const vfxSrc = (id) => `assets/vfx/${id.replace(/[/:]/g, '-')}.webp`;
const VFX_IMG = {};
function vfxLoad(ids) {
  for (const id of ids) if (VFX_DATA[id] && !VFX_IMG[id]) { const im = new Image(); im.decoding = 'async'; im.src = vfxSrc(id); VFX_IMG[id] = im; }
}
const vfxOff = () => (typeof SIM !== 'undefined' && SIM) || document.hidden || calmMotion();

function vfxLayer() {
  let l = document.getElementById('vfx-layer');
  if (!l) { l = document.createElement('div'); l.id = 'vfx-layer'; l.setAttribute('aria-hidden', 'true'); document.body.appendChild(l); }
  return l;
}

function vfx(id, host, x, y, o) {
  o = o || {};
  const D = VFX_DATA[id];
  if (!D || !host || vfxOff() || vfxLive.length > 60) return null;
  vfxLoad([id]);
  const [w, h, px, py, n, ms, loop, , sw, sh] = D, s = o.s || VFX_S;
  const box = document.createElement('div');
  box.className = 'vfx' + (o.cls ? ' ' + o.cls : '');
  box.style.cssText = `left:${Math.round(x)}px;top:${Math.round(y)}px${o.z != null ? ';z-index:' + o.z : ''}`;
  const sp = document.createElement('i');
  const tf = [o.rot ? `rotate(${o.rot}deg)` : '', o.flip ? 'scaleX(-1)' : ''].filter(Boolean).join(' ');
  sp.style.cssText = `width:${w * s}px;height:${h * s}px;margin:${-py * s}px 0 0 ${-px * s}px;background-image:url("${vfxSrc(id)}");`
    + `background-size:${sw * s}px ${sh * s}px;transform-origin:${px * s}px ${py * s}px;${tf ? 'transform:' + tf + ';' : ''}`
    + `${o.filter ? 'filter:' + o.filter + ';' : ''}${o.blend ? 'mix-blend-mode:' + o.blend + ';' : ''}${o.alpha ? 'opacity:' + o.alpha + ';' : ''}visibility:hidden`;
  box.appendChild(sp);
  host.appendChild(box);
  const fx = { el: box, sp, w: w * s, h: h * s, n, ms: ms / (o.speed || 1), loop: !!(loop || o.loop), t0: performance.now() + (o.delay || 0), f: -1, end: 0, fade: o.fade, alpha: o.alpha || 1 };
  if (o.dur) fx.end = fx.t0 + o.dur;
  fx.stop = () => { fx.done = true; };
  vfxLive.push(fx);
  if (!vfxRaf) vfxRaf = requestAnimationFrame(vfxStep);
  return fx;
}

function vfxStep(now) {
  for (let i = vfxLive.length - 1; i >= 0; i--) {
    const fx = vfxLive[i];
    if (fx.done || !fx.el.isConnected || (fx.end && now >= fx.end)) { fx.el.remove(); vfxLive.splice(i, 1); continue; }
    if (now < fx.t0) continue;
    let f = Math.floor((now - fx.t0) / fx.ms);
    if (f >= fx.n) {
      if (!fx.loop) { fx.el.remove(); vfxLive.splice(i, 1); continue; }
      f %= fx.n;
    }
    if (f !== fx.f) {
      fx.f = f;
      fx.sp.style.backgroundPosition = `${-(f % 8) * fx.w}px ${-Math.floor(f / 8) * fx.h}px`;
      if (fx.sp.style.visibility) fx.sp.style.visibility = '';
    }
    if (fx.fade && fx.end) fx.sp.style.opacity = (fx.alpha * Math.max(0, Math.min(1, (fx.end - now) / fx.fade))).toFixed(2);
  }
  vfxRaf = vfxLive.length ? requestAnimationFrame(vfxStep) : 0;
}

// Centred on an element (or a point given as [x, y] in the viewport), over everything.
function vfxAt(id, el, o) {
  o = o || {};
  let x, y;
  if (Array.isArray(el)) [x, y] = el;
  else {
    if (!el || !el.getBoundingClientRect) return null;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return null;
    x = r.left + r.width * (o.ax != null ? o.ax : 0.5); y = r.top + r.height * (o.ay != null ? o.ay : 0.5);
  }
  return vfx(id, vfxLayer(), x + (o.dx || 0), y + (o.dy || 0), o);
}
// Where the player last pressed (for effects of a button: reforge, claim, unlock), else the screen's centre.
let vfxPtr = [0, 0, 0];
document.addEventListener('pointerdown', (e) => { vfxPtr = [e.clientX, e.clientY, performance.now()]; }, true);
const vfxClickAt = () => (performance.now() - vfxPtr[2] < 1500 ? [vfxPtr[0], vfxPtr[1]] : [innerWidth / 2, innerHeight * 0.42]);

// A tiling loop drawn on a canvas covering host (pixel-exact, scaled by CSS).
function vfxTile(id, host, o) {
  o = o || {};
  const D = VFX_DATA[id];
  if (!D || !host || calmMotion()) return null;
  vfxLoad([id]);
  const [w, h, , , n, ms] = D, s = o.s || VFX_S, im = VFX_IMG[id];
  const cv = document.createElement('canvas');
  cv.className = 'vfx-tile' + (o.cls ? ' ' + o.cls : '');
  host.appendChild(cv);
  const g = cv.getContext('2d');
  let f = -1, raf = 0;
  const draw = (now) => {
    if (!cv.isConnected) return;
    raf = requestAnimationFrame(draw);
    if (document.hidden || !im.complete || !im.naturalWidth) return;
    const cw = Math.max(1, Math.ceil(host.clientWidth / s)), ch = Math.max(1, Math.ceil(host.clientHeight / s));
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; f = -1; }
    const k = Math.floor(now / ms) % n;
    if (k === f) return;
    f = k;
    g.clearRect(0, 0, cw, ch);
    const sx = (k % 8) * w, sy = Math.floor(k / 8) * h;
    for (let y = 0; y < ch; y += h) for (let x = 0; x < cw; x += w) g.drawImage(im, sx, sy, w, h, x, y, w, h);
  };
  raf = requestAnimationFrame(draw);
  return { el: cv, stop: () => { cancelAnimationFrame(raf); cv.remove(); } };
}
