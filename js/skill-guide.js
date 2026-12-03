'use strict';
/* ==========================================================================
   ANIME IDLE RPG — skill guides (2026-11-26, visual pass the same day)
   Every skill page (and the Battlefield, for Character) has a "?" beside its name. The guide is a
   picture first, words second:
   1. Hero: the skill's painted background, its icon, a one-line pitch and your level.
   2. The loop: what comes in (and from which skill) → this skill → what it makes → which skills use it.
   3. Three key terms of the skill and what they mean, wiki style (no walkthrough), each with a big icon.
   4. Your route: the next unlocks and perks on a level track, you-are-here marked.
   5. One tip worth knowing. Tools sit on the route's header.
   Words are hand-written per skill (GUIDE_SK); everything else comes from the game data.
   Only skills you have opened are named, so nothing is spoiled.
   A page's guide opens by itself, full screen, the first time you visit it (S.ui.guideSeen); this
   replaced the intro cards. Pages that are not a skill (Techniques, Dungeons, the Spice Rack) have a
   short guide of their own (GUIDE_PG).
   ========================================================================== */

// Icon specs: 'i:item', 'u:ui icon', 's:skill'.
// Each guide is a short wiki entry: a one-line summary (tag), three key terms of the skill with what they mean
// (facts), and one thing worth knowing (tip). Descriptive, not a walkthrough: no "do this first".
const GUIDE_SK = {
  woodcutting: { tag: 'Chop trees for logs, the wood most crafts are built on.',
    facts: [['u:time', 'Idle', 'Chopping repeats on its own and keeps going while you are offline.'],
            ['i:healing_leaf', 'Herbs', 'Chops also turn up herbs, which Crafting turns into pills.'],
            ['i:cedar_log', 'Trees', 'Levels open bigger trees. Better logs make better gear.']],
    tip: ['u:rare', 'Rare finds hide in the canopy: amber, nests, pouches. Amber Eye (Lv 70) makes them 50% more common.'] },
  arts: { tag: 'Turns wood and herbs into weapons, pills and tools.',
    facts: [['u:weapon', 'Weapons', 'Crafted weapons are equipped from the Character page.'],
            ['i:soldier_pill', 'Pills', 'Battle food. HP does not come back by itself in a fight.'],
            ['u:gadget', 'Tools', 'Tools for your other skills. Each tier gives its skill +15% speed, for good.']],
    tip: ['u:schematic', 'A greyed recipe with a scroll mark needs its schematic first. Hover it, press Shift, and the card shows where it drops.'] },
  mining: { tag: 'Dig spirit ore and gems from the veins under Soul City.',
    facts: [['u:time', 'Depth', 'Staying on one vein digs deeper: more ore and gems the longer it runs.'],
            ['u:gem', 'Mother Lode', 'Turns up now and then. The ores right after it come out tripled.'],
            ['i:reishi_ingot', 'Smelting', 'Smithing turns ore and a bit of wood into ingots.']],
    tip: ['u:gem', 'Depth builds on the vein you are on. Pick one and let it run.'] },
  smithing: { tag: 'Smelts ore and wood into ingots for weapons and refinement.',
    facts: [['u:forge', 'Heat', 'Smelting without a break heats the forge: faster smelts and more Pure ingots.'],
            ['u:star', 'White Heat', 'At full heat, every smelt comes out doubled.'],
            ['i:reishi_ingot', 'Pure ingots', 'Halve the cost of refining a weapon.']],
    tip: ['i:cedar_log', 'Each ore has its wood: spirit ore takes pine, silver takes cedar, frost takes bamboo.'] },
  fishing: { tag: 'Catch fish for the cook, with oil and seasonings on the side.',
    facts: [['i:minnow', 'Spots', 'Each spot has its own fish. Levels open new spots; the line goes out on its own.'],
            ['i:fish_oil', 'By-catch', 'Fish Oil and seasonings come up with the fish. Net Mender (Lv 35) brings 50% more.'],
            ['i:grilled_minnow', 'Raw fish', 'Heals nothing. Cooking turns it into battle food and ship provisions.']],
    tip: ['u:fruit', 'Abyss Fruit eaters fish 40% slower. Worth knowing before you eat one.'] },
  cooking: { tag: 'Turns fish and crops into battle food and ship provisions.',
    facts: [['u:food', 'Battle food', 'Dishes heal far more than pills. You eat your chosen food when HP gets low.'],
            ['u:cargo', 'Provisions', 'Ships take food too: provisions bring more back from Voyaging.'],
            ['u:spices', 'Spices', 'A spice gives a dish an extra effect. Hover one to see it.']],
    tip: null },
  voyaging: { tag: 'Ships sail timed trips and come back with gold, spices and relics.',
    facts: [['u:map', 'Routes', 'Each destination costs food and wood and takes a set time, from 10 minutes to 8 hours.'],
            ['u:time', 'Sailing', 'Ships sail while you do anything else, offline included.'],
            ['u:chest', 'Haul', 'Gold, spices, relics and treasure. Hover a route\'s rewards to see what it can bring.']],
    tip: ['u:food', 'Routes ask for specific dishes, so keep Cooking stocked before a ship leaves.'] },
  character: { tag: 'Fights play out on their own. Your part is preparation.',
    facts: [['u:map', 'Stages', 'Fights run on their own, offline too. Ten wins open the next stage.'],
            ['u:food', 'Food', 'HP never comes back by itself. You eat your chosen food when it runs low.'],
            ['u:technique', 'Scrolls', 'Foes drop their world\'s scrolls. Each one teaches or levels a technique.']],
    tip: ['u:skull', 'Every world ends with a guardian. It is a test of preparation: gear and a full food stock.'] },
  gravity: { tag: 'Training under heavy gravity, for strength that stays.',
    facts: [['i:ki_dust', 'Sessions', 'Each session repeats like any other skill.'],
            ['u:power', 'Breakthrough', 'Sessions strain your body. At 100% you break through for good: +0.3% damage and max HP.'],
            ['u:form', 'Levels', 'Faster disciplines, more stamina, transformations and a bigger Time Chamber.']],
    tip: ['u:hp', 'Breakthroughs never go away. Each one makes every fight a little easier.'] },
  farming: { tag: 'Crops grow in real time, for buff meals and Vital Beans.',
    facts: [['u:farm', 'Plots', 'Crops grow while you do something else and while you are offline.'],
            ['u:star', 'Giant', 'A harvest can come up Giant: three times the crop.'],
            ['u:meal', 'Crops', 'Go into buff meals and Vital Beans.']],
    tip: ['u:rare', 'A mutation leaves seeds of the next crop. That is how new plants open up.'] },
  exorcism: { tag: 'The study of curses, for ash, fragments and stronger pacts.',
    facts: [['u:skull', 'Grades', 'A curse shows its grade before you start, from Grade 4 up to Grade 1. Higher grades leave far more.'],
            ['u:star', 'Special Grade', 'Rare, and leaves the most of all.'],
            ['i:cursed_fragment', 'Cursed Fragments', 'Level up any technique you know.']],
    tip: ['u:pact', 'Your Cursed Research level makes your Cursed Pacts stronger.'] },
  tracking: { tag: 'Hunts beasts for materials, meat and companions.',
    facts: [['i:wild_fur', 'Hunts', 'Bring beast materials, wild seeds and game meat for Cooking.'],
            ['u:star', 'Scent', 'Every run strengthens the scent until you sight Prime Prey: ×3 and a Prime material.'],
            ['u:pet', 'Traps', 'A trapped beast becomes a companion. A Shiny one gives 50% more.']],
    tip: ['u:bait', 'Better traps hold bigger beasts. Check what a hunt asks for before you set out.'] },
  archaeology: { tag: 'Ancient sites, dug one square at a time.',
    facts: [['i:clay_fragment', 'Sites', 'One in every world: an 8×8 grid. Every dig opens a square.'],
            ['u:relic', 'Finds', 'A grid hides caches, relics, an Echo Arrow Shard and one Intact find.'],
            ['u:echo', 'Clearing', 'Opening every square gives Echo Dust and a fresh grid.']],
    tip: ['u:museum', 'Your fragments go to Restoration, where artifacts become permanent bonuses.'] },
  restoration: { tag: 'Rebuilds artifacts from dig fragments, for permanent bonuses.',
    facts: [['i:mermaid_compass', 'Artifacts', 'Fragments from your digs plus materials from the other worlds.'],
            ['u:museum', 'Museum', 'Every restored artifact gives a permanent bonus.'],
            ['u:reforge', 'Flawless', 'Counts ×1.5. A restore that is not flawless can be retried.']],
    tip: ['u:weapon', 'Restoration also rebuilds ancient versions of iconic gear.'] },
  bonding: { tag: 'A bond with your Echo, a second pair of hands.',
    facts: [['u:echo', 'Communing', 'Builds the bond with your Echo.'],
            ['u:play', 'Echo', 'Runs a second activity beside yours and grows as the bond deepens.'],
            ['u:star', 'Resonance', 'Communing builds it. At 100% your Echo works three times as fast for a minute.']],
    tip: ['i:awakening_shard', 'Awakening Shards come from Archaeology digs.'] },
};
// Painted backgrounds (assets/backgrounds): skills that have one, else their world's battle scene.
const GUIDE_BG = { woodcutting: 'woodcutting', arts: 'crafting', voyaging: 'voyaging', mining: 'mining', smithing: 'smithing', gravity: 'gravity',
  farming: 'farming', exorcism: 'exorcism', tracking: 'tracking', archaeology: 'archaeology', restoration: 'restoration', bonding: 'bonding' };
