'use strict';
/* ==========================================================================
   ANIME IDLE RPG — battle arena ("Grand Stage", 2026-11-24)
   The fight is seen through your eyes: no hero on screen, only the foe, big,
   in the middle of its world's painted stage. Its name, HP, wind-up and tags
   float above it; its drops sit in a corner, the farm rates in the other.
   You live in the command dock under the stage (ui.js VIEWS.battle): your HP,
   your swing, your techniques, your food.
   Every effect (impacts, casts, auras, the floor's ambient life) is a PVFX sprite played by js/vfx.js.
   Every foe is a painted sprite (js/monster-art.js, made by tools/slice_monster_sheet.py),
   animated in CSS: it breathes, coils before a blow, lunges at you, flashes when hit, falls.
   Variants: Hardcore and Rift Tear foes use their own image, Ascension tiers recolour it.
   Without a sprite, a foe falls back to its drawn creature (creatures.js) or its icon.
   The foe's HUD reads its kit (foes.js): role, weakness, traits, statuses,
   the move it is winding up, boss phases and shield.
   Loaded after draw-util.js and creatures.js, before ui-systems.js.
   ========================================================================== */

const ELEM_ICON = { fire: 'fire', lightning: 'lightning-trio', wind: 'wingfoot', bleed: 'fangs', drain: 'heart-plus' };
const ELEM_NAME = { fire: 'Fire', lightning: 'Lightning', wind: 'Wind', bleed: 'Bleed', drain: 'Drain' };
// Sprite size on the floor: the sheet cell maps to FOE_PX (guardians: BOSS_PX), times the foe's size
// class from docs/MONSTER-SPRITES.md (the generator drew nearly everything at full height).
const FOE_PX = 290, BOSS_PX = 360, SIZE_K = { S: 0.65, M: 0.85, L: 1 };
const FOE_SIZE = {
  'Golem': 'L', 'Cannon Brute': 'L', 'Merfolk': 'L', 'Leviathan': 'L', 'Towering': 'L', 'Lancer': 'L', 'Raging Ape': 'L', 'Commander': 'L',
  'Horned Mutant': 'L', 'Bound Corpse': 'L', 'Elder Curse': 'L', 'Wyvern': 'L', 'Ruin Guardian': 'L', 'Feral Chimera': 'L', 'Living Statue': 'L',
  'Pillar Warrior': 'L', 'Wind Pillar': 'L', 'Sprout Fiend': 'S',
};
const foeSize = (n) => { for (const k in FOE_SIZE) if (n.includes(k)) return FOE_SIZE[k]; return 'M'; };
// A foe with its own sprite uses it (dungeon lords, new foes); else its base foe's, recoloured (Torn, lord).
// v2 sprites (docs/MONSTER-SPRITES-V2.md) carry their size class in the drawing: top at ~90% of the cell for a boss.
function foeSprite(e) {
  if (typeof MONSTER_ART === 'undefined') return null;
  const own = MONSTER_ART[e.name], n = own ? e.name : e.base || e.name, m = own || MONSTER_ART[n];
  if (!m) return null;
  const torn = !own && !m.boss && /^Torn /.test(e.name), v = torn ? '-torn' : e.hard || (e.lord && !own) ? '-hard' : '';
  const px = m.v === 2 ? (m.boss ? BOSS_PX : FOE_PX) * m.h / 0.9 : m.boss ? BOSS_PX * m.h : FOE_PX * m.h * SIZE_K[foeSize(n)];
  return { src: `assets/monsters/${m.p}${v}.webp`, h: Math.round(px), a: m.a };
}
// Foe portrait: its sprite, else its drawn creature, else its icon.
function foeArtHTML(e, realm, opts) {
  const n = e.base || e.name, sp = foeSprite(e);
  if (sp) {
    const t = realm && typeof ascTier === 'function' && !(opts && opts.still) ? ascTier(realm) : 0;
    return `<img class="foe-png ${t ? 'asc' + t : ''}" src="${sp.src}" alt="${esc(n)}" draggable="false">`;
  }
  if (creatureOf(n)) return creatureSVG(n, opts);
  return `<span class="creature">${ic('enemy', n)}</span>`;
}

