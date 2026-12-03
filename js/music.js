'use strict';
/* ==========================================================================
   Background music (2026-12-03). The loops are synthesized by tools/music_synth.py into assets/music from the
   same koto, shamisen, rin, shakuhachi and taiko models as the sound effects, all on D, so the game has one voice.
   Web Audio, sharing sfx.js's AudioContext once the first click or key has started it (its own context when
   Sound is off). One track per world, a combat bed in the Battle page, a title theme on request (musicPlay).
   Tracks load only when first needed, crossfade over 2 s and resume where they left off.
   Silent in a hidden tab. Settings → Display → Music. Loaded right after sfx.js (it reads sfx and UXSET).
   ========================================================================== */

// name: loop length in seconds (music_synth.py prints it). Each file holds one period + 1 s of the same music,
// and the music is exactly periodic, so any LOOP-long window loops seamlessly: we loop from MUSIC_AT.
const MUSIC = { title: 64, shinobi: 96, seas: 96, soul: 96, combat: 96 };
const MUSIC_AT = 0.5, MUSIC_FADE = 2, MUSIC_GAIN = 0.7, MUSIC_KEEP = 3;   // decoded tracks kept (~34 MB each)
UXSET.music = { label: 'Music', help: '', opts: [['off', 'Off'], ['30', 'Low'], ['60', 'Medium'], ['100', 'High']], def: '30' };

const music = { ctx: null, out: null, buf: {}, loading: {}, failed: {}, used: {}, pos: {}, cur: null, src: null, g: null, t0: 0, off: 0, force: null, want: null };
const musicVol = () => (+uxSet('music') || 0) / 100;   // 'off' → 0

// What should play for a page: the Battle page → combat; a world's page → that world; anywhere else → the world
// of the running activity (skill or fight), or the first world.
function musicFor(view) {
  if (music.force) return music.force;
  view = view || '';
  if (view.startsWith('battle')) return 'combat';
  const has = (r) => (r && MUSIC[r] && r !== 'title' && r !== 'combat' ? r : null);
  const [kind, r] = view.split(':');
  if (kind === 'realm' && has(r)) return r;
  const actR = S.action && SKILLS[S.action.skill] ? SKILLS[S.action.skill].realm : null;
  const zone = S.combat && S.combat.zone != null && typeof ZONES !== 'undefined' ? ZONES[S.combat.zone] : null;
  return has(actR) || has(zone && zone.realm) || has(WORLD_ORDER[0]) || 'title';
}
// The title screen (or any scene) can ask for a track: musicPlay('title'); musicPlay(null) goes back to the pages.
function musicPlay(name) {
  music.force = name && MUSIC[name] ? name : null;
  musicTick();
}

function musicStart() {
  if (music.ctx || SIM || !musicVol()) {
    if (music.ctx && music.ctx.state === 'suspended' && !document.hidden && musicVol()) music.ctx.resume().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  music.ctx = sfx.ctx || new AC();   // sfx.js's gesture listener runs first, so sfx.ctx is there when Sound is on
  music.out = music.ctx.createGain();
  music.out.gain.value = musicVol() * MUSIC_GAIN;
  music.out.connect(music.ctx.destination);
  musicTick();
}

function musicLoad(name) {
  if (music.buf[name] || music.loading[name] || performance.now() - (music.failed[name] || -1e9) < 60000) return;   // a failed file waits a minute
  music.loading[name] = fetch(`assets/music/${name}.${sfxExt}`)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((ab) => new Promise((ok, ko) => music.ctx.decodeAudioData(ab, ok, ko)))
    .then((b) => {
      music.buf[name] = b;
      // keep the few most recent tracks decoded, never the one playing or wanted
      const old = Object.keys(music.buf).filter((k) => k !== music.cur && k !== music.want).sort((a, b2) => (music.used[a] || 0) - (music.used[b2] || 0));
      while (Object.keys(music.buf).length > MUSIC_KEEP && old.length) delete music.buf[old.shift()];
      musicTick();
    })
    .catch(() => { music.failed[name] = performance.now(); })
    .finally(() => { delete music.loading[name]; });
}

function musicStop(fade) {
  if (!music.src) return;
  const c = music.ctx, now = c.currentTime, src = music.src, g = music.g;
  music.pos[music.cur] = (now - music.t0 + music.off) % MUSIC[music.cur];   // resume here next time
  g.gain.cancelScheduledValues(now);
  g.gain.setValueAtTime(g.gain.value, now);
  g.gain.linearRampToValueAtTime(0, now + fade);
  try { src.stop(now + fade + 0.05); } catch (e) { /* already stopped */ }
  src.onended = () => g.disconnect();
  music.src = music.g = music.cur = null;
}

function musicTick() {
  const c = music.ctx;
  if (!c || SIM) return;
  const vol = musicVol();
  music.out.gain.setTargetAtTime(vol * MUSIC_GAIN, c.currentTime, 0.15);
  if (!vol) { musicStop(0.4); return; }
  if (document.hidden || c.state !== 'running') return;
  const name = musicFor(S.ui && S.ui.view);
  music.want = name;
  if (name === music.cur) return;
  if (!music.buf[name]) { musicLoad(name); return; }   // the old track plays on until the new one is ready
  musicStop(MUSIC_FADE);
  const now = c.currentTime, src = c.createBufferSource(), g = c.createGain();
  src.buffer = music.buf[name];
  src.loop = true;
  src.loopStart = MUSIC_AT;
  src.loopEnd = MUSIC_AT + MUSIC[name];
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(1, now + MUSIC_FADE);
  src.connect(g).connect(music.out);
  music.off = music.pos[name] || 0;
  src.start(now, MUSIC_AT + music.off);
  Object.assign(music, { src, g, cur: name, t0: now });
  music.used[name] = now;
}

if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
  const musicGesture = () => musicStart();
  document.addEventListener('pointerdown', musicGesture, true);
  document.addEventListener('keydown', musicGesture, true);
  // Settings → Music: ux3.js stores the choice on the same click, then we follow it
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-uxset^="music:"]');
    if (t) setTimeout(() => { musicStart(); musicTick(); }, 0);
  });
  document.addEventListener('visibilitychange', () => {
    const c = music.ctx;
    if (!c) return;
    if (document.hidden) { if (c !== sfx.ctx) c.suspend().catch(() => {}); return; }   // sfx.js suspends the shared one
    if (musicVol()) c.resume().catch(() => {});
    musicTick();
  });
  setInterval(musicTick, 1000);
}