function sgBg(skill) {
  if (GUIDE_BG[skill]) return `assets/backgrounds/skills/${GUIDE_BG[skill]}.webp`;
  const r = SKILLS[skill].realm === 'combat' ? (S.combat.zone != null ? ZONES[S.combat.zone].realm : 'shinobi') : SKILLS[skill].realm;
  return `assets/backgrounds/combat/${r}.webp`;
}
const sgIc = (spec) => {
  const [k, id] = spec.split(':');
  if (k === 'i' && ITEMS[id]) return itemIc(id);
  if (k === 's' && SKILLS[id]) return ic('skill', id);
  return ui(k === 'u' ? id : 'star') || ui('star');
};

const guideName = (k) => (SKILLS[k] ? SKILLS[k].name : GUIDE_PG[k] ? GUIDE_PG[k].title : '');
const skGuideBtn = (k) => (guideName(k) ? `<button class="sk-help" data-skguide="${k}" title="Guide: how ${esc(guideName(k))} works">?</button>` : '');
const sgActs = (skill) => (typeof wsActs === 'function' ? wsActs(skill) : SKILLS[skill].actions);
const sgOuts = (a) => Object.keys(a.out || {}).concat((a.extra || []).map(([t]) => t)).filter((k) => ITEMS[k]);
const sgSkillOpen = (k) => SKILLS[k] && skillOpen(k) && (SKILLS[k].realm === 'combat' || realmOpen(SKILLS[k].realm));
const sgLink = (go, inner, cls, hint) => `<a class="sg-link ${cls || ''}" data-sgo="${go}" role="button" tabindex="0" ${hint ? `title="${esc(hint)}"` : ''}>${inner}</a>`;
const sgItem = (k) => (isFound(k) ? `<i class="sg-it" data-tip="${k}">${itemIc(k)}</i>` : `<i class="sg-it sil" title="Undiscovered">${silArt(itemIc(k))}</i>`);