/* ------------------------------------------------------------- markup */
const foeCr = () => document.querySelector('[data-portrait="enemy"] svg.cr');
const foePng = () => document.querySelector('[data-portrait="enemy"] img.foe-png');
const foeFighter = () => document.querySelector('.ar-floor .fighter.enemy');
const meDock = () => document.querySelector('.gs-me');
// A chip: icon + short label, tooltip on hover.
const chip = (icon, label, tip, cls) => `<span class="fchip ${cls || ''}" title="${esc(tip)}">${gi(icon)}${label ? `<em>${esc(label)}</em>` : ''}</span>`;
function foeTagsHTML(e) {
  const K = kitOf(e);
  if (!K) return '';
  const R = ROLES[K.role], out = [chip(R.icon, R.name, `Role: ${R.name}`, 'role')];
  if (K.weak) out.push(chip(ELEM_ICON[K.weak], 'Weak', `Weak to ${ELEM_NAME[K.weak]}: techniques with that tag, and a weapon awakened to it, deal +${pct(WEAK_MULT - 1)}`, 'weak'));
  if (K.resist) out.push(chip(ELEM_ICON[K.resist], 'Resists', `Resists ${ELEM_NAME[K.resist]}: ${pct(1 - RESIST_MULT)} less damage from it`, 'resist'));
  const tr = Object.assign({}, K.trait ? { [K.trait[0]]: K.trait[1] } : {});
  for (const [id, x] of S.combat.affix || []) tr[id] = x;
  for (const id in tr) out.push(chip(TRAITS[id].icon, TRAITS[id].name, TRAITS[id].desc(tr[id]), (S.combat.affix || []).some((a) => a[0] === id) ? 'affix' : 'trait'));
  return out.join('');
}
// The farm rates, top right of the stage (once: the activity bar hides its numbers on this page).
function gsRatesHTML() {
  const c = combatRates();
  return `<div class="gs-rates"><div><small>Kills / h</small><b>≈${fmt(c.kph)}</b></div><div><small>XP / h</small><b>≈${fmt(c.xph)}</b></div><div><small>Gold / h</small><b>≈${fmt(c.goldh)}</b></div></div>`;
}
// The drops strip on the stage: one row, the 6 rarest drops, then "+N" opening the Drops tab (full list there).
const GS_DROPS = 6;
function gsDropTiles(e) {
  const keep = new Set(e.drops.map((d, i) => [i, rarity(d[0]), d[1]]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, GS_DROPS).map((x) => x[0]));
  const more = e.drops.length - keep.size;
  return e.drops.filter((d, i) => keep.has(i)).map(([id, ch]) => {
    const r = fmtRate(ch < 0.2 ? ch * luckMult() : ch);
    return tile(id, r, { cls: 'xs', unknown: !isFound(id), r: rarity(id), nattrs: `title="${r}"` });
  }).join('') + (more ? `<button class="tile r0 xs gs-dmore" data-gsdrops title="All drops"><span class="tile-art">+${more}</span></button>` : '');
}
document.addEventListener('click', (ev) => {
  if (!ev.target.closest('[data-gsdrops]')) return;
  const el = document.querySelector('.gs-tabs .sk-pane[data-pane="drops"] > *');
  showPaneOf(el);
  if (el) el.scrollIntoView({ behavior: calmMotion() ? 'auto' : 'smooth', block: 'nearest' });
});
// The stage: the foe's plate, the foe, its drops, the rates. Redrawn on every spawn (ui.js).
function stageHTML() {
  const C = S.combat, e = curEnemy(), z = C.zone != null ? ZONES[C.zone] : null;
  const realm = z ? z.realm : WORLD_ORDER[0];
  let plate = '', foe = '', side = '';
  if (!z) foe = C.down ? gsDownHTML(C.down) : `<div class="f-empty gs-pick" data-gostages>${ui('map')}<b>Choose a stage</b></div>`;
  else if (!e) foe = `<div class="f-empty searching">${ui('battle')}<b>Searching for a foe…</b></div>`;
  else {
    const boss = z.boss, K = kitOf(e), n = e.base || e.name, sp = foeSprite(e), cr = !sp && creatureOf(n);
    const ticks = K && K.phases ? '<s style="left:66%"></s><s style="left:33%"></s>' : '';
    const rank = e.dg ? `<span class="boss-tag ${e.lord ? '' : 'dg'}">${e.lord ? 'Dungeon lord' : `Room ${e.room} / ${DG_ROOMS}`}</span>` : boss ? '<span class="boss-tag">Boss</span>' : e.rank ? `<span class="boss-tag ${e.rank === 2 ? '' : 'elite'}">${e.rank === 2 ? 'Mini-boss' : 'Elite'}</span>` : '';
    plate = `<div class="gs-plate fhud enemy ${boss ? 'boss' : ''}">
      <div class="gs-name">${rank}<b>${esc(e.name)}</b><span class="f-stats"><span title="Max hit">${ui('atk')}${fmt(e.atk)}</span><span title="Defense">${ui('def')}${fmt(e.def)}</span><span title="Attack speed">${ui('spd')}${e.spd}s</span></span></div>
      <div class="hpbar enemy"><i data-ehp></i><b class="shieldbar" data-eshield></b>${ticks}<span data-ehptext></span></div>
      <div class="castbar" data-ecast><div class="atkbar enemy"><i data-eatk></i></div><span data-ecastname></span></div>
      <div class="ftags">${foeTagsHTML(e)}</div><div class="stchips foe" data-est></div></div>`;
    side = `<div class="gs-drops"><small>Drops</small><div class="drops">${gsDropTiles(e)}${z.dungeon ? `<span class="dg-clear" title="Clear all five rooms: the chest, and a chance at a set piece"><small>Clear</small>${tile(dgChest(z.dungeon), null, { cls: 'xs', unknown: !isFound(dgChest(z.dungeon)) })}${dgPieces(z.dungeon).map((p) => tile(p, null, { cls: 'xs', unknown: !S.found[p] })).join('')}</span>` : ''}</div></div>`;
    const size = cr && cr[1].size ? cr[1].size : 1;
    const kind = sp ? 'foe-png' : cr ? 'foe-cr' : 'foe-beast';
    foe = `<div class="fighter enemy enter ${boss ? 'boss' : ''} ${kind} ${e.rank ? 'rank' + e.rank : ''}" style="--sz:${size}${sp ? `;--mh:${sp.h};--ma:${sp.a}` : ''}"><div class="f-art" data-portrait="enemy">${foeArtHTML(e, realm)}</div><div class="windmark">!</div></div>`;
  }
  return `<div class="arena-art-bg" data-combat-bg="${realm}" aria-hidden="true"></div>
    <div class="ar-floor" style="--rc:${rc(realm)}">
      <div class="cb-amb" aria-hidden="true"></div>
      ${foe}
    </div>
    ${plate}${z && e && !z.dungeon ? gsRatesHTML() : ''}${side}`;
}

// After a defeat, until you pick a stage again: what beat you and why, and where to go now.
function gsDownHTML(d) {
  const zi = d.zone, z = ZONES[zi], realm = z ? z.realm : WORLD_ORDER[0];
  const safe = typeof bestZone === 'function' ? bestZone() : -1;
  const [dl, dc] = z && !z.dungeon ? zoneDanger(zi) : ['', ''];
  const food = d.food ? `${fmt(d.food)} food left` : 'no food left';
  const retry = z && !z.dungeon ? gbtn('Retry', 'battle', `data-zone="${zi}"`, 'sm') : z ? gbtn('Dungeons', 'chest', 'data-nav="battle#gs-dungeons"', 'sm') : '';
  const go = safe >= 0 && safe !== zi ? gbtn(`${esc(ZONES[safe].name)} · ${zoneDanger(safe)[0]}`, 'map', `data-zone="${safe}"`, 'dark sm') : '';
  return `<div class="gs-dead" style="--rc:${rc(realm)}">
    <span class="gd-art">${foeArtHTML({ name: d.name, base: d.base }, realm, { still: true })}</span>
    <div class="gd-txt"><small>Defeated</small><b>${esc(d.name)}</b>${dl ? `<span class="danger ${dc}">${dl}</span>` : ''}
      <p>Hits ${fmt(d.atk)} · your HP ${fmt(d.hp)} · ${food}</p>
      <div class="gd-acts">${retry}${go}</div></div></div>`;
}

