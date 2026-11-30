// Monster sprites v2 (each world drawn in the style of the mangaka of its inspiration manga, front view)
// -> docs/MONSTER-SPRITES-V2.md : one ChatGPT prompt per sheet of 8 (4x2), existing foes + new foes.
//   node tools/monster_prompts_v2.js
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..') + '/';

// Approved test sheet (2026-11-30): cell = the target look of that world.
const REF_CELL = { shinobi: 1, seas: 2, soul: 3, ki: 4, hex: 5, hunter: 6, echo: 7, rift: 8 };
const W = {
  shinobi: { name: 'Leaf Village', manga: 'Naruto', artist: 'Masashi Kishimoto', bg: '#FF00FF',
    style: 'sharp angular shapes built from triangles and spikes, hair and fur in a few big pointed clumps, narrow slanted eyes with heavy sharp lids, medium firm line, dynamic low stances, earthy muted colours (forest green, navy, rust red, grey)' },
  seas: { name: 'Orange Town', manga: 'One Piece', artist: 'Eiichiro Oda', bg: '#FF00FF',
    style: 'extreme cartoon proportions (huge torsos, tiny legs, gigantic jaws), bouncy round bulging shapes, huge grins with big square teeth, very thick wobbly outline, loud saturated colours, cocky theatrical poses' },
  soul: { name: 'Soul City', manga: 'Bleach', artist: 'Tite Kubo', bg: '#00FF00',
    style: 'very tall thin figures with elongated limbs, thin crisp lines, big flat blocks of pure black and pure white with one red or cyan accent, bone-white masks, sharp-edged flowing cloth, cold still poses' },
  ki: { name: 'Titan Planet', manga: 'Dragon Ball', artist: 'Akira Toriyama', bg: '#FF00FF',
    style: 'compact rounded shapes, chunky blocky muscles, small heads, sharp eyes under thick angular brows, very clean minimal lines, smooth simple shading, bright clean colours, sleek retro sci-fi armour and cute round machines' },
  hex: { name: 'Shinjuku', manga: 'Jujutsu Kaisen', artist: 'Gege Akutami', bg: '#00FF00',
    style: 'rough brush outline going thick and thin, asymmetric unsettling bodies, big black ink masses, wide mouths full of flat human teeth, grotesque but simple shapes, dark limited palette (purple, black, sickly pale, one red accent)' },
  hunter: { name: 'Green Island', manga: 'Hunter x Hunter', artist: 'Yoshihiro Togashi', bg: '#FF00FF',
    style: 'thin even lines, flat colours with almost no shading, calm uncanny faces with round empty eyes, precise insect and animal anatomy, eerie and quietly creepy, relaxed poses. Colours stay VIVID and varied (leaf green, teal, violet, orange, red): never sepia, beige, brown-washed or desaturated' },
  echo: { name: 'Echo Quarter', manga: "JoJo's Bizarre Adventure", artist: 'Hirohiko Araki', bg: '#00FF00',
    style: 'impossible twisted fashion-model poses, sharp angular faces with strong jaws, heavy-lidded eyes, dark lipstick, bold unexpected colours (pink, mint, violet, gold, pale green skin), bold graphic patterns (hearts, zigzags), a few strong hatching marks on muscles only' },
  rift: { name: 'The Rift', manga: 'all the manga above', artist: 'all seven mangaka above', bg: '#00FF00',
    style: 'each monster is a fusion of TWO worlds: one half of its body drawn in the first world\'s mangaka style, the other half in the second\'s, the seam split by crisp magenta cracks (#FF2FB0) on a deep violet void (#2A1550)' },
};
const SIZE = { S: 'S, small: top at about 45% of the cell height', M: 'M: top at about 62%', L: 'L, big: top at about 78%', B: 'BOSS: fills the cell, top at about 90%' };