/* ---- 2. the loop */
function sgLoop(skill) {
  const L = skillLv(skill), open = sgActs(skill).filter((a) => a.level <= L);
  if (!open.length) return '';
  const made = new Set(), ins = new Set();
  for (const a of open) { sgOuts(a).forEach((k) => made.add(k)); Object.keys(a.in || {}).forEach((k) => ins.add(k)); }
  const inList = [...ins].filter((k) => ITEMS[k] && !made.has(k));
  // who makes the inputs, who uses the products (open skills only)
  const from = new Set(), to = new Set();
  let hidden = false;
  for (const k in SKILLS) {
    if (k === skill) continue;
    for (const a of SKILLS[k].actions || []) {
      if (sgOuts(a).some((o) => ins.has(o)) && sgSkillOpen(k)) from.add(k);
      if (Object.keys(a.in || {}).some((m) => made.has(m))) { if (sgSkillOpen(k)) to.add(k); else hidden = true; }
    }
  }
  const outList = [...made].slice(-6);
  const skills = (set) => [...set].map((k) => sgLink('skill:' + k, `${ic('skill', k)}<b>${esc(SKILLS[k].name)}</b>`, 'sg-sk')).join('');
  return `<section class="sg-loop">
    <div class="sg-col"><small>${inList.length ? 'Takes' : 'Needs'}</small>
      ${inList.length ? `<div class="sg-its">${inList.slice(0, 6).map(sgItem).join('')}</div>${from.size ? `<div class="sg-sks">${skills(from)}</div>` : ''}`
      : `<div class="sg-free">${ui('time')}<b>Only time</b></div>`}</div>
    <span class="sg-arr"></span>
    <div class="sg-core" title="${esc(SKILLS[skill].name)}">${ic('skill', skill)}</div>
    <span class="sg-arr"></span>
    <div class="sg-col mk"><small>Makes</small><div class="sg-its">${outList.map(sgItem).join('')}</div></div>
    ${to.size || hidden ? `<span class="sg-arr"></span><div class="sg-col"><small>Feeds</small><div class="sg-sks">${skills(to)}${hidden ? `<span class="sg-sk mute">${ui('lock')}<b>More later</b></span>` : ''}</div></div>` : ''}
  </section>`;
}