/* ------------------------------------------------------------- live HUD */
// Your running technique effects, shown with the foes' statuses (one common strip).
const FX_VIEW = {
  mist: ['dodge', 'Mist Step', 'Dodge chance'], skin: ['shield', 'Iron Skin', 'Less damage taken'], fore: ['all-seeing-eye', 'Foresight', 'Dodge chance'],
  ward: ['soul', 'Soul Ward', 'Less damage taken'], cshield: ['shield', 'Chain Shield', 'Less damage taken'], regen: ['heart-plus', 'Regeneration', 'Recovering HP'],
  scarlet: ['third-eye', 'Scarlet Eyes', 'Techniques stronger'], domain: ['magic-swirl', 'Domain', 'Domain Release open'],
};
const FX_ON_FOE = { mark: ['tied-scroll', 'Sealed', 'Takes more damage'], chain: ['spider-web', 'Chained', 'Deals less damage'], burn: ['fire', 'Burning', 'Burns every second'], puppet: ['puppet', 'Puppet Thread', 'Attacks slower'] };
const secs = (t) => (t > 999 ? '' : Math.ceil(t) + 's');
function stChips(side) {
  const out = [];
  for (const id in RT.st[side]) {
    const s = RT.st[side][id], D = STATUS[id];
    if (!s || s.t <= 0) continue;
    const label = id === 'shield' ? fmt(s.v) : (s.n > 1 ? '×' + s.n + ' ' : '') + secs(s.t);
    out.push(`<span class="stchip ${D.bad ? 'bad' : 'buff'} st-${id}" title="${esc(D.name + ': ' + D.desc)}">${gi(D.icon)}${esc(D.name)}${label ? `<b>${label}</b>` : ''}</span>`);
  }
  const fx = side === 'p' ? FX_VIEW : FX_ON_FOE;
  for (const k in fx) if ((RT.fx[k] || 0) > 0) out.push(`<span class="stchip tech" title="${esc(fx[k][1] + ': ' + fx[k][2])}">${gi(fx[k][0])}${esc(fx[k][1])}<b>${secs(RT.fx[k])}</b></span>`);
  return out.join('');
}
let stSig = '';
UPD.push(() => {
  const pBox = document.querySelector('[data-pst]');
  if (!pBox) return;
  const eBox = document.querySelector('[data-est]');
  const p = stChips('p'), e = eBox ? stChips('e') : '';
  if (p + e !== stSig) { stSig = p + e; pBox.innerHTML = p; if (eBox) eBox.innerHTML = e; }
  const me = meDock();
  if (me) me.classList.toggle('stunned', stOn('p', 'stun'));
  // the technique buttons in the dock: cooldown sweep, "ready" glow
  for (const b of document.querySelectorAll('[data-gstech]')) {
    const id = b.dataset.gstech, cd = Math.max(0, RT.cd[id] || 0), T = techCd(id) || 1;
    b.style.setProperty('--cd', (cd / T).toFixed(3));
    b.classList.toggle('cool', cd > 0.05);
    setText(b.querySelector('s'), cd > 0.05 ? Math.ceil(cd) + 's' : '');
  }
  const C = S.combat, foe = curEnemy(), cast = document.querySelector('[data-ecast]');
  if (cast && foe) {
    const m = RT.foe.next, wind = !!(m && m.tele);
    cast.classList.toggle('winding', wind);
    const ff = foeFighter();
    if (ff) ff.classList.toggle('winding', wind);
    setText(cast.querySelector('[data-ecastname]'), wind ? m.name : '');
    const sh = stOf('e', 'shield'), bar = document.querySelector('[data-eshield]');
    if (bar) bar.style.width = sh && sh.t > 0 && sh.v > 0 ? Math.min(100, (sh.v / foe.hp) * 100) + '%' : '0';
  }
});

// The top bar's "next stage" progress (ui.js gsTopHTML).
UPD.push(() => {
  const bar = $('[data-gsnext]');
  if (!bar) return;
  const N = gsNextInfo();
  if (!N || N.open) return;
  bar.style.width = (N.have / N.need) * 100 + '%';
  setText($('[data-gsnexttxt]'), N.boss ? (N.have ? 'Boss defeated' : 'Defeat the boss') : `${N.have} / ${N.need} kills`);
});

