# Embyss content schema

Every content file is a plain script that adds to one global registry. Start each file with:

```js
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];
  // ... push your content ...
})(typeof window !== 'undefined' ? window : globalThis);
```

Load order: `core.js`, `items-extra.js`, `scenarios.js`, `events-*.js`. Check your file with
`node game/tools/validate.js` from `d:\18PJ\embyss` (it loads every data file, prints every problem, exit 1 on any).

Text is always `{ vi, en }` (two fields, same meaning, natural in each language). Vietnamese uses "bạn".
Tone: plain, concrete, sober, second person, past-the-point survival drama. No jokes, no exclamation marks,
no gore, no metaphors piled on metaphors. 1 to 3 short sentences per event text. Never name real brands.

## Game model (what events can touch)

- Player stats `hp`, `en` (energy), `mo` (morale), 0 to 100. The player dies at hp 0.
- A crew of other survivors (0 to many). Each person drinks 1 water and eats 1 food a day (1.25 water in heat).
  Crew have a trait (see `D.traits`: forager, fisher, carrier, builder, medic, guard, scout, waterfinder).
- Items (id to count). Water and food are items; so is anything with `drink` or `eat` set.
- Camp structures: shelter, fire, catcher (rain), garden, trap, palisade, tower, workshop.
- A day has two 12-hour sessions (day 05-17, night 17-05). The player plans jobs for every person each session, then they play out; an event happens to the person doing the job, so use the tokens {who} {Who} {whose} (you or a name; English event text is past tense) and never assume the victim is the player. Optional `when.time: 'day' | 'night'` limits an event to a session.
- Modes: `classic` (rescue arrives when a hidden progress value is reached; signals, news, fire, tower and skills add to it; `fx.signal`/`fx.rescue` move it) and `endless` (build and grow until you die). Shelter room limits recruiting.

## Core item ids (always exist, see core.js)

water food wood fiber stone scrap rope cloth medicine bandage knife axe spear bow fishline flint torch bottle
flare radio battery map compass trinket seeds

## Extra item ids (items-extra.js defines exactly these; use them freely in events, scenarios and gather tables)

Food and drink: coconut(drink) fish(eat) meat(eat 2) berries fruit eggs cannedfood(eat 2) mre(eat 3) waterjug(drink 3)
Medicine: antibiotics(hp+40) herbs(hp+10) antidote firstaid(hp+45)
Weapons and tools: machete(weapon 2) pistol(weapon 3) crowbar(weapon 1) shovel net pickaxe lantern binoculars tent blanket(use mo+10)
Signal and tech: signalmirror satphone fuel engine solar wire tarp
Trade and misc: jewelry tobacco liquor(use mo+15) book(use mo+8) photo key lifejacket

## Items (items-extra.js)

```js
D.items.machete = { cat: 'weapon', icon: 'axe', vi: 'Dao rựa', en: 'Machete', weapon: 2, bonus: { mat: 1 } };
```
`cat`: water food material medicine tool weapon signal trade misc. Optional: `drink: n` / `eat: n` (units), `weapon: 1..3`,
`bonus: { food|water|mat|explore: 1..2 }`, `use: { stats: { hp, en, mo }, vi, en }` (consumed by the player).
`icon` is a Lucide icon name that really exists (examples that do: droplet utensils tree-pine wheat mountain wrench link shirt pill
bandage knife axe swords crosshair fish flame flashlight flask-conical siren radio battery map compass coins sprout shield hammer tent
heart-pulse backpack key-round book-open gem wine egg apple beef nut cherry banana package fuel cog zap binoculars lamp smartphone
cable plug shovel pickaxe anchor ship plane life-buoy bed bone leaf bug paw-print cross stethoscope syringe tablets thermometer wind
waves trees flag lock camera glasses).
Recipes: `D.recipes.push({ id, out: {item: n}, in: {item: n}, vi, en, need: null | { workshop: 1..3 } })`.

## Locations (scenarios.js)

```js
D.locations.island = {
  vi: 'Đảo hoang', en: 'Desert island', icon: 'waves',
  tags: ['island', 'coast', 'tropical'],
  weather: { clear: 4, rain: 3, storm: 1.5, heat: 2, cold: 0, fog: 0.5 },     // weights, missing = default
  gather: {                                    // what an action yields here: weighted rows
    food:    [{ item: 'fish', q: [1, 3], w: 5 }, { item: 'coconut', q: [1, 2], w: 3 }],
    water:   [{ item: 'water', q: [1, 3], w: 4 }, { item: 'coconut', q: [1, 2], w: 2 }],
    mat:     [{ item: 'wood', q: [1, 3], w: 5 }, { item: 'fiber', q: [1, 3], w: 4 }, { item: 'stone', q: [1, 2], w: 2 }],
    explore: [{ item: 'scrap', q: [1, 2], w: 3 }, { item: 'cloth', q: 1, w: 2 }, { item: 'cannedfood', q: 1, w: 1 }]
  }
};
```
Eight locations, exactly these ids: island, desert, jungle, snow, ruins, swamp, canyon, cave.
Every location needs food, water, mat and explore tables with at least 3 rows each, and its own character
(a desert has scarce water, ruins have lots of scrap and cans, snow has little food and wants fire).

