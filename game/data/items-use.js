/* Embyss content: a use and a source for every item that had none. Loaded after items-learn.js.
   New `use` keys the engine understands here: cost {item: n} (spent on use), keep (the item itself is not spent), fx (any fx block),
   loot (a weighted table), signal n, lightFire, when 'day', needCamp {structure: level}. `role` is a line for items with no direct use. */
(function (root) {
  'use strict';
  var D = root.EmbyssData;
  function tx(vi, en) { return { vi: vi, en: en }; }
  function use(id, u) { if (D.items[id]) D.items[id].use = u; }
  function role(id, vi, en) { if (D.items[id]) D.items[id].role = tx(vi, en); }

  /* power and signals */
  role('battery', 'Cần cho Radio và Điện thoại vệ tinh', 'Needed by the radio and the satellite phone');
  use('radio', { cost: { battery: 1 }, keep: true, info: 8, t: 1, vi: 'Cần 1 pin: dò sóng, bắt tin tức, cứu hộ nhanh hơn', en: 'Costs 1 battery: scan the bands for news, rescue comes sooner', text: tx('Bạn dò sóng và bắt được một bản tin về đợt tìm kiếm.', 'You scan the bands and catch a bulletin about the search.') });
  use('satphone', { cost: { battery: 1 }, keep: true, info: 22, t: 1, vi: 'Cần 1 pin: gọi cứu hộ, cứu hộ nhanh hơn rất nhiều', en: 'Costs 1 battery: call for rescue, it comes much sooner', text: tx('Cuộc gọi thông được trong ít giây, đủ để báo vị trí của bạn.', 'The call connects for a few seconds, enough to give your position.') });
  use('solar', { when: 'day', keep: true, fx: { items: { battery: 1 } }, t: 1, vi: 'Ban ngày: phơi nắng sạc được 1 pin', en: 'By day: leave it in the sun to charge 1 battery', text: tx('Bạn đặt tấm pin ra nắng và lấy lại một cục pin đã đầy.', 'You set the panel in the sun and take back a full battery.') });
  use('engine', { cost: { fuel: 1 }, keep: true, fx: { items: { battery: 2 } }, t: 1, vi: 'Cần 1 nhiên liệu: chạy máy sạc được 2 pin', en: 'Costs 1 fuel: run it to charge 2 batteries', text: tx('Động cơ nổ vài phút, đủ sạc đầy hai cục pin.', 'The engine runs for a few minutes, enough to charge two batteries.') });
  role('fuel', 'Chạy Động cơ, chế đèn bão và pháo sáng', 'Runs the engine, goes into the lantern and the flare');
  role('wire', 'Nguyên liệu cho bộ sạc mặt trời', 'An ingredient of the solar charger');
  role('tarp', 'Nguyên liệu cho lều gọn', 'An ingredient of the compact tent');
  use('signalmirror', { when: 'day', keep: true, signal: 1, t: 1, vi: 'Ban ngày: chớp gương báo hiệu, tín hiệu +1', en: 'By day: flash the mirror, signal +1', text: tx('Bạn xoay gương theo hướng có thể có máy bay hoặc tàu.', 'You angle the mirror towards where a plane or ship might be.') });

  /* camp and comfort */
  use('flint', { keep: true, lightFire: true, t: 1, vi: 'Nhóm (lại) lửa trại khi lửa đã tắt', en: 'Light (or relight) the campfire when it has gone out', text: tx('Vài tia lửa là đủ để bùi nhùi bén lại.', 'A few sparks are enough to catch the tinder.') });
  use('tent', { stats: { hp: 8, en: 10, mo: 10 }, t: 2, vi: 'Dựng lều nghỉ tạm: hồi 8 máu, 10 thể lực, 10 tinh thần', en: 'Pitch it for a rest: 8 health, 10 energy, 10 morale' });
  use('seeds', { needCamp: { garden: 1 }, fx: { items: { food: 3 } }, t: 1, vi: 'Cần vườn nhỏ: gieo hạt, thu thêm 3 thức ăn', en: 'Needs a garden: sow them, harvest 3 more food', text: tx('Hạt nảy nhanh trong luống đất đã xới.', 'The seeds take quickly in the turned soil.') });
  use('antidote', { stats: { hp: 12 }, vi: 'Giải độc, hồi 12 máu', en: 'Clears poison, restores 12 health' });
  use('photo', { stats: { mo: 10 }, vi: 'Ngắm ảnh người thân, hồi 10 tinh thần', en: 'Look at the faces you left, restores 10 morale' });
  use('tobacco', { stats: { mo: 8 }, vi: 'Hút để bớt căng thẳng, hồi 8 tinh thần', en: 'A smoke to ease the nerves, restores 8 morale' });
  if (D.items.lifejacket) D.items.lifejacket.bonus = { food: 1 };
  role('lifejacket', 'Mặc khi ra nước sâu: tìm thức ăn +1', 'Wear it in deep water: forage +1');

  /* barter and loot */
  use('trinket', { fx: { items: { food: 1 } }, t: 1, vi: 'Đổi cho người đi ngang lấy 1 thức ăn', en: 'Swap it with a passer-by for 1 food', text: tx('Một người lạ nhận món đồ và chia cho bạn một phần ăn.', 'A stranger takes the trinket and shares a ration.') });
  use('jewelry', { fx: { items: { mre: 1, water: 1 } }, t: 1, vi: 'Đổi lấy 1 khẩu phần quân đội và 1 nước', en: 'Trade it for 1 field ration and 1 water', text: tx('Món nữ trang đáng giá hơn bạn tưởng với người đang cần.', 'The jewellery is worth more than you thought to someone in need.') });
  use('key', { loot: [{ item: 'cannedfood', w: 3, q: 1 }, { item: 'medicine', w: 2, q: 1 }, { item: 'battery', w: 2, q: 1 }, { item: 'scrap', w: 3, q: 2 }, { item: 'rope', w: 2, q: 1 }, { item: 'flare', w: 0.6, q: 1 }], t: 1, vi: 'Mở một tủ khóa cũ, lấy đồ bên trong', en: 'Open an old locker and take what is inside', text: tx('Ổ khóa kêu lách cách rồi bật mở.', 'The lock clicks and gives way.') });
  role('engine', 'Chạy bằng nhiên liệu, sạc pin', 'Burns fuel to charge batteries');

  /* new sources: things to make, and small chances when exploring or gathering */
  D.recipes.push({ id: 'knife', out: { knife: 1 }, in: { scrap: 2, wood: 1 }, vi: 'Mài dao', en: 'Grind a knife', need: null });
  D.recipes.push({ id: 'flare', out: { flare: 1 }, in: { fuel: 1, cloth: 1, scrap: 1 }, vi: 'Chế pháo sáng', en: 'Make a flare', need: { workshop: 1 } });
  var find = {
    map: { loc: ['island', 'canyon', 'snow', 'cave'], w: 0.15, kind: 'explore' },
    compass: { loc: ['island', 'canyon', 'desert'], w: 0.15, kind: 'explore' },
    trinket: { loc: ['ruins', 'cave', 'desert'], w: 0.3, kind: 'explore' },
    satphone: { loc: ['ruins'], w: 0.06, kind: 'explore' },
    solar: { loc: ['ruins', 'desert'], w: 0.12, kind: 'explore' },
    liquor: { loc: ['ruins', 'canyon'], w: 0.15, kind: 'explore' },
    photo: { loc: ['ruins', 'cave'], w: 0.2, kind: 'explore' },
    seeds: { loc: ['jungle', 'swamp', 'island'], w: 0.3, kind: 'mat' }
  };
  Object.keys(find).forEach(function (id) {
    var f = find[id];
    f.loc.forEach(function (l) {
      var g = D.locations[l] && D.locations[l].gather && D.locations[l].gather[f.kind]; if (!g) return;
      if (!g.some(function (r) { return r.item === id; })) g.push({ item: id, q: 1, w: f.w });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