/* ------------------------------------------------------------- reactions (combat animation) */
// You are the camera. Your blows land on the foe: an impact drawn by your weapon's family (blade, quick,
// heavy, spear, bow, gun, fist), a flash and a knock-back on the foe; bows and guns fire a projectile from
// the bottom of the screen. The foe coils before its blow (it watches its swing timer), lunges at you,
// and its hit lands on the screen: claw marks, a red flash, the dock shakes. Crits and big hits get a bigger
// moment (larger impact, a flash, a small shake of the stage). Reduced motion: flashes only.
// A weapon's shape, from its id.
function weaponKind(id) {
  const n = id || '';
  return /bow/.test(n) ? 'bow' : /hammer/.test(n) ? 'hammer' : /cannon/.test(n) ? 'cannon' : /gauntlet/.test(n) ? 'fist'
    : /claw/.test(n) ? 'claw' : /sickle/.test(n) ? 'sickle' : /lance/.test(n) ? 'lance' : /cleaver/.test(n) ? 'cleaver'
    : /katana|blade/.test(n) ? 'katana' : /kunai|senbon|tanto|fang|wakizashi/.test(n) ? 'short' : 'cutlass';
}
const CB_KIND = { katana: 'blade', cutlass: 'blade', sickle: 'blade', short: 'quick', hammer: 'heavy', cleaver: 'heavy', lance: 'spear', bow: 'bow', cannon: 'gun', fist: 'fist', claw: 'fist' };
function cbFam(id) {
  if (!id || !ITEMS[id]) return 'fist';
  const k = weaponKind(id);
  if (k !== 'cutlass') return CB_KIND[k] || 'blade';
  // a plain sword shape: the item's own family (forge.js, or it.fam behind a manga name) refines it
  const af = ITEMS[id].fam || (typeof armFamily === 'function' ? armFamily(id) : '');
  return af === 'short' ? 'quick' : 'blade';
}
// Per family, in turn: the impact, more impacts (ms after the first), a projectile [kind, flight ms].
const CB_SEQ = {
  blade: [{ fx: 'slash' }, { fx: 'draw' }, { fx: 'rise' }, { fx: 'slash' }, { fx: 'pierce' }],
  quick: [{ fx: 'x', extra: [110] }, { fx: 'x', extra: [110] }],
  heavy: [{ fx: 'smash' }],
  spear: [{ fx: 'pierce' }, { fx: 'pierce', extra: [130] }],
  bow: [{ fx: 'arrow', proj: 'arrow', fly: 160 }],
  gun: [{ fx: 'shot', proj: 'bullet', fly: 90 }, { fx: 'shot', proj: 'bullet', fly: 90, extra: [100] }],
  fist: [{ fx: 'punch', extra: [120] }, { fx: 'upper' }],
};
const cbOk = () => inBattleView() && !document.hidden && !!document.querySelector('.ar-floor');
const cbFloorEl = () => document.querySelector('.ar-floor');
const cbArt = () => foePng() || foeCr() || document.querySelector('.ar-floor .fighter.enemy .creature');
const cbS = { p: { n: 0 }, e: { coil: 0 } };
let cbLastHit = 0;
function cbVar() {
  const fam = cbFamOf(), L = CB_SEQ[fam] || CB_SEQ.blade;
  return Object.assign({ fam }, L[cbS.p.n++ % L.length]);
}
const cbFamOf = () => cbFam(S.equip && S.equip.weapon);
// the foe's box inside the floor (layout box: unaffected by its animations)
function cbBox() {
  const f = foeFighter();
  if (!f) return null;
  return { x: f.offsetLeft, y: f.offsetTop, w: f.offsetWidth, h: f.offsetHeight, cx: f.offsetLeft + f.offsetWidth / 2, el: f };
}
// where your blows land (a spread around the foe's chest), and where you stand (the bottom of the screen)
function cbHitAt() {
  const b = cbBox();
  if (!b) return [0, 0];
  return [b.cx + b.w * (Math.random() * 0.36 - 0.18), b.y + b.h * (0.32 + Math.random() * 0.26)];
}
function cbYouAt() {
  const f = cbFloorEl();
  return f ? [f.offsetWidth / 2 + (Math.random() * 80 - 40), f.offsetHeight * 0.9] : [0, 0];
}
// The struck foe: a white flash and a small push away from you.
function cbKnock(big, kind) {
  const el = cbArt();
  if (!el || !el.animate) return;
  if (!el.dataset.cbf) el.dataset.cbf = getComputedStyle(el).filter || 'none';
  const base = el.dataset.cbf === 'none' ? '' : el.dataset.cbf;
  const fl = (b) => ((b ? `brightness(${b}) ` : '') + base).trim() || 'none';
  if (calmMotion()) { el.animate([{ filter: fl(1.8) }, { filter: fl(0) }], { duration: 180 }); return; }
  const k = big ? 0.93 : 0.965, sq = kind === 'smash' ? ' scale(1.04,0.9)' : '', sx = (Math.random() < 0.5 ? -1 : 1) * (big ? 10 : 5);
  el.animate([
    { transform: 'none', filter: fl(3) },
    { transform: `translate(${sx}px,-6px) scale(${k})${sq}`, filter: fl(2.2), offset: 0.2 },
    { transform: `translate(${sx * 0.4}px,-2px) scale(${(1 + k) / 2})`, filter: fl(1.2), offset: 0.55 },
    { transform: 'none', filter: fl(0) },
  ], { duration: big ? 380 : 260, easing: 'cubic-bezier(.2,.7,.3,1)' });
}
// A small shake of the stage (big moments only), and a one-frame inverted "impact frame" for the biggest.
function cbShake(n) {
  const f = document.querySelector('#stage');
  if (!f || calmMotion()) return;
  const a = n || 5;
  f.animate([{ transform: 'none' }, { transform: `translate(${-a}px,${a * 0.4}px)` }, { transform: `translate(${a * 0.8}px,${-a * 0.4}px)` }, { transform: `translate(${-a * 0.5}px,${a * 0.2}px)` }, { transform: `translate(${a * 0.3}px,0)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out' });
}
function cbImpactFrame() {
  const f = cbFloorEl();
  if (!f || calmMotion()) return;
  f.animate([{ filter: 'invert(1) grayscale(1) contrast(1.8)' }, { filter: 'invert(1) grayscale(1) contrast(1.8)', offset: 0.55 }, { filter: 'none' }], { duration: 120 });
}
// The foe's blow reaches you: a red flash over the stage and the dock jolts.
function cbHurt(big) {
  const st = document.querySelector('#stage'), me = meDock();
  if (st) { const v = document.createElement('div'); v.className = 'gs-hurt' + (big ? ' big' : ''); st.appendChild(v); setTimeout(() => v.remove(), 520); }
  retrigger(me, 'jolt');
  if (big) cbShake(big === 2 ? 8 : 5);
}
// ---- impacts: every one is a sprite from the PVFX pack (js/vfx.js)
// kind → sprite. The blade's draw cut takes your weapon's rarity colour (Epic void, Legendary holy, Mythic crimson).
const CB_FX = {
  slash: 'melee/sword-combo', rise: 'melee/greatsword-sweep', draw: 'melee/quickdraw-slash', x: 'melee/dagger-slash', pierce: 'melee/spear-thrust',
  smash: 'impacts/hit-spark', punch: 'impacts/punch-hit', upper: 'melee/uppercut', arrow: 'projectiles/arrow-impact', shot: 'explosions/small-explosion',
  claw: 'melee/shadow-claw', magic: 'impacts/magic-hit', fire: 'projectiles/fireball-impact', shield: 'impacts/block-guard', whiff: 'movement/dodge-roll-whoosh',
  reap: 'melee/scythe-reap', bolt: 'projectiles/lightning-bolt-impact', arcane: 'projectiles/arcane-bolt-impact', shuriken: 'projectiles/shuriken-impact',
};
const CB_DRAW_VAR = { 4: ':void', 5: ':holy', 6: ':crimson' };
// sprites that point along +x (rotated freely); the others only tilt a little
const CB_AIM = { pierce: 1, arrow: 1, bolt: 1, arcane: 1, shuriken: 1 };
const cbSc = () => { const f = cbFloorEl(); return f && f.offsetHeight < 300 ? 2 : 3; };
const cbLoopMs = (id, k) => { const D = VFX_DATA[id]; return D ? D[4] * D[5] * (k || 1) : 600; };
let cbLive = 0;
function cbFx(x, y, kind, col, o) {
  o = o || {};
  const f = cbFloorEl();
  if (!f || cbLive > 10) return;
  let id = typeof kind === 'string' && kind.includes('/') ? kind : CB_FX[kind];
  if (!id) return;
  if (kind === 'draw' && o.r && CB_DRAW_VAR[o.r]) id += CB_DRAW_VAR[o.r];
  const big = !!o.big, s = (o.near ? 4 : cbSc()) + (big ? 1 : 0);
  const rot = o.rot != null ? o.rot : CB_AIM[kind] ? -20 + Math.random() * 40 : Math.random() * 30 - 15;
  const h = vfx(id, f, x, y, { s, rot, flip: o.dir ? o.dir < 0 : Math.random() < 0.5, filter: o.filter, cls: o.near ? 'near' : '' });
  if (!h) return;
  cbLive++;
  setTimeout(() => cbLive--, cbLoopMs(id));
  if (big) {
    vfx('impacts/crit-hit', f, x, y, { s: s - 1, rot: Math.random() * 40 - 20, flip: Math.random() < 0.5, cls: o.near ? 'near' : '' });
    if (big === 2 && !o.near) { const b = cbBox(); if (b) vfx('impacts/shockwave-ring', f, b.cx, b.y + b.h * 0.94, { s: cbSc() + 1, cls: 'back' }); }
  }
}
// A projectile from you (the bottom of the screen) to the foe: its flight loop, shrinking as it flies away.
const CB_PROJ = {
  arrow: 'projectiles/arrow-flight', bullet: 'scifi/bullet-tracer', kunai: 'projectiles/shuriken-flight', ball: 'projectiles/fireball-flight',
  ki: 'projectiles/lightning-bolt-flight', orb: 'projectiles/arcane-bolt-flight',
};
function cbProj(kind, fly, delay, to) {
  if (calmMotion() || !CB_PROJ[kind]) return;
  const go = () => {
    const f = cbFloorEl();
    if (!f) return;
    const [x0, y0] = cbYouAt(), [x1, y1] = to || cbHitAt();
    const r = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    const h = vfx(CB_PROJ[kind], f, x0, y0, { s: cbSc(), rot: r, loop: 1, dur: fly + 40, cls: 'near' });
    if (!h) return;
    const T = (x, y, k) => `translate(${Math.round(x)}px,${Math.round(y)}px) scale(${k})`;
    h.el.animate([{ transform: T(0, 0, 1.5), opacity: 0.6 }, { transform: T((x1 - x0) / 2, (y1 - y0) / 2 - 20, 1.15), opacity: 1, offset: 0.5 }, { transform: T(x1 - x0, y1 - y0, 0.75), opacity: 1 }],
      { duration: fly, easing: 'cubic-bezier(.3,.6,.6,1)', fill: 'forwards' });
  };
  if (delay > 0) setTimeout(go, delay); else go();
}
// The damage number ui.js just made: its weight (size by share of HP), and it waits for the impact.
function cbFloat(delay, cls, i) {
  const box = document.getElementById('fx'), f = box && box.lastElementChild;
  if (!f || f.dataset.cb || !f.classList.contains('float')) return;
  f.dataset.cb = '1';
  if (cls) f.classList.add(...cls.split(' ').filter(Boolean));
  if (i) { f.style.left = parseFloat(f.style.left) + i * 16 + 'px'; f.style.top = parseFloat(f.style.top) - i * 14 + 'px'; }
  if (delay > 0) { const d = Math.min(650, Math.round(delay)); f.style.animationDelay = d + 'ms'; f.style.animationDuration = 1100 - d + 'ms'; }
}
const cbWeight = (share) => (share >= 0.2 ? 'cb-huge' : share >= 0.08 ? 'cb-big' : share < 0.02 ? 'cb-small' : '');
const cbRar = () => { const id = S.equip && S.equip.weapon; return id && ITEMS[id] ? rarity(id) : 0; };
// Your blow lands on the foe (after `at` ms): the impact, the flash and push, more impacts for combos.
function cbLand(v, d, at, big) {
  const go = () => {
    if (!cbOk()) return;
    const [x, y] = cbHitAt();
    if (d.dodge) {
      const el = cbArt(), s = Math.random() < 0.5 ? -1 : 1;
      if (el && el.animate && !calmMotion()) el.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${26 * s}px)`, opacity: 0.55, offset: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.2,.8,.3,1)' });
      const b = cbBox();
      if (b) cbFx(b.cx + 30 * s, b.y + b.h * 0.92, 'whiff', null, { dir: s, rot: 0 });
      return;
    }
    const kind = d.blocked && !d.label && d.dmg === d.blocked ? 'shield' : v.fx, r = cbRar();
    cbFx(x, y, kind, null, { big, r });
    cbKnock(big, kind);
    if (big) cbShake(big === 2 ? 7 : 5);
    for (const ms of v.extra || []) setTimeout(() => { if (!cbOk()) return; const [x2, y2] = cbHitAt(); cbFx(x2, y2, kind, null, { r }); cbKnock(false); }, ms);
    if (kind === 'smash') { const b = cbBox(); if (b) vfx('melee/hammer-smash', cbFloorEl(), b.cx, b.y + b.h * 0.96, { s: cbSc() + 1, cls: 'back' }); }
    if (v.feet) { const b = cbBox(); if (b) vfx(v.feet, cbFloorEl(), b.cx, b.y + b.h * 0.96, { s: cbSc() + 1, dur: v.feetMs || cbLoopMs(v.feet), fade: 300, cls: 'back' }); }
    if (v.body) { const b = cbBox(); if (b) vfx(v.body, cbFloorEl(), b.cx, b.y + b.h * 0.96, { s: cbSc() + 1, dur: v.bodyMs || cbLoopMs(v.body), fade: 300, cls: 'aura' }); }
  };
  if (at > 0) setTimeout(go, at); else go();
}
// Your swing: a projectile for bows and guns, then the impact.
function cbSwingP(d) {
  const v = cbVar(), e = curEnemy(), share = d.dmg ? d.dmg / (e ? e.hp : 1e9) : 0;
  const big = d.crit || share >= 0.18 ? (share >= 0.3 ? 2 : 1) : 0;
  const at = v.proj && !calmMotion() ? v.fly : 0;
  if (v.proj) cbProj(v.proj, v.fly, 0);
  cbLand(v, d, at, big);
  return { at, big, share };
}
// The foe's swing: it lunges at you, and its blow lands on the screen (red claws, close to the camera).
const CB_RED = 'hue-rotate(95deg) saturate(1.5) brightness(1.1)';
function cbSwingE(d) {
  const c = foePng() || foeCr();
  if (c) { c.classList.remove('cb-coil'); retrigger(c, 'atk'); }
  cbS.e.coil = 0;
  const share = d.dmg ? d.dmg / pMaxHp() : 0, big = d.crit || share >= 0.12 ? (share >= 0.3 ? 2 : 1) : 0, at = calmMotion() ? 0 : 140;
  setTimeout(() => {
    if (!cbOk()) return;
    const [x, y] = cbYouAt();
    if (d.dodge) { cbFx(x, y - 20, 'whiff', null, { near: true, rot: 0 }); return; }
    const blocked = d.blocked && d.dmg === d.blocked;
    cbFx(x, y - 60, blocked ? 'shield' : 'claw', null, { big, near: true, filter: blocked ? '' : CB_RED });
    cbHurt(big);
  }, at);
  return { at, big, share };
}
UPD.push(() => {
  const C = S.combat, e = curEnemy();
  if (!e || C.zone == null || C.enemy == null || !cbOk()) return;
  // the foe coils ~0.3 s before its blow
  if (!cbS.e.coil && C.eT > 0 && C.eT <= 0.3) { cbS.e.coil = 1; const c = foePng() || foeCr(); if (c) c.classList.add('cb-coil'); }
  else if (cbS.e.coil && C.eT > 0.4) { cbS.e.coil = 0; const c = foePng() || foeCr(); if (c) c.classList.remove('cb-coil'); }
});

