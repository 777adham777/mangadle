'use strict';
/* ==========================================================================
   ANIME IDLE RPG — sprite effects outside battle (2026-12-03)
   The battle's own effects live in arena.js; the drop reveal in reveal.js; the chest in chest-fx.js.
   Here: banners (level up, perks, milestones), each skill's action result on the focus panel's item,
   the skills' big moments (White Heat, Mother Lode, Prime Prey...), and the moments of a click
   (reforge, claim, harvest, a new card), played where the player clicked.
   Loaded last (after focus-ui.js and sfx.js).
   ========================================================================== */

// A banner: the pack's level-up pillar behind a level up, a star burst behind the rest.
{
  const base = bannerBurst;
  bannerBurst = function (title, sub, icon, color, kind) {
    const was = document.querySelector('body > .burst');
    base(title, sub, icon, color, kind);
    const b = document.querySelector('body > .burst');
    if (!b || b === was) return;
    const ic = b.querySelector('.burst-ic');
    setTimeout(() => {
      if (!b.isConnected) return;
      if (kind === 'lvup') vfxAt('ui/level-up', ic, { s: 3, ay: 0.85 });
      else vfxAt('ui/star-burst-pickup', ic, { s: 4 });
    }, 450);   // once the icon has popped in (it starts at scale 0)
  };
}

// Each action result on the focus panel's item; fast actions play one every 0.7 s at most.
const SKILL_VFX = {
  woodcutting: 'crafting/tree-chop-chips', mining: 'crafting/mining-chip', smithing: 'crafting/forge-sparks', fishing: 'crafting/fishing-bobber-splash',
  cooking: 'crafting/cooking-simmer', arts: 'crafting/craft-complete', archaeology: 'crafting/dig-dirt-clods', gravity: 'impacts/shockwave-ring:solar',
  exorcism: 'holy/purify', tracking: 'projectiles/arrow-impact', restoration: 'ui/treasure-glint', bonding: 'arcane/magic-circle:spirit',
};
const focusTile = (skill) => document.querySelector(`[data-focus="${skill}"] .fo-tile`);
const vfxLoopDur = (id) => { const D = VFX_DATA[id]; return D && D[6] ? Math.min(1200, D[4] * D[5]) : 0; };
function vfxOnTile(skill, id, o) {
  const t = focusTile(skill);
  if (t) vfxAt(id, t, Object.assign({ s: 3, dur: vfxLoopDur(id) || undefined, fade: 250 }, o));
}
const skillVfxAt = {};
on('action', (d) => {
  const id = SKILL_VFX[d.skill], now = performance.now();
  if (!id || now - (skillVfxAt[d.skill] || 0) < 700) return;
  skillVfxAt[d.skill] = now;
  vfxOnTile(d.skill, id, { ay: 0.7 });
  if (d.double) setTimeout(() => vfxOnTile(d.skill, 'ui/star-burst-pickup', { ax: 0.8, ay: 0.2 }), 150);
});
// the skills' big moments
on('whiteheat', () => vfxOnTile('smithing', 'fire/fire-pillar', { s: 4, ay: 0.95 }));
on('lode', () => vfxOnTile('mining', 'ui/treasure-glint', { s: 5, dur: 1600 }));
on('prime', () => vfxOnTile('tracking', 'telegraphs/lock-on-reticle', { s: 4 }));
on('shinybeast', () => vfxOnTile('tracking', 'ui/star-burst-pickup', { s: 5 }));
on('resonance', () => vfxOnTile('bonding', 'arcane/magic-circle:spirit', { s: 5, ay: 0.9, dur: 1600 }));
on('specialgrade', () => vfxOnTile('exorcism', 'shadow/hex-sigil', { s: 4 }));
on('breakthrough', () => vfxOnTile('gravity', 'impacts/shockwave-ring:ember', { s: 5, ay: 0.9 }));
on('flawless', () => vfxOnTile('archaeology', 'ui/star-burst-pickup', { s: 5 }));
on('catch', (d) => { if (d.shiny || d.record || d.trophy) vfxOnTile('fishing', 'ui/star-burst-pickup', { s: 5 }); });
on('tamed', () => vfxOnTile('tracking', 'emotes/heart-pop', { s: 4, ay: 0.1 }));
on('pet', () => vfxAt('emotes/heart-pop', vfxClickAt(), { s: 4 }));
// the moments of a click: where the player pressed
const atClick = (id, o) => vfxAt(id, vfxClickAt(), Object.assign({ s: 4 }, o));
on('harvest', () => atClick('crafting/crop-harvest-pop'));
on('giant', () => atClick('crafting/crop-harvest-pop', { s: 6 }));
on('reforge', () => { atClick('crafting/forge-sparks'); setTimeout(() => atClick('ui/star-burst-pickup'), 200); });
on('refine', () => atClick('crafting/forge-sparks'));
on('awakenarm', () => { atClick('ui/card-reveal-flash'); setTimeout(() => atClick('ui/star-burst-pickup', { s: 5 }), 250); });
on('famlevel', () => atClick('ui/level-up', { s: 3 }));
on('quality', (d) => { if (d.first) atClick('ui/card-reveal-flash:rare', { s: 3 }); });
on('qclaim', () => atClick('ui/quest-complete'));
on('card', () => atClick('ui/card-reveal-flash:epic', { s: 3 }));
on('trial', () => atClick('ui/quest-complete'));
on('seal', () => atClick('ui/quest-complete', { s: 6 }));
on('goal', () => atClick('ui/quest-complete'));
on('chapter', () => atClick('ui/quest-complete', { s: 5 }));
on('dgclear', () => { const st = document.querySelector('#stage'); if (st) vfxAt('ui/chest-open', st, { s: 5, ay: 0.7 }); });
// a brand-new item in the feed: a glint on its icon
on('newitem', () => setTimeout(() => {
  const rows = document.querySelectorAll('.ob-row.fresh .ob-ic');
  if (rows.length) vfxAt('ui/treasure-glint', rows[rows.length - 1], { s: 2, dur: 1200 });
}, 40));
// a skill's XP ring pops when it levels: a star burst on it
on('levelup', (d) => setTimeout(() => { const r = document.querySelector(`[data-xpring="${d.skill}"]`); if (r) vfxAt('ui/star-burst-pickup', r, { s: 3 }); }, 80));

// Warm the battle's sheets once the page is idle, so the first blows do not wait for their picture.
setTimeout(() => {
  const ids = Object.keys(VFX_DATA).filter((k) => /^(melee|impacts|projectiles|movement|telegraphs|status|smoke)\//.test(k));
  (window.requestIdleCallback || setTimeout)(() => vfxLoad(ids));
}, 4000);