## Scenarios (scenarios.js): the situation of one run

```js
D.scenarios.push({
  id: 'island_plane', loc: 'island',
  title: { vi: 'Rơi máy bay', en: 'Plane crash' },
  intro: { vi: '...3 to 4 sentences: who you are, what happened, what you see...', en: '...' },
  hint:  { vi: 'one vague sentence about rescue, never a number of days', en: '...' },
  sev: 1.0,                       // 0.8 to 1.3, how often and how hard things go wrong
  tags: ['crash'],                // optional extra tags events can match
  items: { water: 3, food: 2, cloth: [1, 3] },   // start items, numbers or [min, max]
  stats: { hp: -10, en: 0, mo: -5 },             // start modifiers
  crew: [{ trait: 'medic' }],     // optional starting companions (trait optional)
  flags: ['wreck_nearby'],        // optional flags events can require
  chain: [{ id: 'c_wreck_search', days: [1, 2] }]   // optional chain event to start with
});
```
Forty scenarios, five per location, each a clearly different origin story at the same place (plane crash, shipwreck,
castaway after a storm, abandoned expedition, escaped captive, survey team, and so on). Mix easy and hard starts and
solo and group starts. No mode field unless a scenario is only for one mode (`mode: 'classic'` or `'endless'`).

## Rescues (scenarios.js): the ending of a classic run

```js
D.rescues.push({
  when: { loc: ['island'], tag: ['coast'], signal: 2, maxSignal: 1, crewMin: 1, camp: { fire: 1 } },   // all optional
  w: 1,
  vi: 'Ngày {day}: ...what arrives, how, who finds you, what happens next, 2 to 3 sentences...',
  en: 'Day {day}: ...'
});
```
`signal` is how much signalling you did (a lit fire and flares raise it). Write 6 per location, some that need
signalling, some that do not (found by chance), and 6 generic ones with no `loc`. Always start with `Ngày {day}:` / `Day {day}:`.

## Names and backstories (scenarios.js)

`D.nameSets` is 13 regions (`{ id, vi, en, names }`), 80 first names each in Latin letters, 1040 in all. A run picks one
region (`st.nameSet`) and every newcomer takes a name from it, never repeating one in that run. `D.names.vi` and `D.names.en`
are the flat lists of all of them. `D.backstories.push({ vi, en })`: 24 one-sentence pasts that fit any trait ("Từng là thợ máy trên tàu hàng.").

## Events

```js
D.events.push({
  id: 'w_island_tidepool',          // unique, prefix by file: w_ world, p_ people, c_ chain, e_ endless
  w: 1,                             // weight, default 1
  repeat: false,                    // true only for generic filler that may come again
  chainOnly: false,                 // true: only appears when another event schedules it
  when: {                           // all optional
    mode: 'classic', loc: ['island'], scen: ['island_plane'], tag: ['coast'], minDay: 3, maxDay: 20,
    act: ['explore', 'food'],       // which actions can trigger it (they are boosted)
    weather: ['storm'], has: ['rope'], hasNot: ['pistol'], crewMin: 1, crewMax: 3, trait: 'medic',
    flag: ['met_trader'], noFlag: ['trader_gone'], camp: { shelter: 1 }, campMax: { palisade: 0 }, lowHp: 40
  },
  slots: { thing: [ { vi: 'một chiếc hộp', en: 'a crate' }, { vi: 'một chiếc vali', en: 'a suitcase' } ] },  // optional: {thing} in text
  title: { vi: 'Hồ nước triều', en: 'Tide pool' },        // optional
  vi: 'Bạn thấy {thing} mắc giữa các tảng đá.', en: 'You see {thing} wedged between the rocks.',
  // EITHER auto outcomes (resolved at once, no choice):
  outs: [ { p: 3, vi: '...', en: '...', fx: { items: { fish: [1, 2] } } }, { p: 1, vi: '...', en: '...', fx: { stats: { hp: -8 } } } ],
  // OR options the player chooses (2 to 4, short verb phrases):
  opts: [
    { vi: 'Lội ra lấy', en: 'Wade out for it', risk: true,
      need: { items: { rope: 1 }, anyOf: ['knife', 'machete'], weapon: 2, crewMin: 1, trait: 'guard', en: 20, flag: ['x'], camp: { shelter: 1 } },
      hint: { vi: 'có thể bị thương', en: 'you may get hurt' },
      outs: [ { p: 2, vi: '...', en: '...', fx: {} }, { p: 1, vi: '...', en: '...', fx: {}, cause: { vi: 'Bạn chết đuối.', en: 'You drown.' } } ] },
    { vi: 'Bỏ qua', en: 'Leave it', outs: [ { vi: 'Bạn đi tiếp.', en: 'You move on.', fx: {} } ] }
  ]
});
```
Rules: an event with `opts` always has at least one option with no `need`. Each option has 1 to 3 outs; `p` are weights.
Text tokens you may use anywhere in an event: `{crew}` (a random current crew member; only if the event needs `crewMin: 1`),
`{place}`, your own `{slots}`, and for recruit events `{newcomer}` `{trait}` `{story}` (only when an out has `crew: { add: 1 }`).
Result text (`outs[].vi/en`) is one sentence describing what happened.