// ---- techniques: each has its cast at your feet (bottom of the screen), then its own blows, projectile or aura.
// cast: the power-up sprite; hit: the impact; proj: the flight; feet / body: a sprite on the foe; you: an aura on you.
// melee / proj / blast / domain / aura / seal keep the timing of each kind.
const CB_TECH = {
  shadow_strike: { k: 'melee', cast: 'shadow/shadow-cast', hit: 'melee/quickdraw-slash:void' },
  reaper_slash: { k: 'melee', cast: 'shadow/shadow-cast', hit: 'melee/scythe-reap' },
  iron_fist: { k: 'melee', cast: 'arcane/arcane-cast', hit: 'impacts/punch-hit', feet: 'impacts/shockwave-ring:ember' },
  nen_enhance: { k: 'melee', cast: 'holy/holy-cast', hit: 'melee/uppercut' },
  kunai_volley: { k: 'proj', cast: 'arcane/arcane-cast', proj: 'kunai', hit: 'projectiles/shuriken-impact' },
  cannon_volley: { k: 'proj', cast: 'fire/fire-cast', proj: 'ball', hit: 'explosions/small-explosion' },
  ki_blast: { k: 'proj', cast: 'lightning/lightning-cast', proj: 'ki', hit: 'projectiles/lightning-bolt-impact' },
  nen_emit: { k: 'proj', cast: 'arcane/arcane-cast', proj: 'orb', hit: 'projectiles/arcane-bolt-impact' },
  fire_lotus: { k: 'blast', cast: 'fire/fire-cast', hit: 'projectiles/fireball-impact', feet: 'fire/flame-ring' },
  domain_blaze: { k: 'domain', col: '#ff6a2b', cast: 'fire/fire-cast', hit: 'explosions/fire-nova', body: 'fire/fire-tornado', bodyMs: 1400 },
  domain_storm: { k: 'domain', col: '#7df9ff', cast: 'lightning/lightning-cast', hit: 'lightning/lightning-strike', feet: 'lightning/storm-field', feetMs: 1500 },
  domain_garden: { k: 'domain', col: '#ff3f6a', cast: 'shadow/shadow-cast', hit: 'shadow/blood-nova' },
  domain_shrine: { k: 'domain', col: '#9bffb0', cast: 'holy/holy-cast', hit: 'impacts/magic-hit', feet: 'holy/sanctuary', feetMs: 1500, you: 'holy/holy-heal' },
  healing_palm: { k: 'aura', cast: 'holy/holy-cast', you: 'holy/holy-heal' },
  mist_step: { k: 'aura', cast: 'arcane/arcane-cast', you: 'arcane/blink-out' },
  iron_skin: { k: 'aura', cast: 'holy/holy-cast', you: 'holy/barrier-block' },
  foresight: { k: 'aura', cast: 'arcane/arcane-cast', you: 'wind/updraft' },
  soul_ward: { k: 'aura', cast: 'holy/holy-cast', you: 'holy/shield-bubble' },
  nen_conjure: { k: 'aura', cast: 'arcane/arcane-cast', you: 'scifi/energy-shield:void' },
  nen_special: { k: 'aura', cast: 'shadow/shadow-cast', you: 'status/berserk' },
  sealing_mark: { k: 'seal', cast: 'lightning/lightning-cast', feet: 'arcane/rune-trap' },
  spirit_chain: { k: 'seal', cast: 'shadow/shadow-cast', body: 'shadow/spectral-chains' },
  nen_manip: { k: 'seal', cast: 'arcane/arcane-cast', body: 'shadow/hex-sigil' },
};
const cbTech = (id) => CB_TECH[id] || (TECHNIQUES[id] && TECHNIQUES[id].tags.includes('melee') ? { k: 'melee', cast: 'arcane/arcane-cast', hit: 'impacts/hit-spark' } : { k: 'proj', cast: 'arcane/arcane-cast', proj: 'orb', hit: 'projectiles/arcane-bolt-impact' });
let cbT = { id: null, t0: 0, i: 0, at: 0 };
// The cast at your feet, with the technique's glyph rising from it; the dock button fires.
function cbCastFx(T, id, delay) {
  const go = () => {
    const f = cbFloorEl();
    if (!f) return;
    const x = f.offsetWidth / 2, y = f.offsetHeight * 0.9;
    vfx(T.cast, f, x, y, { s: cbSc(), cls: 'near' });
    if (id) {
      const el = document.createElement('div');
      el.className = 'cbring you';
      el.style.cssText = `left:${Math.round(x)}px;top:${Math.round(y - 20)}px;--c:${T.col || '#ffd27a'}`;
      el.innerHTML = `<b>${ic('technique', id)}</b>`;
      f.appendChild(el);
      setTimeout(() => el.remove(), 1000);
      retrigger(document.querySelector(`[data-gstech="${id}"]`), 'fire');
    }
    if (T.you) vfx(T.you, f, x, f.offsetHeight * 0.98, { s: cbSc() + 1, dur: Math.max(900, Math.min(1600, cbLoopMs(T.you))), fade: 300, cls: 'near', delay: 120 });
  };
  if (delay > 0) setTimeout(go, delay); else go();
}
function cbDomain(col) {
  const f = cbFloorEl();
  if (!f) return;
  const el = document.createElement('div');
  el.className = 'cbdomain';
  el.style.setProperty('--c', col);
  f.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}