// [name, size, design, status]  status: 'redo' = existing foe redrawn, 'new' = new foe to add to the game
const SHEETS = [
  ['shinobi', 'existing', [
    ['Bandit Thug', 'M', 'pudgy clumsy road bandit, patched brown vest, red bandana slipping over one eye, a rusty short sword held awkwardly, nervous grin'],
    ['Rogue Apprentice', 'S', 'small skinny kid ninja in an oversized navy hood, a cloth mask, one wobbly kunai held with both hands'],
    ['Mist Assassin', 'M', 'tall lean ninja in pale grey-blue robes and a long scarf, face masked, a big cleaver blade, solid white mist curls at the feet'],
    ['Puppet Drone', 'M', 'wooden war puppet with ball joints, three arms with blades, red-and-white theatre-mask face, snapped strings'],
    ['Ninken Alpha', 'M', 'big lean ninja hound, slate-blue fur, red war-paint on the muzzle, metal plate tied round its neck, fangs'],
    ['Stone Golem', 'L', 'massive sentinel of stacked blue-grey stone blocks, moss tufts, an amber seal on its chest, enormous fists'],
    ['Archive Colossus (dungeon boss)', 'B', 'giant guardian made of black lacquered bookshelves and stone, scrolls unrolling from its arms like whips, red seal tags, one pale-blue eye'],
    ['Ashen Fox Beast (world guardian)', 'B', 'big ash-grey fox demon, one thick tail ending in an orange flame, red eyes, a red seal tag on its forehead, spiky fur clumps'],
  ]],
  ['shinobi', 'new', [
    ['Paper Bomb Saboteur', 'M', 'wiry ninja whose vest is covered in paper tags, one lit fuse in his teeth, a crazy grin'],
    ['Twin-Blade Kunoichi', 'M', 'agile female ninja in dark green, a long ponytail, two short swords crossed, red scarf'],
    ['Iron Boar', 'L', 'huge armoured boar, iron plates bolted on its back, big curved tusks, a seal painted on its forehead'],
    ['Crow Caller', 'M', 'hooded ninja in a black feather cloak, three crows perched on his arms and shoulders, red eyes'],
    ['Thorn Treant', 'L', 'walking tree with a grumpy face in the bark, branches spiked with kunai, roots for legs'],
    ['Hound-Mask Hunter', 'M', 'elite ninja in grey armour and a white porcelain dog mask, a straight sword on the back'],
    ['Viper Hermit', 'M', 'pale hooded hermit, a giant green viper coiled around his shoulders, yellow slit eyes'],
    ['Chakra Moth', 'M', 'giant moth with blue eye patterns on its wings, fuzzy body, glowing blue antennae'],
  ]],
  ['seas', 'existing', [
    ['Navy Recruit', 'M', 'young marine in a white sailor uniform with a blue collar, cap too big, musket with bayonet, nervous face'],
    ['Cannon Brute', 'L', 'huge pirate with a barrel chest, striped shirt, red bandana, a ship cannon on his shoulder'],
    ['Merfolk Brawler', 'L', 'muscular teal fish-man with a fin crest and forearm fins, sash belt, fists raised'],
    ['Reef Shark', 'M', 'big grinning shark bursting up from a crisp water swirl, scarred snout, rows of teeth'],
    ['Sea Leviathan', 'L', 'sea serpent rising in S-coils from a water whirl, teal scales, gold belly, spiky fin crest, jaws open'],
    ['Storm Corsair', 'M', 'lean pirate in a purple long coat, feathered tricorn, eye patch, cutlass crackling with yellow lightning'],
    ['The Drowned Leviathan (dungeon boss)', 'B', 'rotten ghost sea serpent wearing a sunken ship\'s hull as armour, barnacles, glowing green eyes, an anchor chain around its neck'],
    ['Admiral of the Tide (world guardian)', 'B', 'huge round-bellied navy admiral, white coat on the shoulders, bicorne hat, big grin, green seaweed beard, giant anchor'],
  ]],
  ['seas', 'new', [
    ['Barnacle Brute', 'L', 'hulking fish-man covered in barnacles and shells, one huge crab claw arm'],
    ['Cleaver Cook', 'M', 'pirate ship cook with a tall chef hat, a giant meat cleaver and a frying pan, huge moustache'],
    ['Bubble Jelly', 'S', 'pink jellyfish floating above the ground line, bubbles for eyes, long tentacles touching the ground'],
    ['Parrot Gunner', 'M', 'short pirate with two flintlock pistols, a giant red parrot standing on his head'],
    ['Treasure Crab', 'M', 'big orange crab whose shell is an open treasure chest full of gold coins'],
    ['Iron-Jaw Lieutenant', 'L', 'navy lieutenant with an enormous metal jaw, a white coat, a giant mace'],
    ['Walrus Bosun', 'L', 'walrus-man sailor with huge tusks, a striped shirt, a coiled rope and a boat hook'],
    ['Drowned Deckhand', 'M', 'zombie sailor, pale green skin, seaweed in his hair, a rusty hook hand, a broken lantern'],
  ]],
  ['soul', 'existing', [
    ['Lesser Husk', 'M', 'hunched black beast-like lost soul, long clawed arms, hole through the chest, cracked white bone mask with teeth'],
    ['Lurking Husk', 'M', 'spider-like husk on six long black legs, small body, narrow white mask with two red stripes'],
    ['Towering Husk', 'L', 'giant black cloaked figure, very long white mask with a long pointed nose, a cyan spark at its mouth'],
    ['Sand Wraith', 'M', 'legless desert spirit made of crisp sand ribbons spiralling down to a point, dark core, cyan eyes'],
    ['Masked Lancer', 'L', 'tall husk warrior in white bone armour over a black body, half a horned mask, long bone lance'],
    ['Bone Priest', 'M', 'gaunt priest in a dark violet robe, horned bone mask, skull rosary, sickle staff, cyan spirit flame in one hand'],
    ['Catacomb Behemoth (dungeon boss)', 'B', 'colossal husk made of fused bone, many small white masks embedded in its black body, a huge hole in its chest, long arms dragging on the ground'],
    ['Masked Sovereign (world guardian)', 'B', 'very tall slender figure in a long black robe with a white sash, white horned skull mask with red stripes, hole in the chest, thin katana'],
  ]],
  ['soul', 'new', [
    ['Wolf Husk', 'M', 'lean black wolf husk, white skull mask with long fangs, hole in its side'],
    ['Moth Husk', 'M', 'husk with black-and-white moth wings, a smooth oval mask with two slits'],
    ['Gate Warden', 'L', 'giant gatekeeper in a white hakama, huge axe, simple round face, a straw hat'],
    ['Rogue Reaper', 'M', 'tall reaper in a torn black robe and white haori, long hair, a jagged sword, a cold sneer'],
    ['Half-Masked Knight', 'M', 'slender pale warrior in a white uniform, a broken mask on half of the face, a sabre, a small hole in the throat'],
    ['Twin-Face Husk', 'L', 'husk with two masks fused side by side, one laughing one crying, four arms'],
    ['Bat Husk', 'M', 'husk with black bat wings folded like a cloak, a narrow mask with a long beak'],
    ['Lantern Husk', 'S', 'small floating husk holding a paper lantern with cyan flame, tiny mask, robe hem on the ground line'],
  ]],
  ['ki', 'existing', [
    ['Wasteland Brawler', 'M', 'muscular martial artist in a torn orange gi with a dark blue belt, bandaged fists, shaved head with a topknot'],
    ['Raging Ape', 'L', 'giant brown-furred ape, red eyes, fangs, long tail, a broken armour piece on one shoulder'],
    ['Sprout Fiend', 'S', 'small green plant creature with a bulbous head, a sprout on top, red eyes, crouched'],
    ['Elite Soldier', 'M', 'alien soldier in white chest armour with blue-grey shoulder pads, a green glass visor over one eye, yellow energy ball in one palm'],
    ['Armored Commander', 'L', 'bulky commander in slate-blue plate armour, horned helmet with a T visor, short cape, huge warhammer'],
    ['Horned Mutant', 'L', 'hulking maroon lab mutant, lumpy muscles, uneven bone horns, a torn bracelet, wild yellow eyes'],
    ['Pit Overlord (dungeon boss)', 'B', 'giant warlord in heavy black gravity armour with glowing orange vents, huge weighted gauntlets, a small grumpy head'],
    ['Crimson Tyrant (world guardian)', 'B', 'muscular red-skinned horned alien, white-and-gold armour with big round shoulder pads, a tail, a pink energy ball in one hand'],
  ]],
  ['ki', 'new', [
    ['Patrol Robot', 'M', 'round red-and-white robot on short legs, one big eye lens, two pincer arms, a small antenna'],
    ['T-Rex Brute', 'L', 'big green tyrannosaurus with tiny arms, big teeth and a goofy angry face'],
    ['Desert Raider', 'M', 'cocky desert bandit with a scar, a short sword and a little cat sidekick on his shoulder'],
    ['Masked Wrestler', 'L', 'huge wrestler in a tiger mask and red trunks, flexing'],
    ['Boar Warlord', 'L', 'pig-faced general in a red military uniform covered in medals, a curved sword'],
    ['Chrome Cyborg', 'M', 'pale cyborg with a mohawk, silver jumpsuit, one arm a laser cannon'],
    ['Lizard Trooper', 'M', 'lizard alien soldier in purple-and-white armour, long tail, a blaster'],
    ['Space Mercenary', 'M', 'blue-skinned alien mercenary with long ears, a red scarf, a curved energy blade'],
  ]],
  ['hex', 'existing', [
    ['Grudge Spirit', 'M', 'floating violet curse tapering to a point on the ground line, wailing oversized mouth, four mismatched eyes, long thin arms'],
    ['Hollow Sorcerer', 'M', 'pale curse user in a black high-collared school uniform, black face tattoo lines, a cursed sickle, cyan barrier hexagon'],
    ['Shrine Specter', 'M', 'ghostly shrine maiden in a torn white robe and red hakama, very long black hair, face hidden behind paper seals'],
    ['Bound Corpse', 'L', 'hulking grey-green stitched corpse wrapped in rope and paper seals, stitched-shut eyes, huge hands'],
    ['Veil Walker', 'M', 'tall thin figure in a long dark navy coat, white hair, half its body sliced in cyan-edged offset slices, a broad cleaver'],
    ['Elder Curse', 'L', 'huge lumpy dark violet blob-curse, fanged mouths along its body, one giant acid-yellow eye, stubby legs'],
    ['Womb of Curses (dungeon boss)', 'B', 'giant pulsing flesh cocoon on spider legs, a huge vertical mouth full of human teeth, talismans nailed into it, small arms reaching out'],
    ['Cursed Matriarch (world guardian)', 'B', 'towering cursed spirit in a purple kimono, black hair over the face, one huge eye, wide toothy mouth, overlong pale arms, one paper talisman'],
  ]],
  ['hex', 'new', [
    ['Hand Swarm Curse', 'M', 'a tangled ball of pale grabbing hands walking on its fingers, one mouth in the middle'],
    ['Commuter Curse', 'L', 'tall curse shaped like a crowd of salarymen fused together, many briefcases, blank faces'],
    ['Umbrella Curse', 'S', 'old torn paper umbrella hopping on one leg, one huge eye and a long tongue'],
    ['Doll Curse', 'S', 'cracked porcelain doll with a split head, button eyes, too many teeth'],
    ['Stitched Nurse', 'M', 'curse in a bloody nurse uniform, stitched mouth, a giant syringe'],
    ['Cursed Salaryman', 'M', 'tired human curse user in a black suit, loose tie, a cursed tool briefcase that opens into teeth'],
    ['Bell Curse', 'L', 'huge temple bell with a face, legs coming out from under it, a rope tongue'],
    ['Smile Curse', 'M', 'enormous grinning face on thin long legs, no body, tiny eyes'],
  ]],
  ['hunter', 'existing', [
    ['Rival Examinee', 'M', 'wiry cocky teenager with wild spiky hair, short green jacket, blank round badge, a steel yo-yo'],
    ['Swamp Mimic', 'M', 'mossy treasure chest monster, lid opening into a toothy mouth, long red tongue, stubby crab legs'],
    ['Cliff Wyvern', 'L', 'lean olive-green wyvern, cream belly, wings half spread, barbed tail dripping purple venom, yellow eyes'],
    ['Bandit Hunter', 'M', 'ragged hunter in a fur-trimmed brown hood, quiver on the back, bow drawn, scar under one eye'],
    ['Ruin Guardian', 'L', 'ancient stone guardian machine with green-bronze plates, vines on its shoulders, one big cyan eye lens'],
    ['Feral Chimera', 'L', 'hungry chimera, tawny lion body, dark mane, a goat head on its back, a green snake tail'],
    ['Nest Royal Guard (dungeon boss)', 'B', 'tall ant-knight in shiny dark green chitin armour, a calm humanoid face, four arms, two long blades'],
    ['Chimera King (world guardian)', 'B', 'slim insect-beast with a calm humanoid face and round empty eyes, segmented teal-and-violet armoured body, long tail with an orange stinger, small folded wings, golden crown spikes'],
  ]],
  ['hunter', 'new', [
    ['Swamp Toad', 'L', 'enormous lime-green toad with a wide mouth and a long pink tongue, orange spots'],
    ['Mantis Soldier', 'M', 'humanoid green mantis with scythe arms, calm blank face'],
    ['Hornet Sentinel', 'M', 'yellow-and-black hornet-man with a long stinger lance, big round eyes'],
    ['Dice Gambler', 'M', 'smiling thin man in a red suit juggling giant dice, a sly calm face'],
    ['Stag Beetle Knight', 'L', 'blue-black stag beetle standing upright, huge mandibles like swords'],
    ['Thread Puppeteer', 'M', 'pale woman in a violet dress, glowing threads from her fingers, eerie smile'],
    ['Fennec Trickster', 'S', 'small orange fox beast with enormous ears and a mischievous smile'],
    ['Skull Poacher', 'M', 'hunter wearing an animal skull helmet, a net and a spear, teal cloak'],
  ]],
  ['echo', 'existing', [
    ['Masked Vampire', 'M', 'elegant vampire in a crimson long coat, very pale skin, a stone mask pushed up on the forehead, claws, fangs, twisted pose'],
    ['Sunlight Monk', 'M', 'muscular monk in orange-gold robes with a violet sash, fists wrapped in solid golden ripple rings'],
    ['Living Statue', 'L', 'cracked marble guard statue with gold trim, violet eyes, spear and round shield, half its base still a pedestal'],
    ['Echo Thief', 'M', 'slim thief in a lavender coat with mint trim, gold laurel, marble half mask, crystal dagger, a pink afterimage behind'],
    ['Pillar Warrior', 'L', 'giant bronze-skinned warrior, huge muscles, gold arm bands, ornate headpiece with a short horn, arrogant pose'],
    ['Wind Pillar Guard', 'L', 'tall teal-skinned ancient warrior, gold laurel, bone-white lance, solid wind ribbons around arms and legs'],
    ['Entombed Pillar Lord (dungeon boss)', 'B', 'ancient warrior bursting out of a broken stone sarcophagus, bandages unwinding, violet skin, gold headpiece'],
    ['Pillar Lord (world guardian)', 'B', 'muscular marble-white warrior god in a dramatic pose, pink-and-mint cloth, gold sun crown, gold bracers'],
  ]],
  ['echo', 'new', [
    ['Gilded Zombie', 'M', 'zombie in a gold-studded fashion jacket, twisted pose, a heart-shaped hole in the chest'],
    ['Painting Wraith', 'M', 'figure stepping out of an ornate gold picture frame, its body still painted brush strokes'],
    ['Mirror Duelist', 'M', 'fencer in a mint suit with a rapier, a mirror-image twin fused to his back'],
    ['Scarab Knight', 'L', 'knight in gold scarab armour, beetle-horn helmet, a curved khopesh sword'],
    ['Mummy Pharaoh', 'L', 'tall mummy with a striped nemes headdress, bandages, a gold crook, violet eyes'],
    ['Clockwork Spirit', 'M', 'spirit made of gold gears and clock hands, a clock face for a head, posing'],
    ['Fashion Vampire', 'M', 'vampire with pink hair, zigzag-patterned suit, lipstick, a dramatic hand on the face'],
    ['Sun Hawk', 'M', 'golden hawk with outspread wings standing on the ground, sun-ray feathers'],
  ]],
  ['rift', 'existing+new', [
    ['Rift Emperor (existing)', 'B', 'emperor in dark violet-black armour split by magenta cracks, a jagged crown, one huge magenta eye sigil on the chest, a heavy cape'],
    ['The Unbound (existing, final boss)', 'B', 'hooded dark violet figure, magenta cracks across the body, two clawed arms, several pink eyes inside the hood'],
    ['Torn Fox Husk (Leaf x Soul)', 'L', 'half Kishimoto fox beast, half Kubo husk with a bone mask'],
    ['Torn Admiral Cyborg (Seas x Titan)', 'L', 'half Oda round admiral, half Toriyama sleek armour cyborg'],
    ['Torn Curse Statue (Shinjuku x Echo)', 'L', 'half Akutami cursed flesh, half Araki marble statue'],
    ['Torn Beast Pirate (Green Island x Seas)', 'M', 'half Togashi insect beast, half Oda pirate with a hat'],
    ['Torn Masked Monk (Soul x Echo)', 'M', 'half Kubo masked reaper, half Araki sunlight monk'],
    ['Torn Ninja Curse (Leaf x Shinjuku)', 'M', 'half Kishimoto ninja, half Akutami grotesque curse'],
  ]],
];