### fx (all optional, inside outs[].fx)

```js
fx: {
  items: { water: 2, rope: -1, fish: [1, 3] },       // add or remove; arrays are random ranges
  stats: { hp: -15, en: -10, mo: 8 },                // hp, en, mo; hp may be [a, b]
  attack: true,                                      // with a negative hp: weapons, fighters and palisade reduce it
  crew: { add: 1 } | { lose: 1 } | { hurt: 20 } | { heal: 15 },
  camp: { shelter: -1 },                             // damage or grant a structure level
  flags: { set: ['met_trader'], clear: ['x'] },
  chain: [ { id: 'c_trader_return', days: [2, 5], p: 0.8 } ],   // schedule another event by id (it should be chainOnly)
  signal: 2,                                         // classic: raise signal (rescue comes sooner)
  rescue: -2,                                        // classic: rescue day shifts by this many days
  die: { vi: 'Bạn chết vì ...', en: 'You die ...' }  // instant death with a cause shown on the end screen
}
```
`outs[].cause` (text) is the death cause if that out leaves hp at 0.

## Balance guide

hp loss 5 to 15 is a bruise, 20 to 30 serious, over 35 near-deadly; death only with a clear warning (a `risk: true` option
with a hint) and at most about 1 event in 25. Items: 1 to 3 of a thing is a normal find, 4 or more is a windfall.
Roughly 40% of events help, 40% hurt, 20% are trade-offs. Good items unlock better options in later events
(rope, knife, torch, medicine, weapons), so many events should offer an option that needs something the player may carry.
Avoid repeating the same plot in different words: each event needs its own situation, stakes and outcome.

## Balance pass (zz-balance.js)

Loaded last. Rewrites the `mat` gather tables, adds the structures `well`, `smoker`, `beacon` (their nightly effects are in engine.js) and the items `hammer` (`buildDiscount: 1`, structures cost 1 less of each material), `mortar`, `waterfilter`, `trapcage`. New events for them are in events-balance.js (ids start with `b_`).

## The shelter as floor space (engine.js)

- The group is at most 4 people (`MAX_CREW`), however high the shelter goes. While it is full, events that add a newcomer are never picked, and chain follow-ups that bring one wait until someone leaves or dies.
- Each shelter level needs for a building (`SHELTER_REQ`): catcher and trap 1, garden and well 2, workshop, palisade and smoker 3, tower 4, beacon 5. Fire needs none.
- The store holds food and water together (10 + 6 per level) and raw materials (30 + 15 per level); gear is unlimited. A full store blocks gathering that kind of item, and anything gained from events past the cap is left behind. The starting kit is never trimmed.
- In Classic every place can raise the shelter to level 5.

## Workshop, campfire, tower and beacon (zz-balance.js, engine.js)

- Workshop recipes use `need: { workshop: n }` (level n or more): level 1 has 12, level 2 adds 7, level 3 adds 8. New items: `cookpot`, `storecrate`, `still`, `crossbow`, `signallamp`; the rest were existing items that had no recipe.
- Campfire: every night it spends food (1 per two people, if the fire still burns and the food is there) and gives each person 2 health, 3 energy and 2 morale per fire level (levels above 5 count as 5; a cooking pot counts as one more level). Energy from rest and sleep is 15% lower (`EN_REST`).
- Tower: each level makes events with `attack: true` 12% less likely (down to 40%) and takes 5% off attack damage; from level 2 exploring gets an extra find roll.
- Beacon: +1 morale a night per level (up to 3), people give up hope 25% less often per level, and events that bring a newcomer are 25% more likely per level (when there is room).
- `storecrate` in the bag (up to 3) adds 6 to the food store and 12 to the materials store.
