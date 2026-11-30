# Sprites des monstres v2 — un mangaka par monde, de face

Généré par `node tools/monster_prompts_v2.js`. Style validé le 2026-11-30 sur la planche test
(un ennemi par monde). **15 planches de 8** : pour chaque monde, une planche des monstres existants
(6 ennemis + boss de donjon + gardien) et une planche de **8 nouveaux monstres**. La dernière planche réunit
les 2 boss de la Faille et 6 nouveaux monstres fusionnés (moitié un monde, moitié un autre).

## Mode d'emploi

1. Une conversation ChatGPT. Au premier message, joins la **planche test validée** (celle des 8 boss),
   enregistrée sous `art-incoming/monsters/v2/_reference.png`. Elle sert de référence de style à toutes les planches.
2. Colle un bloc = une image. Dans la même conversation, les planches suivantes n'ont pas besoin de la référence à nouveau.
   Si le style dérive après plusieurs planches, rejoins-la.
3. Vérifie : 8 ennemis dans l'ordre, de face, en couleurs franches (pas de sépia), rien qui déborde, fond transparent ou uni.
4. Enregistre sous `art-incoming/monsters/v2/<nom de planche>.png` et dis-le-moi : je découpe et je branche.

**Danger croissant** : chaque monstre a une note de menace de 1 à 10 (ordre du monde + zone : 1re zone de Leaf = 1, gardien d'Echo = 10). Les premiers sont inoffensifs et un peu comiques, les derniers terrifiants et très stylés.

Ordre conseillé : les 3 mondes de la bêta d'abord (Leaf Village, Orange Town, Soul City).

---

## Planche 1 — Leaf Village (Naruto, Masashi Kishimoto) — monstres existants → `shinobi-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Leaf Village" (inspired by Naruto), drawn in the style of Masashi Kishimoto: sharp angular shapes built from triangles and spikes, hair and fur in a few big pointed clumps, narrow slanted eyes with heavy sharp lids, medium firm line, dynamic low stances, earthy muted colours (forest green, navy, rust red, grey).
Match the look of cell 1 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 1/10 = harmless and a bit comic: clumsy, soft round shapes, big curious eyes, cheap makeshift gear, plain dull colours, no effect at all.
- 2/10 = scrappy nuisance: still goofy but trying to look mean, a basic weapon, simple outfit, no effect.
- 3/10 = real fighter: confident stance, proper gear, a few sharp shapes.
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Bandit Thug (size M, threat 1/10). pudgy clumsy road bandit, patched brown vest, red bandana slipping over one eye, a rusty short sword held awkwardly, nervous grin.
2. TOP-2: Rogue Apprentice (size S, threat 1/10). small skinny kid ninja in an oversized navy hood, a cloth mask, one wobbly kunai held with both hands.
3. TOP-3: Mist Assassin (size M, threat 2/10). tall lean ninja in pale grey-blue robes and a long scarf, face masked, a big cleaver blade, solid white mist curls at the feet.
4. TOP-4: Puppet Drone (size M, threat 2/10). wooden war puppet with ball joints, three arms with blades, red-and-white theatre-mask face, snapped strings.
5. BOTTOM-1: Ninken Alpha (size M, threat 3/10). big lean ninja hound, slate-blue fur, red war-paint on the muzzle, metal plate tied round its neck, fangs.
6. BOTTOM-2: Stone Golem (size L, threat 3/10). massive sentinel of stacked blue-grey stone blocks, moss tufts, an amber seal on its chest, enormous fists.
7. BOTTOM-3: Archive Colossus (dungeon boss) (size BOSS, threat 4/10). giant guardian made of black lacquered bookshelves and stone, scrolls unrolling from its arms like whips, red seal tags, one pale-blue eye.
8. BOTTOM-4: Ashen Fox Beast (world guardian) (size BOSS, threat 4/10). big ash-grey fox demon, one thick tail ending in an orange flame, red eyes, a red seal tag on its forehead, spiky fur clumps.
```

---

## Planche 2 — Leaf Village (Naruto, Masashi Kishimoto) — nouveaux monstres → `shinobi-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Leaf Village" (inspired by Naruto), drawn in the style of Masashi Kishimoto: sharp angular shapes built from triangles and spikes, hair and fur in a few big pointed clumps, narrow slanted eyes with heavy sharp lids, medium firm line, dynamic low stances, earthy muted colours (forest green, navy, rust red, grey).
Match the look of cell 1 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 1/10 = harmless and a bit comic: clumsy, soft round shapes, big curious eyes, cheap makeshift gear, plain dull colours, no effect at all.
- 2/10 = scrappy nuisance: still goofy but trying to look mean, a basic weapon, simple outfit, no effect.
- 3/10 = real fighter: confident stance, proper gear, a few sharp shapes.
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Thorn Treant (size L, threat 1/10). walking tree with a grumpy face in the bark, branches spiked with kunai, roots for legs.
2. TOP-2: Chakra Moth (size M, threat 1/10). giant moth with blue eye patterns on its wings, fuzzy body, glowing blue antennae.
3. TOP-3: Paper Bomb Saboteur (size M, threat 2/10). wiry ninja whose vest is covered in paper tags, one lit fuse in his teeth, a crazy grin.
4. TOP-4: Iron Boar (size L, threat 2/10). huge armoured boar, iron plates bolted on its back, big curved tusks, a seal painted on its forehead.
5. BOTTOM-1: Twin-Blade Kunoichi (size M, threat 3/10). agile female ninja in dark green, a long ponytail, two short swords crossed, red scarf.
6. BOTTOM-2: Crow Caller (size M, threat 3/10). hooded ninja in a black feather cloak, three crows perched on his arms and shoulders, red eyes.
7. BOTTOM-3: Hound-Mask Hunter (size M, threat 4/10). elite ninja in grey armour and a white porcelain dog mask, a straight sword on the back.
8. BOTTOM-4: Viper Hermit (size M, threat 4/10). pale hooded hermit, a giant green viper coiled around his shoulders, yellow slit eyes.
```

---

## Planche 3 — Orange Town (One Piece, Eiichiro Oda) — monstres existants → `seas-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Orange Town" (inspired by One Piece), drawn in the style of Eiichiro Oda: extreme cartoon proportions (huge torsos, tiny legs, gigantic jaws), bouncy round bulging shapes, huge grins with big square teeth, very thick wobbly outline, loud saturated colours, cocky theatrical poses.
Match the look of cell 2 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 2/10 = scrappy nuisance: still goofy but trying to look mean, a basic weapon, simple outfit, no effect.
- 3/10 = real fighter: confident stance, proper gear, a few sharp shapes.
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Navy Recruit (size M, threat 2/10). young marine in a white sailor uniform with a blue collar, cap too big, musket with bayonet, nervous face.
2. TOP-2: Cannon Brute (size L, threat 2/10). huge pirate with a barrel chest, striped shirt, red bandana, a ship cannon on his shoulder.
3. TOP-3: Merfolk Brawler (size L, threat 3/10). muscular teal fish-man with a fin crest and forearm fins, sash belt, fists raised.
4. TOP-4: Reef Shark (size M, threat 3/10). big grinning shark bursting up from a crisp water swirl, scarred snout, rows of teeth.
5. BOTTOM-1: Sea Leviathan (size L, threat 4/10). sea serpent rising in S-coils from a water whirl, teal scales, gold belly, spiky fin crest, jaws open.
6. BOTTOM-2: Storm Corsair (size M, threat 4/10). lean pirate in a purple long coat, feathered tricorn, eye patch, cutlass crackling with yellow lightning.
7. BOTTOM-3: The Drowned Leviathan (dungeon boss) (size BOSS, threat 5/10). rotten ghost sea serpent wearing a sunken ship's hull as armour, barnacles, glowing green eyes, an anchor chain around its neck.
8. BOTTOM-4: Admiral of the Tide (world guardian) (size BOSS, threat 5/10). huge round-bellied navy admiral, white coat on the shoulders, bicorne hat, big grin, green seaweed beard, giant anchor.
```

---

## Planche 4 — Orange Town (One Piece, Eiichiro Oda) — nouveaux monstres → `seas-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Orange Town" (inspired by One Piece), drawn in the style of Eiichiro Oda: extreme cartoon proportions (huge torsos, tiny legs, gigantic jaws), bouncy round bulging shapes, huge grins with big square teeth, very thick wobbly outline, loud saturated colours, cocky theatrical poses.
Match the look of cell 2 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 2/10 = scrappy nuisance: still goofy but trying to look mean, a basic weapon, simple outfit, no effect.
- 3/10 = real fighter: confident stance, proper gear, a few sharp shapes.
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Bubble Jelly (size S, threat 2/10). pink jellyfish floating above the ground line, bubbles for eyes, long tentacles touching the ground.
2. TOP-2: Parrot Gunner (size M, threat 2/10). short pirate with two flintlock pistols, a giant red parrot standing on his head.
3. TOP-3: Cleaver Cook (size M, threat 3/10). pirate ship cook with a tall chef hat, a giant meat cleaver and a frying pan, huge moustache.
4. TOP-4: Treasure Crab (size M, threat 3/10). big orange crab whose shell is an open treasure chest full of gold coins.
5. BOTTOM-1: Walrus Bosun (size L, threat 4/10). walrus-man sailor with huge tusks, a striped shirt, a coiled rope and a boat hook.
6. BOTTOM-2: Drowned Deckhand (size M, threat 4/10). zombie sailor, pale green skin, seaweed in his hair, a rusty hook hand, a broken lantern.
7. BOTTOM-3: Barnacle Brute (size L, threat 5/10). hulking fish-man covered in barnacles and shells, one huge crab claw arm.
8. BOTTOM-4: Iron-Jaw Lieutenant (size L, threat 5/10). navy lieutenant with an enormous metal jaw, a white coat, a giant mace.
```

---

## Planche 5 — Soul City (Bleach, Tite Kubo) — monstres existants → `soul-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Soul City" (inspired by Bleach), drawn in the style of Tite Kubo: very tall thin figures with elongated limbs, thin crisp lines, big flat blocks of pure black and pure white with one red or cyan accent, bone-white masks, sharp-edged flowing cloth, cold still poses.
Match the look of cell 3 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 3/10 = real fighter: confident stance, proper gear, a few sharp shapes.
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Lesser Husk (size M, threat 3/10). hunched black beast-like lost soul, long clawed arms, hole through the chest, cracked white bone mask with teeth.
2. TOP-2: Lurking Husk (size M, threat 3/10). spider-like husk on six long black legs, small body, narrow white mask with two red stripes.
3. TOP-3: Towering Husk (size L, threat 4/10). giant black cloaked figure, very long white mask with a long pointed nose, a cyan spark at its mouth.
4. TOP-4: Sand Wraith (size M, threat 4/10). legless desert spirit made of crisp sand ribbons spiralling down to a point, dark core, cyan eyes.
5. BOTTOM-1: Masked Lancer (size L, threat 5/10). tall husk warrior in white bone armour over a black body, half a horned mask, long bone lance.
6. BOTTOM-2: Bone Priest (size M, threat 5/10). gaunt priest in a dark violet robe, horned bone mask, skull rosary, sickle staff, cyan spirit flame in one hand.
7. BOTTOM-3: Catacomb Behemoth (dungeon boss) (size BOSS, threat 6/10). colossal husk made of fused bone, many small white masks embedded in its black body, a huge hole in its chest, long arms dragging on the ground.
8. BOTTOM-4: Masked Sovereign (world guardian) (size BOSS, threat 6/10). very tall slender figure in a long black robe with a white sash, white horned skull mask with red stripes, hole in the chest, thin katana.
```

---

## Planche 6 — Soul City (Bleach, Tite Kubo) — nouveaux monstres → `soul-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Soul City" (inspired by Bleach), drawn in the style of Tite Kubo: very tall thin figures with elongated limbs, thin crisp lines, big flat blocks of pure black and pure white with one red or cyan accent, bone-white masks, sharp-edged flowing cloth, cold still poses.
Match the look of cell 3 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 3/10 = real fighter: confident stance, proper gear, a few sharp shapes.
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Bat Husk (size M, threat 3/10). husk with black bat wings folded like a cloak, a narrow mask with a long beak.
2. TOP-2: Lantern Husk (size S, threat 3/10). small floating husk holding a paper lantern with cyan flame, tiny mask, robe hem on the ground line.
3. TOP-3: Wolf Husk (size M, threat 4/10). lean black wolf husk, white skull mask with long fangs, hole in its side.
4. TOP-4: Moth Husk (size M, threat 4/10). husk with black-and-white moth wings, a smooth oval mask with two slits.
5. BOTTOM-1: Gate Warden (size L, threat 5/10). giant gatekeeper in a white hakama, huge axe, simple round face, a straw hat.
6. BOTTOM-2: Twin-Face Husk (size L, threat 5/10). husk with two masks fused side by side, one laughing one crying, four arms.
7. BOTTOM-3: Rogue Reaper (size M, threat 6/10). tall reaper in a torn black robe and white haori, long hair, a jagged sword, a cold sneer.
8. BOTTOM-4: Half-Masked Knight (size M, threat 6/10). slender pale warrior in a white uniform, a broken mask on half of the face, a sabre, a small hole in the throat.
```

---

## Planche 7 — Titan Planet (Dragon Ball, Akira Toriyama) — monstres existants → `ki-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Titan Planet" (inspired by Dragon Ball), drawn in the style of Akira Toriyama: compact rounded shapes, chunky blocky muscles, small heads, sharp eyes under thick angular brows, very clean minimal lines, smooth simple shading, bright clean colours, sleek retro sci-fi armour and cute round machines.
Match the look of cell 4 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Wasteland Brawler (size M, threat 4/10). muscular martial artist in a torn orange gi with a dark blue belt, bandaged fists, shaved head with a topknot.
2. TOP-2: Raging Ape (size L, threat 4/10). giant brown-furred ape, red eyes, fangs, long tail, a broken armour piece on one shoulder.
3. TOP-3: Sprout Fiend (size S, threat 5/10). small green plant creature with a bulbous head, a sprout on top, red eyes, crouched.
4. TOP-4: Elite Soldier (size M, threat 5/10). alien soldier in white chest armour with blue-grey shoulder pads, a green glass visor over one eye, yellow energy ball in one palm.
5. BOTTOM-1: Armored Commander (size L, threat 6/10). bulky commander in slate-blue plate armour, horned helmet with a T visor, short cape, huge warhammer.
6. BOTTOM-2: Horned Mutant (size L, threat 6/10). hulking maroon lab mutant, lumpy muscles, uneven bone horns, a torn bracelet, wild yellow eyes.
7. BOTTOM-3: Pit Overlord (dungeon boss) (size BOSS, threat 7/10). giant warlord in heavy black gravity armour with glowing orange vents, huge weighted gauntlets, a small grumpy head.
8. BOTTOM-4: Crimson Tyrant (world guardian) (size BOSS, threat 7/10). muscular red-skinned horned alien, white-and-gold armour with big round shoulder pads, a tail, a pink energy ball in one hand.
```

---

## Planche 8 — Titan Planet (Dragon Ball, Akira Toriyama) — nouveaux monstres → `ki-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Titan Planet" (inspired by Dragon Ball), drawn in the style of Akira Toriyama: compact rounded shapes, chunky blocky muscles, small heads, sharp eyes under thick angular brows, very clean minimal lines, smooth simple shading, bright clean colours, sleek retro sci-fi armour and cute round machines.
Match the look of cell 4 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 4/10 = dangerous: sharper silhouette, better armour or weapon, intense eyes, one strong accent colour.
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Patrol Robot (size M, threat 4/10). round red-and-white robot on short legs, one big eye lens, two pincer arms, a small antenna.
2. TOP-2: Desert Raider (size M, threat 4/10). cocky desert bandit with a scar, a short sword and a little cat sidekick on his shoulder.
3. TOP-3: T-Rex Brute (size L, threat 5/10). big green tyrannosaurus with tiny arms, big teeth and a goofy angry face.
4. TOP-4: Masked Wrestler (size L, threat 5/10). huge wrestler in a tiger mask and red trunks, flexing.
5. BOTTOM-1: Boar Warlord (size L, threat 6/10). pig-faced general in a red military uniform covered in medals, a curved sword.
6. BOTTOM-2: Lizard Trooper (size M, threat 6/10). lizard alien soldier in purple-and-white armour, long tail, a blaster.
7. BOTTOM-3: Chrome Cyborg (size M, threat 7/10). pale cyborg with a mohawk, silver jumpsuit, one arm a laser cannon.
8. BOTTOM-4: Space Mercenary (size M, threat 7/10). blue-skinned alien mercenary with long ears, a red scarf, a curved energy blade.
```

---

## Planche 9 — Shinjuku (Jujutsu Kaisen, Gege Akutami) — monstres existants → `hex-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Shinjuku" (inspired by Jujutsu Kaisen), drawn in the style of Gege Akutami: rough brush outline going thick and thin, asymmetric unsettling bodies, big black ink masses, wide mouths full of flat human teeth, grotesque but simple shapes, dark limited palette (purple, black, sickly pale, one red accent).
Match the look of cell 5 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
- 8/10 = nightmare: terrifying presence, striking unforgettable design, strong crisp effects.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Grudge Spirit (size M, threat 5/10). floating violet curse tapering to a point on the ground line, wailing oversized mouth, four mismatched eyes, long thin arms.
2. TOP-2: Hollow Sorcerer (size M, threat 5/10). pale curse user in a black high-collared school uniform, black face tattoo lines, a cursed sickle, cyan barrier hexagon.
3. TOP-3: Shrine Specter (size M, threat 6/10). ghostly shrine maiden in a torn white robe and red hakama, very long black hair, face hidden behind paper seals.
4. TOP-4: Bound Corpse (size L, threat 6/10). hulking grey-green stitched corpse wrapped in rope and paper seals, stitched-shut eyes, huge hands.
5. BOTTOM-1: Veil Walker (size M, threat 7/10). tall thin figure in a long dark navy coat, white hair, half its body sliced in cyan-edged offset slices, a broad cleaver.
6. BOTTOM-2: Elder Curse (size L, threat 7/10). huge lumpy dark violet blob-curse, fanged mouths along its body, one giant acid-yellow eye, stubby legs.
7. BOTTOM-3: Womb of Curses (dungeon boss) (size BOSS, threat 8/10). giant pulsing flesh cocoon on spider legs, a huge vertical mouth full of human teeth, talismans nailed into it, small arms reaching out.
8. BOTTOM-4: Cursed Matriarch (world guardian) (size BOSS, threat 8/10). towering cursed spirit in a purple kimono, black hair over the face, one huge eye, wide toothy mouth, overlong pale arms, one paper talisman.
```

---

## Planche 10 — Shinjuku (Jujutsu Kaisen, Gege Akutami) — nouveaux monstres → `hex-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Shinjuku" (inspired by Jujutsu Kaisen), drawn in the style of Gege Akutami: rough brush outline going thick and thin, asymmetric unsettling bodies, big black ink masses, wide mouths full of flat human teeth, grotesque but simple shapes, dark limited palette (purple, black, sickly pale, one red accent).
Match the look of cell 5 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 5/10 = veteran: imposing, scars or trophies, one small crisp effect.
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
- 8/10 = nightmare: terrifying presence, striking unforgettable design, strong crisp effects.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Umbrella Curse (size S, threat 5/10). old torn paper umbrella hopping on one leg, one huge eye and a long tongue.
2. TOP-2: Doll Curse (size S, threat 5/10). cracked porcelain doll with a split head, button eyes, too many teeth.
3. TOP-3: Hand Swarm Curse (size M, threat 6/10). a tangled ball of pale grabbing hands walking on its fingers, one mouth in the middle.
4. TOP-4: Smile Curse (size M, threat 6/10). enormous grinning face on thin long legs, no body, tiny eyes.
5. BOTTOM-1: Stitched Nurse (size M, threat 7/10). curse in a bloody nurse uniform, stitched mouth, a giant syringe.
6. BOTTOM-2: Bell Curse (size L, threat 7/10). huge temple bell with a face, legs coming out from under it, a rope tongue.
7. BOTTOM-3: Commuter Curse (size L, threat 8/10). tall curse shaped like a crowd of salarymen fused together, many briefcases, blank faces.
8. BOTTOM-4: Cursed Salaryman (size M, threat 8/10). tired human curse user in a black suit, loose tie, a cursed tool briefcase that opens into teeth.
```

---

## Planche 11 — Green Island (Hunter x Hunter, Yoshihiro Togashi) — monstres existants → `hunter-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Green Island" (inspired by Hunter x Hunter), drawn in the style of Yoshihiro Togashi: thin even lines, flat colours with almost no shading, calm uncanny faces with round empty eyes, precise insect and animal anatomy, eerie and quietly creepy, relaxed poses. Colours stay VIVID and varied (leaf green, teal, violet, orange, red): never sepia, beige, brown-washed or desaturated.
Match the look of cell 6 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
- 8/10 = nightmare: terrifying presence, striking unforgettable design, strong crisp effects.
- 9/10 = legendary: majestic and iconic, every shape screams power.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Rival Examinee (size M, threat 6/10). wiry cocky teenager with wild spiky hair, short green jacket, blank round badge, a steel yo-yo.
2. TOP-2: Swamp Mimic (size M, threat 6/10). mossy treasure chest monster, lid opening into a toothy mouth, long red tongue, stubby crab legs.
3. TOP-3: Cliff Wyvern (size L, threat 7/10). lean olive-green wyvern, cream belly, wings half spread, barbed tail dripping purple venom, yellow eyes.
4. TOP-4: Bandit Hunter (size M, threat 7/10). ragged hunter in a fur-trimmed brown hood, quiver on the back, bow drawn, scar under one eye.
5. BOTTOM-1: Ruin Guardian (size L, threat 8/10). ancient stone guardian machine with green-bronze plates, vines on its shoulders, one big cyan eye lens.
6. BOTTOM-2: Feral Chimera (size L, threat 8/10). hungry chimera, tawny lion body, dark mane, a goat head on its back, a green snake tail.
7. BOTTOM-3: Nest Royal Guard (dungeon boss) (size BOSS, threat 9/10). tall ant-knight in shiny dark green chitin armour, a calm humanoid face, four arms, two long blades.
8. BOTTOM-4: Chimera King (world guardian) (size BOSS, threat 9/10). slim insect-beast with a calm humanoid face and round empty eyes, segmented teal-and-violet armoured body, long tail with an orange stinger, small folded wings, golden crown spikes.
```

---

## Planche 12 — Green Island (Hunter x Hunter, Yoshihiro Togashi) — nouveaux monstres → `hunter-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Green Island" (inspired by Hunter x Hunter), drawn in the style of Yoshihiro Togashi: thin even lines, flat colours with almost no shading, calm uncanny faces with round empty eyes, precise insect and animal anatomy, eerie and quietly creepy, relaxed poses. Colours stay VIVID and varied (leaf green, teal, violet, orange, red): never sepia, beige, brown-washed or desaturated.
Match the look of cell 6 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 6/10 = elite: cool and stylish, a signature ornate costume, a crisp solid aura shape.
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
- 8/10 = nightmare: terrifying presence, striking unforgettable design, strong crisp effects.
- 9/10 = legendary: majestic and iconic, every shape screams power.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure magenta (#FF00FF) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Swamp Toad (size L, threat 6/10). enormous lime-green toad with a wide mouth and a long pink tongue, orange spots.
2. TOP-2: Fennec Trickster (size S, threat 6/10). small orange fox beast with enormous ears and a mischievous smile.
3. TOP-3: Hornet Sentinel (size M, threat 7/10). yellow-and-black hornet-man with a long stinger lance, big round eyes.
4. TOP-4: Skull Poacher (size M, threat 7/10). hunter wearing an animal skull helmet, a net and a spear, teal cloak.
5. BOTTOM-1: Mantis Soldier (size M, threat 8/10). humanoid green mantis with scythe arms, calm blank face.
6. BOTTOM-2: Stag Beetle Knight (size L, threat 8/10). blue-black stag beetle standing upright, huge mandibles like swords.
7. BOTTOM-3: Dice Gambler (size M, threat 9/10). smiling thin man in a red suit juggling giant dice, a sly calm face.
8. BOTTOM-4: Thread Puppeteer (size M, threat 9/10). pale woman in a violet dress, glowing threads from her fingers, eerie smile.
```

---

## Planche 13 — Echo Quarter (JoJo's Bizarre Adventure, Hirohiko Araki) — monstres existants → `echo-old.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Echo Quarter" (inspired by JoJo's Bizarre Adventure), drawn in the style of Hirohiko Araki: impossible twisted fashion-model poses, sharp angular faces with strong jaws, heavy-lidded eyes, dark lipstick, bold unexpected colours (pink, mint, violet, gold, pale green skin), bold graphic patterns (hearts, zigzags), a few strong hatching marks on muscles only.
Match the look of cell 7 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
- 8/10 = nightmare: terrifying presence, striking unforgettable design, strong crisp effects.
- 9/10 = legendary: majestic and iconic, every shape screams power.
- 10/10 = apocalyptic: overwhelming, the coolest and scariest design of the whole game.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Masked Vampire (size M, threat 7/10). elegant vampire in a crimson long coat, very pale skin, a stone mask pushed up on the forehead, claws, fangs, twisted pose.
2. TOP-2: Sunlight Monk (size M, threat 7/10). muscular monk in orange-gold robes with a violet sash, fists wrapped in solid golden ripple rings.
3. TOP-3: Living Statue (size L, threat 8/10). cracked marble guard statue with gold trim, violet eyes, spear and round shield, half its base still a pedestal.
4. TOP-4: Echo Thief (size M, threat 8/10). slim thief in a lavender coat with mint trim, gold laurel, marble half mask, crystal dagger, a pink afterimage behind.
5. BOTTOM-1: Pillar Warrior (size L, threat 9/10). giant bronze-skinned warrior, huge muscles, gold arm bands, ornate headpiece with a short horn, arrogant pose.
6. BOTTOM-2: Wind Pillar Guard (size L, threat 9/10). tall teal-skinned ancient warrior, gold laurel, bone-white lance, solid wind ribbons around arms and legs.
7. BOTTOM-3: Entombed Pillar Lord (dungeon boss) (size BOSS, threat 10/10). ancient warrior bursting out of a broken stone sarcophagus, bandages unwinding, violet skin, gold headpiece.
8. BOTTOM-4: Pillar Lord (world guardian) (size BOSS, threat 10/10). muscular marble-white warrior god in a dramatic pose, pink-and-mint cloth, gold sun crown, gold bracers.
```

---

## Planche 14 — Echo Quarter (JoJo's Bizarre Adventure, Hirohiko Araki) — nouveaux monstres → `echo-new.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "Echo Quarter" (inspired by JoJo's Bizarre Adventure), drawn in the style of Hirohiko Araki: impossible twisted fashion-model poses, sharp angular faces with strong jaws, heavy-lidded eyes, dark lipstick, bold unexpected colours (pink, mint, violet, gold, pale green skin), bold graphic patterns (hearts, zigzags), a few strong hatching marks on muscles only.
Match the look of cell 7 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 7/10 = deadly: sharp spiky silhouette, glowing eyes, menacing aura shape.
- 8/10 = nightmare: terrifying presence, striking unforgettable design, strong crisp effects.
- 9/10 = legendary: majestic and iconic, every shape screams power.
- 10/10 = apocalyptic: overwhelming, the coolest and scariest design of the whole game.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Clockwork Spirit (size M, threat 7/10). spirit made of gold gears and clock hands, a clock face for a head, posing.
2. TOP-2: Sun Hawk (size M, threat 7/10). golden hawk with outspread wings standing on the ground, sun-ray feathers.
3. TOP-3: Gilded Zombie (size M, threat 8/10). zombie in a gold-studded fashion jacket, twisted pose, a heart-shaped hole in the chest.
4. TOP-4: Painting Wraith (size M, threat 8/10). figure stepping out of an ornate gold picture frame, its body still painted brush strokes.
5. BOTTOM-1: Mirror Duelist (size M, threat 9/10). fencer in a mint suit with a rapier, a mirror-image twin fused to his back.
6. BOTTOM-2: Scarab Knight (size L, threat 9/10). knight in gold scarab armour, beetle-horn helmet, a curved khopesh sword.
7. BOTTOM-3: Mummy Pharaoh (size L, threat 10/10). tall mummy with a striped nemes headdress, bandages, a gold crook, violet eyes.
8. BOTTOM-4: Fashion Vampire (size M, threat 10/10). vampire with pink hair, zigzag-patterned suit, lipstick, a dramatic hand on the face.
```

---

## Planche 15 — The Rift (all the manga above, all seven mangaka above) — boss existants + 6 nouveaux → `rift-mix.png`

```
Generate ONE image directly. No text reply, no questions, no variations.

8 ORIGINAL enemy sprites for a 2D anime idle RPG, world "The Rift" (inspired by all the manga above), drawn in the style of all seven mangaka above: each monster is a fusion of TWO worlds: one half of its body drawn in the first world's mangaka style, the other half in the second's, the seam split by crisp magenta cracks (#FF2FB0) on a deep violet void (#2A1550).
Match the look of cell 8 of the attached reference sheet exactly (same simplicity, same line, same colouring). Only borrow the style: do not draw any existing character.

RULES:
- Clean game sprite, readable at 150 px tall: strong silhouette, big simple shapes, few details. No hair strands, fur texture, fabric folds, particles, smoke, blurry glow, gradients, texture or 3D.
- Full saturated colours, never sepia, beige-washed or desaturated.
- Each enemy faces the viewer (front view), full body, stable battle stance.
- Effects (fire, water, energy) are 1-2 crisp solid shapes stuck to the body.

THREAT LEVEL (very important): the further in the game, the more dangerous and stylish an enemy looks. Each enemy below has a threat from 1 to 10, draw it exactly at that level:
- 9/10 = legendary: majestic and iconic, every shape screams power.
- 10/10 = apocalyptic: overwhelming, the coolest and scariest design of the whole game.
The difference between threat levels must be obvious at a glance.

LAYOUT (the sheet is cut automatically):
- Landscape 1536x1024, invisible grid of 4 columns x 2 rows (cells 384x512). One enemy per cell, centred, never wider than 90% of the cell, nothing crossing into another cell.
- Every enemy's lowest point sits on the same invisible ground line at 94% of the cell height.
- Size per enemy (height above the ground line): S = about 45%, M = about 62%, L = about 78%, BOSS = about 90%.
- Background fully transparent, or one flat pure green (#00FF00) if transparency is impossible (never use that colour inside an enemy). No ground, shadow, scenery, text or frames.

ENEMIES, left to right, top row first:
1. TOP-1: Rift Emperor (existing) (size BOSS, threat 10/10). emperor in dark violet-black armour split by magenta cracks, a jagged crown, one huge magenta eye sigil on the chest, a heavy cape.
2. TOP-2: The Unbound (existing, final boss) (size BOSS, threat 10/10). hooded dark violet figure, magenta cracks across the body, two clawed arms, several pink eyes inside the hood.
3. TOP-3: Torn Fox Husk (Leaf x Soul) (size L, threat 9/10). half Kishimoto fox beast, half Kubo husk with a bone mask.
4. TOP-4: Torn Admiral Cyborg (Seas x Titan) (size L, threat 9/10). half Oda round admiral, half Toriyama sleek armour cyborg.
5. BOTTOM-1: Torn Curse Statue (Shinjuku x Echo) (size L, threat 9/10). half Akutami cursed flesh, half Araki marble statue.
6. BOTTOM-2: Torn Beast Pirate (Green Island x Seas) (size M, threat 9/10). half Togashi insect beast, half Oda pirate with a hat.
7. BOTTOM-3: Torn Masked Monk (Soul x Echo) (size M, threat 9/10). half Kubo masked reaper, half Araki sunlight monk.
8. BOTTOM-4: Torn Ninja Curse (Leaf x Shinjuku) (size M, threat 9/10). half Kishimoto ninja, half Akutami grotesque curse.
```