/* ---------------------------------------------------------------- threat: the further in the game, the scarier and cooler
   Threat (1-10) = world order (Leaf 0 ... Echo 6) + tier inside the world (1 = first zone ... 4 = guardian / dungeon boss / elite).
   Existing sheets are already in zone order (2 foes per zone, then dungeon boss, then guardian). */
const WIDX = { shinobi: 0, seas: 1, soul: 2, ki: 3, hex: 4, hunter: 5, echo: 6 };
const NEW_TIER = {
  'Thorn Treant': 1, 'Chakra Moth': 1, 'Paper Bomb Saboteur': 2, 'Iron Boar': 2, 'Twin-Blade Kunoichi': 3, 'Crow Caller': 3, 'Hound-Mask Hunter': 4, 'Viper Hermit': 4,
  'Bubble Jelly': 1, 'Parrot Gunner': 1, 'Cleaver Cook': 2, 'Treasure Crab': 2, 'Walrus Bosun': 3, 'Drowned Deckhand': 3, 'Barnacle Brute': 4, 'Iron-Jaw Lieutenant': 4,
  'Lantern Husk': 1, 'Bat Husk': 1, 'Wolf Husk': 2, 'Moth Husk': 2, 'Gate Warden': 3, 'Twin-Face Husk': 3, 'Rogue Reaper': 4, 'Half-Masked Knight': 4,
  'Patrol Robot': 1, 'Desert Raider': 1, 'T-Rex Brute': 2, 'Masked Wrestler': 2, 'Lizard Trooper': 3, 'Boar Warlord': 3, 'Chrome Cyborg': 4, 'Space Mercenary': 4,
  'Umbrella Curse': 1, 'Doll Curse': 1, 'Hand Swarm Curse': 2, 'Smile Curse': 2, 'Stitched Nurse': 3, 'Bell Curse': 3, 'Commuter Curse': 4, 'Cursed Salaryman': 4,
  'Fennec Trickster': 1, 'Swamp Toad': 1, 'Hornet Sentinel': 2, 'Skull Poacher': 2, 'Mantis Soldier': 3, 'Stag Beetle Knight': 3, 'Dice Gambler': 4, 'Thread Puppeteer': 4,
  'Sun Hawk': 1, 'Clockwork Spirit': 1, 'Gilded Zombie': 2, 'Painting Wraith': 2, 'Mirror Duelist': 3, 'Scarab Knight': 3, 'Mummy Pharaoh': 4, 'Fashion Vampire': 4,
};
const THREAT_TXT = {
  1: 'harmless and a bit comic: clumsy, soft round shapes, big curious eyes, cheap makeshift gear, plain dull colours, no effect at all',
  2: 'scrappy nuisance: still goofy but trying to look mean, a basic weapon, simple outfit, no effect',
  3: 'real fighter: confident stance, proper gear, a few sharp shapes',
  4: 'dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour',
  5: 'veteran: imposing, scars or trophies, one small crisp effect',
  6: 'elite: cool and stylish, a signature ornate costume, a crisp solid aura shape',
  7: 'deadly: sharp spiky silhouette, glowing eyes, menacing aura shape',
  8: 'nightmare: terrifying presence, striking unforgettable design, strong crisp effects',
  9: 'legendary: majestic and iconic, every shape screams power',
  10: 'apocalyptic: overwhelming, the coolest and scariest design of the whole game',
};
const threatOf = (w, kind, i, n) => {
  if (w === 'rift') return /Rift Emperor|Unbound/.test(n) ? 10 : 9;
  const tier = kind === 'new' ? NEW_TIER[n] : [1, 1, 2, 2, 3, 3, 4, 4][i];
  if (!tier) throw new Error('no tier: ' + n);
  return Math.min(10, WIDX[w] + tier);
};
for (const s of SHEETS) {
  s[2] = s[2].map((e, i) => [...e, threatOf(s[0], s[1], i, e[0])]);
  if (s[1] === 'new') s[2].sort((a, b) => a[3] - b[3]);
}

