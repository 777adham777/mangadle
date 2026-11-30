'use strict';
/* ==========================================================================
   New foes (2026-11-30, docs/MONSTER-SPRITES-V2.md): more faces in every stage.
   Each new foe is a twin of one of its zone's foes: same stats, drops and combat kit, its own name, sprite
   and bestiary line. So a zone pays and fights exactly as before (the stage curve, the sim and the drop
   tables do not move), it only shows more foes. Loaded after economy.js: the drop tables are final here.
   Tier = the world's regular zones: 1 = first zone, 2 = second, 3 and 4 = third.
   The Rift's fused foes join a Rift Tear when it opens on their two worlds (systems.js updateTear).
   ========================================================================== */
const NEW_FOES = {
  shinobi: [
    ['Thorn Treant', 1, 'A grumpy old tree that collects lost kunai in its bark.'],
    ['Chakra Moth', 1, 'Drawn to chakra like a moth to a lamp. Mostly harmless.'],
    ['Paper Bomb Saboteur', 2, 'Lights his own vest when cornered. Keep your distance.'],
    ['Iron Boar', 2, 'A forest boar the village smiths armoured for war, then lost.'],
    ['Twin-Blade Kunoichi', 3, 'Two short swords, one rhythm. She never misses the second cut.'],
    ['Crow Caller', 3, 'His crows see what he cannot. They all report back.'],
    ['Hound-Mask Hunter', 4, 'An elite tracker under a porcelain mask. Nobody knows who sent him.'],
    ['Viper Hermit', 4, 'Shares his cave, his meals and his venom with a giant viper.'],
  ],
  seas: [
    ['Bubble Jelly', 1, 'Floats around the docks giggling. Stings a little.'],
    ['Parrot Gunner', 1, 'Two pistols, bad aim. The parrot gives the orders.'],
    ['Cleaver Cook', 2, 'Ship cooks fight with what they have. This one has a cleaver.'],
    ['Treasure Crab', 2, 'Grew its shell around a sunken chest and will not give it back.'],
    ['Walrus Bosun', 3, 'Ties knots, swings hooks and never leaves the deck.'],
    ['Drowned Deckhand', 3, 'Went overboard in a storm. Came back for his wages.'],
    ['Barnacle Brute', 4, 'Has not left the reef in years. Neither have the barnacles.'],
    ['Iron-Jaw Lieutenant', 4, 'Lost his jaw in a cannon duel and had a stronger one forged.'],
  ],
  soul: [
    ['Bat Husk', 1, 'Hangs under the bridges of the Outer Districts, waiting for stragglers.'],
    ['Lantern Husk', 1, 'Carries a cold lantern for souls who lost their way. It is not a guide.'],
    ['Wolf Husk', 2, 'Hunts the desert in silence. The hole in its side never closes.'],
    ['Moth Husk', 2, 'Its wings scatter a dust that makes spirits forget their names.'],
    ['Gate Warden', 3, 'Guarded a gate for a hundred years. The gate is gone, he stayed.'],
    ['Twin-Face Husk', 3, 'One mask laughs, the other weeps. Both bite.'],
    ['Rogue Reaper', 4, 'A reaper who walked away from his oath and kept the sword.'],
    ['Half-Masked Knight', 4, 'Half reaper, half husk, wholly certain he is the better one.'],
  ],
  ki: [
    ['Patrol Robot', 1, 'Old army surplus that still patrols the plains. It beeps a lot.'],
    ['Desert Raider', 1, 'Robs travellers with style. His cat does the actual stealing.'],
    ['T-Rex Brute', 2, 'Tiny arms, huge temper. Do not mention the arms.'],
    ['Masked Wrestler', 2, 'Never lost a match, never took off the mask.'],
    ['Boar Warlord', 3, 'Every medal on his chest is self-awarded.'],
    ['Lizard Trooper', 3, 'Frontline soldier of an empire that forgot it sent him.'],
    ['Chrome Cyborg', 4, 'Built to win one fight. Has been looking for it ever since.'],
    ['Space Mercenary', 4, 'Fights for whoever pays. Today, nobody did.'],
  ],
  hex: [
    ['Umbrella Curse', 1, 'An old paper umbrella left in the rain one night too many.'],
    ['Doll Curse', 1, 'A child\'s doll that kept every bad dream it heard.'],
    ['Hand Swarm Curse', 2, 'Born from every hand that grabbed a strap on the last train.'],
    ['Smile Curse', 2, 'The smile people wear at work, with nothing behind it.'],
    ['Stitched Nurse', 3, 'From the hospital that closed. She still makes her rounds.'],
    ['Bell Curse', 3, 'A shrine bell that rang for a death too many times.'],
    ['Commuter Curse', 4, 'The rush hour crowd, fused into one tired, furious body.'],
    ['Cursed Salaryman', 4, 'A sorcerer by night, still in his work suit. His briefcase bites.'],
  ],
  hunter: [
    ['Swamp Toad', 1, 'Swallows whatever falls in the swamp. Including examinees.'],
    ['Fennec Trickster', 1, 'Steals badges from sleeping examinees and buries them.'],
    ['Hornet Sentinel', 2, 'Guards the hive with a lance-long sting.'],
    ['Skull Poacher', 2, 'Hunts the island\'s rare beasts without a licence.'],
    ['Mantis Soldier', 3, 'A colony soldier. It does not hate you, it was told to.'],
    ['Stag Beetle Knight', 3, 'Duels anything with horns, and anything without.'],
    ['Dice Gambler', 4, 'Bets on every fight, and the dice always roll his way.'],
    ['Thread Puppeteer', 4, 'Her threads are invisible until they are around your wrists.'],
  ],
  echo: [
    ['Clockwork Spirit', 1, 'A museum clock that woke up and keeps striking poses.'],
    ['Sun Hawk', 1, 'Nests on the marble pillars and hates shadows.'],
    ['Gilded Zombie', 2, 'Died in his best jacket and refuses to change.'],
    ['Painting Wraith', 2, 'Stepped out of an old portrait and wants a new frame.'],
    ['Mirror Duelist', 3, 'Fights back to back with his own reflection.'],
    ['Scarab Knight', 3, 'Sworn guardian of a tomb nobody remembers.'],
    ['Mummy Pharaoh', 4, 'Woke after three thousand years, furious about the museum.'],
    ['Fashion Vampire', 4, 'Lives forever, changes outfit every night, poses every second.'],
  ],
};
// Fused Rift foes: [name, the two worlds of the Tear it joins, bestiary line]
var FUSED_FOES = [   // var: systems.js may call fusedTearFoe before this line runs (one bundle in the sim)
  ['Fox Husk', ['shinobi', 'soul'], 'A fox beast that died in the Rift and came back wearing a mask.'],
  ['Admiral Cyborg', ['seas', 'ki'], 'Half an admiral, half a war machine, all of it shouting orders.'],
  ['Curse Statue', ['hex', 'echo'], 'Marble on one side, cursed flesh on the other. Both sides pose.'],
  ['Beast Pirate', ['hunter', 'seas'], 'An island beast that found a pirate hat in the Rift and kept it.'],
  ['Masked Monk', ['soul', 'echo'], 'Breathes sunlight through a husk mask. It should not work.'],
  ['Ninja Curse', ['shinobi', 'hex'], 'A ninja swallowed by a curse, still throwing kunai from inside.'],
];