// The cast; returns when its first blow lands (ms).
function cbCast(id) {
  const T = cbTech(id), k = T.k;
  let at;
  if (k === 'melee') at = 180;
  else if (k === 'proj') at = 260;
  else if (k === 'blast') at = 300;
  else if (k === 'domain') { at = 460; cbDomain(T.col); }
  else if (k === 'seal') at = 270;
  else at = 120;
  cbCastFx(T, id, k === 'aura' ? 60 : 0);
  if (k === 'seal') { const v = { feet: T.feet, body: T.body, feetMs: 1100, bodyMs: 1100 }; setTimeout(() => { if (cbOk()) cbLand(Object.assign({ fx: 'magic' }, v), {}, 0, 0); }, at); }
  return at;
}
function cbTechHit(id, d) {
  const now = performance.now();
  if (cbT.id !== id || now - cbT.t0 > 40) cbT = { id, t0: now, i: 0, at: cbCast(id) };
  const i = cbT.i++, T = cbTech(id), k = T.k, at = cbT.at + i * (k === 'proj' ? 90 : 80);
  if (k === 'proj') cbProj(T.proj, 150, at - 150);
  const e = curEnemy(), share = e && d.dmg ? d.dmg / e.hp : 0, big = i === 0 && (d.label || share >= 0.15) ? (share >= 0.3 ? 2 : 1) : 0;
  const v = { fx: T.hit || 'magic' };
  if (i === 0) Object.assign(v, { feet: T.feet, body: T.body, feetMs: T.feetMs, bodyMs: T.bodyMs });
  cbLand(v, d, at, big);
  if (big === 2) setTimeout(cbImpactFrame, at);
  return { at, big, share, i };
}
on('tech', (d) => {
  if (!cbOk() || !TECHNIQUES[d.id]) return;
  const now = performance.now(), T = cbTech(d.id);
  if (cbT.id === d.id && now - cbT.t0 < 40) { if (T.k === 'domain') cbCastFx(T, d.id, 200); return; }   // its strike already cast it
  cbT = { id: d.id, t0: now, i: 0, at: cbCast(d.id) };
});

// ---- the blow itself
on('hit', (d) => {
  if (!cbOk()) return;
  if (d.dot) {
    // damage over time: a coloured flicker on the foe, its aura held a moment; a pulse of the dock for you
    if (d.target !== 'enemy') { retrigger(meDock(), 'dot'); return; }
    const el = cbArt(), col = { poison: '#8fe04a', burn: '#ff8a3a', bleed: '#ff4d5e' }[d.dot] || '#ff4d5e';
    if (el && el.animate && !calmMotion()) el.animate([{ filter: `drop-shadow(0 0 0 ${col})` }, { filter: `drop-shadow(0 0 10px ${col}) brightness(1.3)` }, { filter: `drop-shadow(0 0 0 ${col})` }], { duration: 360 });
    cbDot[d.dot] = performance.now() + 1600;
    return;
  }
  const now = performance.now();
  let r;
  if (d.target === 'enemy') {
    if (RT.casting) r = cbTechHit(RT.casting, d);
    // not a swing of your timer (Thorns, a lingering burn...): its impact only
    else if ((d.label && d.label !== 'Counter') || (!d.label && S.combat.pT > 0.001)) { r = { at: 0, big: 0, share: 0 }; cbLand((RT.fx.burn || 0) > 0 ? { fx: 'fire' } : { fx: 'magic' }, d, 0, 0); }
    else r = cbSwingP(d);
    cbLastHit = Math.max(cbLastHit, now + r.at);
    if (!d.dodge) cbFloat(r.at, cbWeight(r.share) + (r.big ? ' cb-heavy' : ''), r.i || 0);
  } else {
    r = cbSwingE(d);
    if (!d.dodge) cbFloat(r.at, cbWeight(r.share * 0.6) + (r.big ? ' cb-heavy' : ''));
  }
});