const POS = ['TOP-1', 'TOP-2', 'TOP-3', 'TOP-4', 'BOTTOM-1', 'BOTTOM-2', 'BOTTOM-3', 'BOTTOM-4'];
const prompt = (w, list) => {
  const d = W[w];
  return `Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "${d.name}" (inspired by ${d.manga}), drawn in the style of ${d.artist}: ${d.style}.
Match the look of cell ${REF_CELL[w]} of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
${[...new Set(list.map((e) => e[3]))].sort((a, b) => a - b).map((t) => `- ${t}/10 = ${THREAT_TXT[t]}.`).join('\n')}
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure ${d.bg === '#00FF00' ? 'green (#00FF00)' : 'magenta (#FF00FF)'} if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
${list.map(([n, s, t, th], i) => `${i + 1}. ${POS[i]}: ${n} (size ${s === 'B' ? 'BOSS' : s}, threat ${th}/10). ${t}.`).join('\n')}
`;
};

let md = `# Sprites des monstres v2 — un mangaka par monde, de face

Généré par \`node tools/monster_prompts_v2.js\`. Style validé le 2026-11-30 sur la planche test
(un ennemi par monde). **15 planches de 8** : pour chaque monde, une planche des monstres existants
(6 ennemis + boss de donjon + gardien) et une planche de **8 nouveaux monstres**. La dernière planche réunit
les 2 boss de la Faille et 6 nouveaux monstres fusionnés (moitié un monde, moitié un autre).

## Mode d'emploi

1. Une conversation ChatGPT. Au premier message, joins la **planche test validée** (celle des 8 boss),
   enregistrée sous \`art-incoming/monsters/v2/_reference.png\`. Elle sert de référence de style à toutes les planches.
2. Colle un bloc = une image. Dans la même conversation, les planches suivantes n'ont pas besoin de la référence à nouveau.
   Si le style dérive après plusieurs planches, rejoins-la.
3. Vérifie : 8 ennemis dans l'ordre, de face, en couleurs franches (pas de sépia), rien qui déborde, fond transparent ou uni.
4. Enregistre sous \`art-incoming/monsters/v2/<nom de planche>.png\` et dis-le-moi : je découpe et je branche.

**Danger croissant** : chaque monstre a une note de menace de 1 à 10 (ordre du monde + zone : 1re zone de Leaf = 1, gardien d'Echo = 10). Les premiers sont inoffensifs et un peu comiques, les derniers terrifiants et très stylés.

Ordre conseillé : les 3 mondes de la bêta d'abord (Leaf Village, Orange Town, Soul City).

`;
SHEETS.forEach(([w, kind, list], i) => {
  const id = `${w}-${kind === 'new' ? 'new' : kind === 'existing' ? 'old' : 'mix'}`;
  const label = kind === 'new' ? 'nouveaux monstres' : kind === 'existing' ? 'monstres existants' : 'boss existants + 6 nouveaux';
  md += `---\n\n## Planche ${i + 1} — ${W[w].name} (${W[w].manga}, ${W[w].artist}) — ${label} → \`${id}.png\`\n\n\`\`\`\n${prompt(w, list)}\`\`\`\n\n`;
});
fs.writeFileSync(ROOT + 'docs/MONSTER-SPRITES-V2.md', md);
console.log(SHEETS.length, 'sheets', SHEETS.reduce((n, s) => n + s[2].filter((x) => !/existing|dungeon|guardian/.test(x[0]) && s[1] !== 'existing').length, 0), 'new foes');

