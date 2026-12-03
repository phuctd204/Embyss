/* Items you read, learn from or use: manuals teach the whole group a skill, news items bring rescue closer,
   a refuge map adds room for one more survivor, and a few things restore a person. Loaded after the events. */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || [];

  D.skills = {
    fishing:    { icon: 'fish', vi: 'câu cá giỏi hơn', en: 'better fishing', d: { vi: '+1 thức ăn khi tìm thức ăn gần nước.', en: '+1 food when foraging near water.' }, d2: { vi: '+2 thức ăn khi tìm thức ăn gần nước.', en: '+2 food when foraging near water.' } },
    hunting:    { icon: 'crosshair', vi: 'săn bắt giỏi hơn', en: 'better hunting', d: { vi: '+1 thức ăn mỗi lần đi tìm thức ăn.', en: '+1 food on every forage.' }, d2: { vi: '+2 thức ăn mỗi lần đi tìm thức ăn.', en: '+2 food on every forage.' } },
    trapping:   { icon: 'link', vi: 'đặt bẫy giỏi hơn', en: 'better trapping', d: { vi: 'Bẫy và lưới bắt được nhiều hơn.', en: 'Traps and nets catch more.' }, d2: { vi: 'Bẫy và lưới gần như luôn bắt được (92%).', en: 'Traps and nets almost always catch (92%).' } },
    building:   { icon: 'hammer', vi: 'xây dựng giỏi hơn', en: 'better building', d: { vi: 'Công trình tốn ít vật liệu và ít giờ công hơn.', en: 'Structures cost less material and fewer hours.' }, d2: { vi: 'Công trình bớt 2 vật liệu mỗi loại và vẫn bớt 1 giờ công.', en: 'Structures cost 2 less of each material and still 1 fewer hour.' } },
    medicine:   { icon: 'heart-pulse', vi: 'sơ cứu giỏi hơn', en: 'better first aid', d: { vi: 'Nghỉ ngơi hồi nhiều máu hơn.', en: 'Resting restores more health.' }, d2: { vi: 'Nghỉ ngơi hồi thêm 4 máu.', en: 'Resting restores 4 more health.' } },
    navigation: { icon: 'compass', vi: 'định hướng giỏi hơn', en: 'better navigation', d: { vi: 'Thám hiểm tìm được nhiều hơn và đẩy cứu hộ lại gần.', en: 'Exploring finds more and brings rescue closer.' }, d2: { vi: 'Thám hiểm tìm được nhiều hơn nữa và đẩy cứu hộ lại gần gấp đôi.', en: 'Exploring finds even more and brings rescue twice as close.' } }
  };

  function man(id, skill, vi, en, icon) {
    D.items[id] = { cat: 'misc', icon: icon || 'book-open', vi: vi, en: en, use: { learn: skill, t: 2, vi: 'Đọc để học ' + D.skills[skill].vi + '. Cuốn thứ hai nâng lên cấp 2', en: 'Read to learn ' + D.skills[skill].en + '. A second copy raises it to level 2' } };
  }
  man('manual_fishing', 'fishing', 'Sổ tay câu cá', 'Fishing handbook');
  man('manual_hunting', 'hunting', 'Sổ tay săn bắt', 'Hunting handbook');
  man('manual_trapping', 'trapping', 'Sổ tay đặt bẫy', 'Trapping handbook');
  man('manual_building', 'building', 'Sách dựng nhà dã chiến', 'Field shelter guide');
  man('manual_medicine', 'medicine', 'Cẩm nang sơ cứu', 'First-aid manual');
  man('manual_navigation', 'navigation', 'Giáo trình định hướng', 'Navigation primer');

  function info(id, icon, vi, en, n, tvi, ten, extra) {
    D.items[id] = { cat: 'misc', icon: icon, vi: vi, en: en, use: { info: n, t: 1, text: { vi: tvi, en: ten }, vi: 'Đọc để biết thêm tin tức, cứu hộ đến sớm hơn', en: 'Read for news that brings rescue closer' } };
    if (extra) for (var k in extra) D.items[id].use[k] = extra[k];
  }
  info('radio_log', 'radio', 'Nhật ký đài vô tuyến', 'Radio operator log', 12, 'Nhật ký ghi tần số mà đội tìm kiếm vẫn nghe mỗi đêm.', 'The log notes a frequency the search teams still monitor every night.');
  info('old_newspaper', 'book-open', 'Tờ báo cũ', 'Old newspaper', 9, 'Một bài báo nhắc tới chiến dịch tìm kiếm quanh khu vực này.', 'An article mentions a search operation around this area.');
  info('sea_chart', 'map', 'Hải đồ', 'Sea chart', 14, 'Hải đồ đánh dấu tuyến tàu đi qua gần đây.', 'The chart marks the shipping lane that passes nearby.');
  info('rescue_leaflet', 'siren', 'Tờ rơi cứu hộ', 'Rescue leaflet', 10, 'Tờ rơi chỉ cách báo hiệu để đội cứu hộ nhận ra bạn.', 'The leaflet shows how to signal so rescuers recognise you.');
  D.items.shelter_map = { cat: 'misc', icon: 'map', vi: 'Bản đồ nơi trú ẩn', en: 'Refuge map', use: { cap: 1, info: 4, t: 1, vi: 'Biết thêm một nơi trú ẩn, nhóm có thêm chỗ cho một người', en: 'Learn of a refuge, room for one more' } };

  D.items.ration_bar = { cat: 'food', icon: 'nut', vi: 'Thanh năng lượng', en: 'Energy bar', use: { stats: { en: 30 }, vi: 'Hồi 30 thể lực', en: 'Restores 30 energy' } };
  D.items.hot_tea = { cat: 'medicine', icon: 'flask-conical', vi: 'Trà thảo mộc nóng', en: 'Hot herbal tea', use: { stats: { en: 15, mo: 8 }, vi: 'Hồi 15 thể lực, 8 tinh thần', en: 'Restores 15 energy, 8 morale' } };
  D.items.stimulant = { cat: 'medicine', icon: 'syringe', vi: 'Thuốc kích thích', en: 'Stimulant', use: { stats: { en: 40, hp: -6 }, vi: 'Hồi 40 thể lực, mất 6 máu', en: 'Restores 40 energy, costs 6 health' } };
  D.items.poultice = { cat: 'medicine', icon: 'leaf', vi: 'Thuốc đắp', en: 'Poultice', use: { stats: { hp: 25 }, vi: 'Hồi 25 máu', en: 'Restores 25 health' } };

  D.recipes.push({ id: 'poultice', out: { poultice: 1 }, in: { herbs: 2, cloth: 1 }, vi: 'Giã thuốc đắp', en: 'Pound a poultice', need: null });
  D.recipes.push({ id: 'tea', out: { hot_tea: 1 }, in: { water: 1, herbs: 1 }, vi: 'Pha trà thảo mộc', en: 'Brew herbal tea', need: null });
  D.recipes.push({ id: 'bar', out: { ration_bar: 1 }, in: { food: 2 }, vi: 'Ép thanh năng lượng', en: 'Press an energy bar', need: null });

  /* make them findable: every place has a small chance of turning one up when you explore */
  var finds = ['manual_fishing', 'manual_hunting', 'manual_trapping', 'manual_building', 'manual_medicine', 'manual_navigation', 'radio_log', 'old_newspaper', 'sea_chart', 'rescue_leaflet', 'shelter_map', 'ration_bar', 'stimulant'];
  Object.keys(D.locations || {}).forEach(function (id) {
    var tbl = D.locations[id].gather && D.locations[id].gather.explore; if (!tbl) return;
    finds.forEach(function (f) { if (!tbl.some(function (r) { return r.item === f; })) tbl.push({ item: f, q: 1, w: 0.22 }); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
