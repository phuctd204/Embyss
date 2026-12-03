/* Embyss balance pass v5, loaded last. Stone and scrap were far too plentiful for how little they were used, while wood, plant
   fibre and rope (needed by almost every structure, recipe and event) were scarce. This file
   1. rewrites the 'mat' gather tables of the eight places (stone and scrap down, wood, fibre and rope up),
   2. makes rope cheaper to braid,
   3. adds three stone-and-scrap structures (well, smokehouse, stone beacon) and four items with recipes, sources and uses.
   New events that use these live in events-balance.js. */
(function (root) {
  'use strict';
  var D = root.EmbyssData;
  function tx(vi, en) { return { vi: vi, en: en }; }
  function row(item, w, q) { return { item: item, q: q || 1, w: w }; }

  /* 1. gather tables: item, weight, quantity */
  var MAT = {
    island: [row('wood', 7, [1, 3]), row('fiber', 5, [1, 3]), row('stone', 1, [1, 2]), row('rope', 2.5), row('seeds', 0.3)],
    desert: [row('stone', 2, [1, 2]), row('scrap', 2.4, [1, 2]), row('fiber', 3, [1, 2]), row('wood', 4, [1, 2]), row('cloth', 1), row('rope', 1)],
    jungle: [row('wood', 6, [1, 3]), row('fiber', 6, [1, 3]), row('stone', 1, [1, 2]), row('herbs', 1.5, [1, 2]), row('rope', 2.5), row('seeds', 0.3)],
    snow: [row('stone', 2, [1, 2]), row('wood', 4, [1, 3]), row('fiber', 3, [1, 2]), row('scrap', 0.8), row('rope', 1)],
    ruins: [row('scrap', 4, [1, 3]), row('cloth', 3, [1, 2]), row('wood', 4, [1, 3]), row('wire', 2), row('rope', 3), row('stone', 1, [1, 2]), row('fiber', 1.5, [1, 2])],
    swamp: [row('fiber', 6, [1, 4]), row('wood', 5, [1, 3]), row('stone', 0.6), row('cloth', 0.6), row('rope', 2.5), row('seeds', 0.3), row('herbs', 0.8)],
    canyon: [row('stone', 3, [1, 3]), row('wood', 4, [1, 2]), row('scrap', 1.6), row('fiber', 2.5, [1, 2]), row('rope', 1.6), row('herbs', 0.4)],
    cave: [row('stone', 3, [1, 3]), row('scrap', 1.6), row('wood', 3.5, [1, 2]), row('fiber', 2, [1, 2]), row('rope', 2)]
  };
  Object.keys(MAT).forEach(function (l) { if (D.locations[l]) D.locations[l].gather.mat = MAT[l]; });

  /* scrap also turns up when exploring: fewer of it there too */
  Object.keys(D.locations).forEach(function (l) { D.locations[l].gather.explore.forEach(function (r) { if (r.item === 'scrap') r.w = Math.round(r.w * 0.65 * 100) / 100; }); });

  /* 2. rope: 4 fibre braid into 2 ropes (was 3 into 1) */
  D.recipes.forEach(function (r) { if (r.id === 'rope') { r.in = { fiber: 4 }; r.out = { rope: 2 }; r.vi = 'Bện hai sợi dây thừng'; r.en = 'Braid two ropes'; } });

  /* 3a. new items. Each has a way to get it (a recipe, and finds or event rewards) and a use. */
  D.items.hammer = { cat: 'tool', icon: 'hammer', vi: 'Búa xây dựng', en: "Builder's hammer", buildDiscount: 1, role: tx('Giữ trong túi: mọi công trình bớt 1 vật liệu mỗi loại', 'Keep it in the bag: every structure costs 1 less of each material') };
  D.items.mortar = { cat: 'tool', icon: 'mountain', vi: 'Cối đá', en: 'Stone mortar',
    use: { cost: { herbs: 2 }, keep: true, fx: { items: { medicine: 1 } }, t: 1, vi: 'Cần 2 thảo dược: nghiền thành 1 thuốc', en: 'Costs 2 herbs: grind them into 1 medicine', text: tx('Bạn nghiền lá và rễ trong cối cho đến khi thành một viên thuốc sền sệt.', 'You grind leaves and roots in the mortar until they make a thick paste, a dose of medicine.') } };
  D.items.waterfilter = { cat: 'tool', icon: 'flask-conical', vi: 'Bộ lọc nước', en: 'Water filter', bonus: { water: 2 }, role: tx('Giữ trong túi: tìm nước +2 (lọc cát, đá và vải)', 'Keep it in the bag: finding water +2 (sand, stone and cloth)') };
  D.items.trapcage = { cat: 'tool', icon: 'package', vi: 'Lồng bẫy', en: 'Trap cage',
    use: { needCamp: { trap: 1 }, cost: { fiber: 1 }, keep: true, loot: [{ item: 'meat', w: 3, q: 1 }, { item: 'fish', w: 2, q: [1, 2] }, { item: 'eggs', w: 2, q: [1, 2] }, { item: 'food', w: 1, q: 1 }], t: 1, vi: 'Cần bẫy và 1 sợi cây làm mồi: đặt lồng, thu thêm thức ăn', en: 'Needs a trap and 1 fibre as bait: set the cage, take some food', text: tx('Bạn buộc mồi vào lồng và đặt sát lối thú hay qua lại.', 'You tie bait inside the cage and set it by a trail the animals use.') } };

  /* 3b. recipes */
  function rec(id, out, inn, vi, en, need) { D.recipes.push({ id: id, out: out, in: inn, vi: vi, en: en, need: need || null }); }
  rec('hammer', { hammer: 1 }, { stone: 2, wood: 1, fiber: 1 }, 'Làm búa xây dựng', "Make a builder's hammer");
  rec('mortar', { mortar: 1 }, { stone: 3, wood: 1 }, 'Đục cối đá', 'Carve a stone mortar');
  rec('waterfilter', { waterfilter: 1 }, { stone: 3, cloth: 2, fiber: 2, scrap: 1 }, 'Làm bộ lọc nước', 'Build a water filter', { workshop: 1 });
  rec('trapcage', { trapcage: 1 }, { scrap: 3, wood: 2, rope: 1 }, 'Rèn lồng bẫy', 'Forge a trap cage', { workshop: 1 });

  /* 3c. new structures: stone and scrap sinks that give something back (the effects are in engine.js, at nightfall) */
  D.structures.well = { icon: 'droplet', vi: 'Giếng đá', en: 'Stone well', cost: { stone: 5, wood: 2, rope: 1 }, max: 3, d: tx('Thêm 2 nước mỗi đêm mỗi cấp, mưa hay nắng.', 'Adds 2 water every night per level, rain or shine.') };
  D.structures.smoker = { icon: 'beef', vi: 'Lò xông khói', en: 'Smokehouse', cost: { stone: 4, scrap: 1, wood: 2 }, max: 3, d: tx('Cần lửa trại đang cháy: thêm 1 lương thực mỗi đêm mỗi cấp.', 'Needs the campfire burning: adds 1 food every night per level.') };
  D.structures.beacon = { icon: 'lamp', vi: 'Cột mốc đá', en: 'Stone beacon', cost: { stone: 6, scrap: 2, rope: 1 }, max: 3, d: tx('Mọi người +1 tinh thần mỗi đêm. Ở Classic mỗi cấp thêm 1 điểm tiến độ cứu hộ mỗi đêm.', 'Everyone gains 1 morale each night. In Classic every level adds 1 rescue progress a night.') };
  D.structOrder = ['shelter', 'fire', 'catcher', 'garden', 'trap', 'palisade', 'tower', 'workshop', 'well', 'smoker', 'beacon'];

  /* 3d. small chances to find the new things, so they are never recipe-only */
  [['ruins', 'explore', 'hammer', 0.25], ['canyon', 'explore', 'hammer', 0.15], ['cave', 'explore', 'mortar', 0.2], ['jungle', 'explore', 'mortar', 0.2],
   ['desert', 'explore', 'waterfilter', 0.1], ['ruins', 'explore', 'waterfilter', 0.15], ['swamp', 'explore', 'trapcage', 0.2], ['canyon', 'explore', 'trapcage', 0.15]].forEach(function (a) {
    var g = D.locations[a[0]] && D.locations[a[0]].gather[a[1]]; if (g && !g.some(function (r) { return r.item === a[2]; })) g.push({ item: a[2], q: 1, w: a[3] });
  });

  /* 4. one-of-a-kind roles for items that duplicated each other (the bonus of items is the highest one carried, so equal bonuses were wasted) */
  /* herb dressings are now their own, stronger dressing instead of a second way to get plain bandages */
  D.items.herbdressing = { cat: 'medicine', icon: 'leaf', vi: 'Băng thảo dược', en: 'Herb dressing', use: { stats: { hp: 25 }, vi: 'Hồi 25 máu', en: 'Restores 25 health' } };
  D.recipes.forEach(function (r) { if (r.id === 'herbbandage') { r.out = { herbdressing: 2 }; r.vi = 'Băng thảo dược'; r.en = 'Wrap herb dressings'; } });
  /* fishing line: +1 food on top of any other tool, at the water (coast, wet, island places) */
  if (D.items.fishline) { delete D.items.fishline.bonus; D.items.fishline.role = tx('Giữ trong túi: ở nơi có nước, tìm thức ăn +1 (cộng thêm với dụng cụ khác)', 'Keep it in the bag: at the water, foraging +1 (adds to any other tool)'); }
  /* lantern: no night penalty for working without a fire. binoculars: spot rescuers, Classic +1 progress a night. shovel: +1 food a night from a garden */
  if (D.items.lantern) D.items.lantern.role = tx('Giữ trong túi: thám hiểm +1, và làm việc ban đêm không bị phạt khi không có lửa', 'Keep it in the bag: exploring +1, and no night penalty for working without a fire');
  if (D.items.binoculars) D.items.binoculars.role = tx('Giữ trong túi: thám hiểm +1; ở Classic mỗi đêm thêm 1 điểm tiến độ cứu hộ', 'Keep it in the bag: exploring +1; in Classic +1 rescue progress each night');
  if (D.items.shovel) D.items.shovel.role = tx('Giữ trong túi: tìm nước +1; có vườn thì mỗi đêm thêm 1 lương thực', 'Keep it in the bag: finding water +1; with a garden, 1 more food each night');

  /* 5. Endless has no rescue to win, so everything that used to push rescue now builds the camp signal instead. Each night the signal may draw a
     passing boat or traveller who leaves a small parcel (engine.js, signalNight), then it fades by half. Classic keeps its rescue progress. */
  function suffix(o, vi, en) { if (o) { o.vi += vi; o.en += en; } }
  /* flares have no other use outside the Classic signal action, so they can be fired from the bag in Endless */
  if (D.items.flare) D.items.flare.use = { onlyMode: 'endless', signal: 3, t: 1, vi: 'Bắn lên trời: tín hiệu +3 (chỉ ở Endless)', en: 'Fire it skyward: signal +3 (Endless only)', text: tx('Pháo sáng vọt lên và nổ đỏ rực trên mặt biển.', 'The flare shot up and burst red over the sea.') };
  ['radio', 'satphone', 'radio_log', 'old_newspaper', 'sea_chart', 'rescue_leaflet', 'shelter_map'].forEach(function (id) {
    var u = D.items[id] && D.items[id].use; suffix(u, ' (Endless: +6 tinh thần và thêm tín hiệu)', ' (Endless: +6 morale and more signal)');
  });
  suffix(D.items.signalmirror && D.items.signalmirror.use, ' (Endless: tín hiệu thu hút tiếp tế)', ' (Endless: the signal draws supplies)');
  suffix(D.items.binoculars && D.items.binoculars.role, '. Ở Endless: tín hiệu +1 mỗi đêm', '. In Endless: signal +1 each night');
  suffix(D.structures.tower && D.structures.tower.d, ' Ở Endless: mỗi cấp thêm 1 tín hiệu mỗi đêm.', ' In Endless each level adds 1 signal a night.');
  suffix(D.structures.beacon && D.structures.beacon.d, ' Ở Endless: mỗi cấp thêm 1 tín hiệu mỗi đêm.', ' In Endless each level adds 1 signal a night.');
  suffix(D.skills && D.skills.navigation && D.skills.navigation.d, ' Ở Endless: mỗi chuyến thêm tín hiệu.', ' In Endless each trip adds signal.');
  suffix(D.skills && D.skills.navigation && D.skills.navigation.d2, ' Ở Endless: mỗi chuyến thêm tín hiệu.', ' In Endless each trip adds signal.');

  /* 6. the shelter is the camp's floor space: its level sets the group size (4 at most), which buildings can be put up, and how much the store holds */
  D.structures.shelter.d = tx('Ngủ hồi thêm sức, giảm hại thời tiết. Mỗi cấp: +1 chỗ (nhóm tối đa 4 người), mở khóa thêm công trình, kho thực phẩm +6 và nguyên liệu +15.', 'Better sleep, less weather damage. Each level: +1 room (the group is 4 at most), unlocks more buildings, and the food store grows by 6 and the materials store by 15.');
})(typeof window !== 'undefined' ? window : globalThis);