// ---- auras on the foe: its statuses, your marks on it, a damage over time still ticking; the wind-up "!"
// key → [sprite, where: feet | head | chest | body]
const CB_AURA = {
  'st:shield': ['holy/shield-bubble', 'feet'], 'st:harden': ['status/petrified', 'feet'], 'st:enrage': ['telegraphs/enrage-flare', 'feet'], 'st:haste': ['status/haste', 'feet'],
  'fx:mark': ['telegraphs/lock-on-reticle', 'chest'], 'fx:chain': ['status/slowed', 'feet'], 'fx:burn': ['status/burning-aura', 'feet'], 'fx:puppet': ['status/slowed', 'feet'],
  'dot:burn': ['status/burning-aura', 'feet'], 'dot:poison': ['status/poisoned', 'feet'], 'dot:bleed': ['status/bleeding', 'chest'],
  wind: ['telegraphs/danger-exclamation', 'head'],
};
const cbDot = {};
const cbAuras = {};
function cbAuraAt(where, b) {
  return where === 'head' ? [b.cx, b.y + b.h * 0.06] : where === 'chest' ? [b.cx, b.y + b.h * 0.45] : [b.cx, b.y + b.h * 0.97];
}
UPD.push(() => {
  const f = cbFloorEl(), ff = foeFighter();
  const want = {};
  if (f && ff && cbOk() && !ff.classList.contains('down')) {
    for (const id in RT.st.e) if (stOn('e', id)) want['st:' + id] = 1;
    for (const k of ['mark', 'chain', 'burn', 'puppet']) if ((RT.fx[k] || 0) > 0) want['fx:' + k] = 1;
    const now = performance.now();
    for (const k in cbDot) if (cbDot[k] > now) want['dot:' + k] = 1;
    if (want['fx:burn']) delete want['dot:burn'];
    if (ff.classList.contains('winding')) want.wind = 1;
  }
  for (const k in cbAuras) if (!want[k] || !cbAuras[k].el.isConnected) { cbAuras[k].stop(); delete cbAuras[k]; }
  if (!f || !ff) return;
  for (const k in want) {
    if (cbAuras[k] || !CB_AURA[k]) continue;
    const b = cbBox();
    if (!b) return;
    const [id, where] = CB_AURA[k], D = VFX_DATA[id];
    if (!D) continue;
    // the aura hugs the foe without hiding it: ~45% of its width, a little see-through
    const s = where === 'head' ? cbSc() : Math.max(2, Math.min(4, Math.round((b.w * 0.45) / D[0])));
    const [x, y] = cbAuraAt(where, b);
    const h = vfx(id, f, x, y, { s, loop: 1, alpha: where === 'head' ? 1 : 0.8, cls: where === 'head' ? 'near' : 'aura' });
    if (h) cbAuras[k] = h;
    if (k === 'wind') vfx('telegraphs/attack-glint', f, b.cx + b.w * 0.18, b.y + b.h * 0.3, { s: cbSc(), cls: 'near' });
  }
});

// The foe falls after the last blow lands: stagger, collapse, then it bursts into smoke.
// A boss: a big explosion and a dark one, a shake and an impact frame.
on('kill', (d) => {
  if (!cbOk()) return;
  const f = foeFighter(), boss = d.boss, delay = Math.max(0, cbLastHit - performance.now()) + 40;
  setTimeout(() => {
    if (!f || !f.isConnected) return;
    f.classList.add('down');
    const b = cbBox(), fl = cbFloorEl();
    if (b && fl) {
      const s = Math.max(3, Math.min(7, Math.round((b.w * 0.8) / 48)));
      vfx('impacts/death-poof', fl, b.cx, b.y + b.h * 0.62, { s, delay: 380, cls: 'near' });
      if (boss) {
        vfx('explosions/big-explosion', fl, b.cx, b.y + b.h * 0.98, { s: cbSc() + 1, delay: 200, cls: 'near' });
        vfx('explosions/shadow-explosion', fl, b.cx, b.y + b.h * 0.6, { s: cbSc() + 1, delay: 520, cls: 'near' });
      }
    }
    if (boss) { cbShake(8); cbImpactFrame(); }
  }, delay);
});
// You fall: the stage goes red and dark for a moment, darkness bursts at your feet.
on('death', (e) => {
  if (!cbOk()) return;
  const st = document.querySelector('#stage');
  if (st) { const v = document.createElement('div'); v.className = 'gs-down'; v.innerHTML = `<b>Defeated</b>${e && e.rank ? '<small>Back on your feet in a moment</small>' : ''}`; st.appendChild(v); setTimeout(() => v.remove(), 2400); }
  const f = cbFloorEl();
  if (f) vfx('explosions/shadow-explosion', f, f.offsetWidth / 2, f.offsetHeight * 0.95, { s: cbSc() + 1, cls: 'near' });
  cbShake(6);
});
// A foe arrives: dust at its feet; a boss roars.
on('spawn', () => {
  cbS.e.coil = 0;
  setTimeout(() => {
    if (!cbOk()) return;
    const b = cbBox(), f = cbFloorEl(), z = S.combat.zone != null && ZONES[S.combat.zone];
    if (!b || !f) return;
    vfx('smoke/landing-dust', f, b.cx, b.y + b.h * 0.97, { s: cbSc() + 1, cls: 'aura' });
    if (z && z.boss) vfx('telegraphs/boss-roar-wave', f, b.cx, b.y + b.h * 0.6, { s: cbSc() + 1, delay: 250, cls: 'near' });
  }, 40);
});
const cbOnFoe = (id, where, o) => { const b = cbBox(), f = cbFloorEl(); if (!b || !f || !cbOk()) return; const [x, y] = cbAuraAt(where, b); vfx(id, f, x, y, Object.assign({ s: cbSc() + 1, cls: 'near' }, o)); };
on('foemove', (d) => {
  if (!inBattleView()) return;
  floatAt($('[data-portrait="enemy"]'), `<small>${esc(d.m.name)}</small>`, 'move', 0, -50);
  retrigger(foeFighter(), 'special');
  cbOnFoe('impacts/shockwave-ring', 'feet', { cls: 'back' });
});
on('foeheal', (d) => {
  if (!inBattleView() || !(d.amt > 0)) return;
  floatAt($('[data-portrait="enemy"]'), `+${fmt(d.amt)}${ui('hp')}`, 'heal', 30, -10);
  cbOnFoe('holy/holy-heal', 'feet');
});
on('eat', () => { const f = cbFloorEl(); if (f && cbOk()) vfx('ui/heal-plus', f, f.offsetWidth / 2 + 60, f.offsetHeight * 0.85, { s: cbSc(), cls: 'near' }); });
on('status', (d) => {
  if (!inBattleView()) return;
  if (d.broke) { floatAt($('[data-portrait="enemy"]'), '<small>Shield broken</small>', 'move', 0, -20); cbOnFoe('arcane/shield-shatter', 'chest', { s: Math.max(3, cbSc() + 2) }); return; }
  if (d.side === 'p' && d.add) {
    floatAt($('[data-portrait="player"]'), `${gi(STATUS[d.id].icon)}<small>${esc(STATUS[d.id].name)}</small>`, 'st st-' + d.id, 0, -60);
    const f = cbFloorEl(), id = { stun: 'status/stun-stars', poison: 'status/poisoned', burn: 'status/burning-aura', bleed: 'status/bleeding' }[d.id];
    if (f && id && cbOk()) vfx(id, f, f.offsetWidth / 2, f.offsetHeight, { s: cbSc() + 1, dur: 1200, fade: 300, cls: 'near' });
  }
});
on('phase', (d) => {
  if (!inBattleView()) return;
  const st = $('#stage');
  if (!st) return;
  const b = document.createElement('div');
  b.className = 'phase-banner';
  b.innerHTML = `<small>Phase ${['', 'I', 'II', 'III'][d.n] || d.n}</small><b>${esc(d.name)}</b>`;
  st.appendChild(b);
  setTimeout(() => b.remove(), 2200);
  retrigger(foeFighter(), 'special');
  cbOnFoe('telegraphs/boss-roar-wave', 'chest');
});