/* ---------------------------------------------------------------- sheet order for the slicer (tools/slice_monster_sheet.py --v2) */
const FUSED = { 'Fox Husk': ['shinobi', 'soul'], 'Admiral Cyborg': ['seas', 'ki'], 'Curse Statue': ['hex', 'echo'],
  'Beast Pirate': ['hunter', 'seas'], 'Masked Monk': ['soul', 'echo'], 'Ninja Curse': ['shinobi', 'hex'] };
const clean = (n) => n.replace(/ \((dungeon boss|world guardian|existing|existing, final boss)\)$/, '').replace(/^Torn (.*) \(.*\)$/, '$1');
const json = SHEETS.map(([w, kind, list]) => ({
  file: `${w}-${kind === 'new' ? 'new' : kind === 'existing' ? 'old' : 'mix'}`, world: w,
  foes: list.map(([n, size, , threat]) => {
    const name = clean(n);
    const role = /world guardian|final boss/.test(n) || name === 'Rift Emperor' ? 'guardian' : /dungeon boss/.test(n) ? 'lord' : FUSED[name] ? 'fused' : kind === 'new' ? 'new' : 'old';
    return Object.assign({ name, size, threat, role }, FUSED[name] ? { pair: FUSED[name] } : {}, kind === 'new' ? { tier: NEW_TIER[name] } : {});
  }),
}));
fs.writeFileSync(path.join(__dirname, 'monster_v2.json'), JSON.stringify(json, null, 1) + '\n');