/* ---- 4. your route: actions, perks and milestones on a level track */
function sgRoute(skill) {
  const L = xpInfo(skill).L, nodes = [];
  for (const a of sgActs(skill)) nodes.push({ lv: a.level, icon: actTile(skill, a, { cls: 'xs' }), name: actNm(skill, a), hint: `Lv ${a.level} · ${actNm(skill, a)}: a new ${SKILLS[skill].type === 'craft' ? 'recipe' : 'action'}`, go: a.level <= L ? `act:${skill}:${a.id}` : null });
  if (typeof skillPath === 'function') for (const m of skillPath(skill)) nodes.push({ lv: m.lv, perk: true, icon: `<span class="sg-perk">${ui(m.perk ? 'star' : 'milestone')}</span>`, name: m.name, hint: `Lv ${m.lv} · ${m.name}: ${m.desc}` });
  if (!nodes.length) return '';
  nodes.sort((a, b) => a.lv - b.lv || (a.perk ? 1 : -1));
  const nextI = nodes.findIndex((n) => n.lv > L), start = nextI < 0 ? Math.max(0, nodes.length - 7) : Math.max(0, nextI - 2);
  const win = nodes.slice(start, start + 7);
  const nx = nextI >= 0 ? nodes[nextI] : null;
  return `<section class="sg-sec"><h4><span>Route</span>${sgTools(skill)}</h4>
    <div class="sg-route">${win.map((n) => {
      const done = n.lv <= L, cls = `sg-node ${done ? 'done' : ''} ${n === nx ? 'next' : ''}`;
      const inner = `<span class="sg-dot">${n.icon}</span><em>Lv ${n.lv}</em><b>${esc(n.name)}</b>`;
      return n.go ? sgLink(n.go, inner, cls, n.hint) : `<div class="${cls}" title="${esc(n.hint)}">${inner}</div>`;
    }).join('')}</div></section>`;
}

/* ---- tools and bait for this skill, owned ones lit */
function sgTools(skill) {
  const tools = Object.values(ITEMS).filter((it) => it.type === 'tool' && it.toolFor === skill).sort((a, b) => a.tier - b.tier);
  const baits = Object.values(ITEMS).filter((it) => it.type === 'bait' && it.baitFor === skill);
  const have = typeof toolTier === 'function' ? toolTier(skill) : 0;
  const row = (label, hint, list, got) => `<span class="sg-tools" title="${hint}"><em>${label}</em>${list.map((it) => `<i class="${got(it) ? 'got' : ''}" data-tip="${it.id}">${itemIc(it.id)}</i>`).join('')}</span>`;
  return (tools.length ? row('Tools', 'Made in Crafting: each tier +15% speed', tools, (it) => have >= it.tier) : '')
    + (baits.length ? row('Bait', 'Carry some: +50% rare finds, +10% doubles', baits, () => true) : '');
}

const sgHero = (bg, kick, title, tag, lvl) => `<header class="sg-hero" style="background-image:url('${bg}')">
    <div class="sg-hero-t"><small>${esc(kick)}</small><h2>${esc(title)}</h2><p>${esc(tag)}</p></div>
    ${lvl ? `<div class="sg-lvl" style="--p:${lvl.p}" title="Level ${lvl.L}"><b>${lvl.L}</b><small>Lv</small></div>` : ''}
    <button class="sg-x" data-sgclose title="Close (Esc)" aria-label="Close"></button>
  </header>`;
const sgSteps = (steps) => (steps.length ? `<section class="sg-steps" style="--n:${steps.length}">${steps.map(([icn, t, d]) =>
  `<div class="sg-step"><span class="sg-big">${sgIc(icn)}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></div>`).join('')}</section>` : '');

function skillGuideHTML(skill) {
  const s = SKILLS[skill], G = GUIDE_SK[skill] || { tag: s.desc || '', facts: [], tip: null }, b = xpInfo(skill);
  const realmName = REALMS[s.realm] ? REALMS[s.realm].name : 'Combat', cb = s.realm === 'combat';
  return `<div class="sg" style="--rc:${rc(cb ? 'combat' : s.realm)}">
    ${sgHero(sgBg(skill), realmName, s.name, G.tag, b)}
    ${cb ? '' : sgLoop(skill)}
    ${sgSteps(G.facts)}
    ${cb ? '' : sgRoute(skill)}
    ${G.tip ? `<div class="sg-pro">${sgIc(G.tip[0])}<p>${esc(G.tip[1])}</p></div>` : ''}
  </div>`;
}