// ---- the stage's ambient life: one loop per world, behind the foe
const CB_AMB_FX = {
  shinobi: ['tile', 'ambient/falling-leaves'], seas: ['spots', 'ambient/water-sparkle'], soul: ['spots', 'ambient/magic-motes:spirit'], ki: ['spots', 'ambient/dust-motes'],
  hex: ['tile', 'ambient/rain'], hunter: ['spots', 'ambient/fireflies'], echo: ['spots', 'ambient/magic-motes'],
};
UPD.push(() => {
  const amb = document.querySelector('.ar-floor .cb-amb');
  if (!amb || amb.dataset.on || !inBattleView() || document.hidden) return;
  amb.dataset.on = '1';
  const z = S.combat.zone != null ? ZONES[S.combat.zone] : null, A = CB_AMB_FX[z ? z.realm : WORLD_ORDER[0]];
  if (!A) return;
  if (A[0] === 'tile') { vfxTile(A[1], amb, { s: 3 }); return; }
  const W = amb.clientWidth, H = amb.clientHeight;
  [[0.14, 0.55], [0.84, 0.4], [0.3, 0.9], [0.7, 0.88]].forEach(([fx, fy], i) => vfx(A[1], amb, W * fx, H * fy, { s: 2, loop: 1, delay: i * 400 }));
});

/* ------------------------------------------------------------- bestiary page */
// What a move does, in a few words.
function moveText(m) {
  const p = [];
  if (m.m) p.push(m.n > 1 ? `${m.n} hits of ${m.m}×` : `${m.m}× hit`);
  if (m.tele) p.push('telegraphed');
  if (m.pierce) p.push(`ignores ${pct(m.pierce)} of your defense`);
  if (m.st) p.push(`${STATUS[m.st[0]].name} ${m.st[1]}s`);
  if (m.stun) p.push(`stuns ${m.stun}s`);
  if (m.drain) p.push(`heals from the damage`);
  if (m.self) p.push(`gains ${STATUS[m.self[0]].name}${m.self[0] === 'shield' ? ` (${pct(m.self[2])} HP)` : m.self[1] && m.self[1] < 99 ? ` ${m.self[1]}s` : ''}`);
  if (m.heal) p.push(`heals ${pct(m.heal)} of its HP`);
  return p.join(' · ');
}
function foeDetailHTML(name) {
  let e = null, z = null;
  for (const zz of ZONES) for (const x of zz.enemies) if (!e && x.name === name) { e = x; z = zz; }
  if (!e) return '';
  const K = kitOf(e), seen = (S.stats.foes || {})[name];
  const art = `<div class="bst-art ${seen ? '' : 'unknown'}" style="--rc:${rc(z.realm)}">${foeArtHTML(e, z.realm, { still: true })}</div>`;
  if (!seen) return `${art}<div class="bst-info"><small class="bst-sub">${esc(REALMS[z.realm].name)} · ${esc(z.name)}</small><h3>???</h3><p class="muted">Defeat it once to learn its moves.</p></div>`;
  const rows = [['atk', 'Max hit', fmt(e.atk)], ['def', 'Defense', fmt(e.def)], ['hp', 'HP', fmt(e.hp)], ['spd', 'Attacks every', e.spd + 's'], ['skull', 'Defeated', fmt(seen)]];
  let kitH = '';
  if (K) {
    const R = ROLES[K.role];
    const tags = [];
    if (K.weak) tags.push(chip(ELEM_ICON[K.weak], 'Weak: ' + ELEM_NAME[K.weak], `+${pct(WEAK_MULT - 1)} damage from it`, 'weak'));
    if (K.resist) tags.push(chip(ELEM_ICON[K.resist], 'Resists ' + ELEM_NAME[K.resist], `${pct(1 - RESIST_MULT)} less damage from it`, 'resist'));
    if (K.trait) tags.push(chip(TRAITS[K.trait[0]].icon, TRAITS[K.trait[0]].name, TRAITS[K.trait[0]].desc(K.trait[1]), 'trait'));
    const mvRow = (m, tag) => `<li><span>${tag ? `<em class="muted">${esc(tag)}</em>` : ''}<b>${esc(m.name)}</b><small>${esc(moveText(m))}</small></span></li>`;
    kitH = `<p class="lore">${esc(K.lore || '')}</p><div class="ftags">${chip(R.icon, R.name, 'Role', 'role')}${tags.join('')}</div>
      ${K.trait ? `<p class="muted small">${esc(TRAITS[K.trait[0]].desc(K.trait[1]))}</p>` : ''}
      ${hdr('Moves', 'its 2nd swing, then every 3rd')}<ul class="srcs bst-moves">${K.moves.map((m) => mvRow(m)).join('')}</ul>
      ${K.phases ? `${hdr('Phases', 'at 66% and 33% HP')}<ul class="srcs bst-moves">${K.phases.map((P, i) => `<li><span><em class="muted">${['II', 'III'][i]}</em><b>${esc(P.name)}</b><small>${esc(['Enraged', P.haste ? 'hasted' : '', P.shield ? `shield of ${pct(P.shield)} HP` : '', P.add ? `new move: ${P.add.name} (${moveText(P.add)})` : ''].filter(Boolean).join(' · '))}</small></span></li>`).join('')}</ul>` : ''}`;
  }
  return `${art}<div class="bst-info"><small class="bst-sub">${esc(REALMS[z.realm].name)} · ${esc(z.name)}${z.boss ? ' · Boss' : ''}</small><h3>${esc(name)}</h3>${kitH}</div>
    <div class="bst-stats">${attrList(rows)}</div>`;
}