const twinFoe = (mate, name, lore) => {
  const K = typeof FOE_KITS !== 'undefined' && kitOf(mate);
  if (K) FOE_KITS[name] = Object.assign({}, K, { lore });
  const t = Object.assign({}, mate, { name, drops: mate.drops.map((d) => d.slice()), twinOf: mate.name });
  delete t.kitId; delete t.base;
  if (typeof ICONS !== 'undefined' && ICONS.enemy && !ICONS.enemy[name]) ICONS.enemy[name] = ICONS.enemy[mate.name];
  return t;
};
{
  for (const w in NEW_FOES) {
    const zones = ZONES.filter((z) => z.realm === w && !z.boss && !z.dungeon && !z.tear);
    if (zones.length < 3) continue;
    const used = new Map();
    for (const [name, tier, lore] of NEW_FOES[w]) {
      const z = zones[Math.min(tier, 3) - 1], base = z.enemies.filter((e) => !e.twinOf);
      const k = used.get(z) || 0; used.set(z, k + 1);
      // new foes go first: the zone's last foe stays its elite (game.js spawnEnemy) and its icon
      z.enemies.splice(k, 0, twinFoe(base[k % base.length], name, lore));
    }
  }
}
// A fused foe for a Tear on these two worlds, built from the Tear's two torn foes.
function fusedTearFoe(worlds, torn) {
  if (!FUSED_FOES) return null;
  const f = FUSED_FOES.find(([, p]) => p.includes(worlds[0]) && p.includes(worlds[1]));
  if (!f || torn.length < 2) return null;
  const e = twinFoe(torn[0], f[0], f[2]);
  e.drops = torn[0].drops.concat(torn[1].drops).map(([d, ch, q]) => [d, ch / 2, q]);
  return e;
}
// systems.js built the current Tear before this file loaded: build it again with its fused foe.
if (typeof updateTear === 'function') { TEAR_KEY = ''; updateTear(); }