/* ---- pages that are not a skill: the same frame, shorter */
const GUIDE_PG = {
  techniques: { title: 'Techniques', icon: 'u:technique', bg: 'shinobi', unlock: 'feature:techniques', kick: 'Your build',
    tag: 'Foes drop scrolls. Each one teaches a technique.',
    facts: [['u:technique', 'Scrolls', 'A scroll teaches a technique, or levels up one you know. Rarer scroll, rarer technique.'],
            ['u:plus', 'Slots', 'More open as you level. Actives fire in order; passives are always on.']] },
  dungeons: { title: 'Dungeons', icon: 'u:map', bg: 'shinobi', unlock: 'feature:dungeons', kick: 'Battlefield',
    tag: 'Five rooms in a row, no rest. One key per run.',
    facts: [['u:food', 'Food', 'HP does not come back between rooms.'],
            ['u:gold', 'Sets', 'Each dungeon has its own set. Every clear gives one of its sigils.']] },
  spices: { title: 'The Spice Rack', icon: 'u:spices', bg: 'seas', unlock: 'feature:spices', kick: 'Cooking',
    tag: 'Plain fish fills you up. Seasoned fish wins fights.',
    facts: [['u:spices', 'Seasoning', 'Every dish uses one and comes out seasoned. With none left, dishes come out plain.'],
            ['u:hp', 'Buffs', 'Salt heals more, pepper hits harder, lemon guards, chili speeds you up.'],
            ['u:perfect', 'Perfect', 'Now and then a dish comes out Perfect: 50% stronger.']] },
};
function pageGuideHTML(k) {
  const G = GUIDE_PG[k];
  return `<div class="sg sg-pg" style="--rc:${rc(G.bg)}">
    ${sgHero(`assets/backgrounds/combat/${G.bg}.webp`, G.kick, G.title, G.tag)}
    ${sgSteps(G.facts)}
  </div>`;
}
const guideHTML = (k) => (SKILLS[k] ? skillGuideHTML(k) : pageGuideHTML(k));

/* ---- first visit: the page's guide opens by itself, once */
// Older saves: a page you already used (or whose intro card you closed) counts as seen, so nobody gets a pile of guides.
function guideSeen() {
  if (S.ui.guideSeen) return S.ui.guideSeen;
  const G = (S.ui.guideSeen = {}), was = S.ui.introSeen || {};
  for (const k in SKILLS) if ((S.skills[k] && S.skills[k].xp > 0) || was['skill:' + k]) G[k] = 1;
  if (S.stats.kills || was['feature:battle']) G.character = 1;
  if (Object.keys(S.tech.lv).length || was['feature:techniques']) G.techniques = 1;
  if (Object.values(S.dg || {}).some((d) => d && d.runs) || was['feature:dungeons']) G.dungeons = 1;
  if (S.stats.seasoned || was['feature:spices']) G.spices = 1;
  delete S.ui.introSeen;
  return G;
}
// The guides of the page on screen, in the order they open.
function viewGuides() {
  const v = S.ui.view || '';
  if (v.startsWith('realm:')) { const k = v.split(':')[2]; return [k, k === 'cooking' ? 'spices' : null]; }
  if (v === 'battle') return ['character', 'dungeons'];
  if (v === 'techniques') return ['techniques'];
  return [];
}
const guideReady = (k) => !!k && (SKILLS[k] ? !!GUIDE_SK[k] : !!GUIDE_PG[k] && isUnlocked(GUIDE_PG[k].unlock));
let guideT = 0;
UPD.push(() => {
  const now = performance.now();
  if (now - guideT < 400) return;
  guideT = now;
  // never over another window, the beta cover, a reveal, or a hidden tab
  if (document.hidden || $('#modal').classList.contains('show') || document.querySelector('#beta-cover.show, .rv-wrap, .cx-wrap')) return;
  const seen = guideSeen(), k = viewGuides().find((x) => guideReady(x) && !seen[x]);
  if (!k) return;
  seen[k] = 1;
  openModal(guideHTML(k), 'Got it');
});

document.addEventListener('click', (ev) => {
  const g = ev.target.closest('[data-skguide]');
  if (g) { openModal(guideHTML(g.dataset.skguide), 'Close', true); return; }
  if (ev.target.closest('[data-sgclose]')) { $('#modal').classList.remove('show', 'nofoot'); return; }
  const a = ev.target.closest('[data-sgo]');
  if (!a || ev.target.closest('.sg-it')) return;   // a loose item icon only shows its card
  if (tipGo(a.dataset.sgo)) $('#modal').classList.remove('show', 'nofoot');
});
