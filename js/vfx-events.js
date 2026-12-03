'use strict';
/* ==========================================================================
   ANIME IDLE RPG — sprite effects outside battle (2026-12-03)
   Only two kinds of moment use the pack's sprites (2026-12-03 user call; battle, reveal and chest keep their
   own drawn effects): a level up (the banner's pillar of light, a star burst on the skill's XP ring), and the
   skills: each action result on the focus panel's item, and the skills' big moments (White Heat, Mother Lode,
   Prime Prey, a harvest...).
   Loaded last (after focus-ui.js and sfx.js).
   ========================================================================== */

// A level-up banner: the pack's pillar of light behind its icon.
{
  const base = bannerBurst;
  bannerBurst = function (title, sub, icon, color, kind) {
    const was = document.querySelector('body > .burst');
    base(title, sub, icon, color, kind);
    const b = document.querySelector('body > .burst');
    if (!b || b === was || kind !== 'lvup') return;
    const ic = b.querySelector('.burst-ic');
    setTimeout(() => {
      if (!b.isConnected) return;
      vfxAt('ui/level-up', ic, { s: 3, ay: 0.85 });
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
// farming: where the player clicked the plot
const atClick = (id, o) => vfxAt(id, vfxClickAt(), Object.assign({ s: 4 }, o));
on('harvest', () => atClick('crafting/crop-harvest-pop'));
on('giant', () => atClick('crafting/crop-harvest-pop', { s: 6 }));
// a skill's XP ring pops when it levels: a star burst on it
on('levelup', (d) => setTimeout(() => { const r = document.querySelector(`[data-xpring="${d.skill}"]`); if (r) vfxAt('ui/star-burst-pickup', r, { s: 3 }); }, 80));

// Warm the skill sheets once the page is idle, so the first result does not wait for its picture.
setTimeout(() => (window.requestIdleCallback || setTimeout)(() => vfxLoad(Object.keys(VFX_DATA))), 4000);
