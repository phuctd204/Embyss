/* Embyss core data: items every run can rely on, recipes, camp structures, weather, crew traits.
   Content files (scenarios, events, extra items) add to the same registry, see data/SCHEMA.md.
   Text is { vi, en }. Icons are Lucide names (assets/icons). */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {};
  D.recipes = D.recipes || [];
  D.locations = D.locations || {};
  D.scenarios = D.scenarios || [];
  D.rescues = D.rescues || [];
  D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] };
  D.backstories = D.backstories || [];

  function item(id, cat, icon, vi, en, extra) {
    var o = { cat: cat, icon: icon, vi: vi, en: en };
    if (extra) for (var k in extra) o[k] = extra[k];
    D.items[id] = o;
  }

  /* resources: counted by the daily upkeep */
  item('water', 'water', 'droplet', 'Nước sạch', 'Clean water', { drink: 1 });
  item('food', 'food', 'utensils', 'Lương thực', 'Food', { eat: 1 });
  /* materials */
  item('wood', 'material', 'tree-pine', 'Gỗ', 'Wood');
  item('fiber', 'material', 'wheat', 'Sợi cây', 'Plant fibre');
  item('stone', 'material', 'mountain', 'Đá', 'Stone');
  item('scrap', 'material', 'wrench', 'Phế liệu kim loại', 'Scrap metal');
  item('rope', 'material', 'link', 'Dây thừng', 'Rope');
  item('cloth', 'material', 'shirt', 'Vải', 'Cloth');
  /* medicine */
  item('medicine', 'medicine', 'pill', 'Thuốc', 'Medicine', { use: { stats: { hp: 30 }, vi: 'Hồi 30 máu', en: 'Restores 30 health' } });
  item('bandage', 'medicine', 'bandage', 'Băng gạc', 'Bandage', { use: { stats: { hp: 15 }, vi: 'Hồi 15 máu', en: 'Restores 15 health' } });
  /* tools and weapons */
  item('knife', 'weapon', 'sword', 'Dao', 'Knife', { weapon: 1, bonus: { food: 1 } });
  item('axe', 'tool', 'axe', 'Rìu', 'Axe', { weapon: 1, bonus: { mat: 1 } });
  item('spear', 'weapon', 'swords', 'Giáo', 'Spear', { weapon: 2, bonus: { food: 1 } });
  item('bow', 'weapon', 'crosshair', 'Cung tên', 'Bow and arrows', { weapon: 3, bonus: { food: 2 } });
  item('fishline', 'tool', 'fish', 'Cần câu tự chế', 'Fishing line', { bonus: { food: 1 } });
  item('flint', 'tool', 'flame', 'Đá lửa', 'Flint', {});
  item('torch', 'tool', 'flashlight', 'Đuốc', 'Torch', { bonus: { explore: 1 } });
  item('bottle', 'tool', 'flask-conical', 'Bình chứa nước', 'Water bottle', { bonus: { water: 1 } });
  /* signal, navigation, trade */
  item('flare', 'signal', 'siren', 'Pháo sáng', 'Flare', {});
  item('radio', 'signal', 'radio', 'Radio', 'Radio', {});
  item('battery', 'misc', 'battery', 'Pin', 'Battery', {});
  item('map', 'misc', 'map', 'Bản đồ', 'Map', { bonus: { explore: 1 } });
  item('compass', 'misc', 'compass', 'La bàn', 'Compass', { bonus: { explore: 1 } });
  item('trinket', 'trade', 'coins', 'Đồ đổi chác', 'Trade goods', {});
  item('seeds', 'misc', 'sprout', 'Hạt giống', 'Seeds', {});

  /* recipes: in -> out; need.workshop means a workshop of that level or more */
  function rec(id, out, inn, vi, en, need) { D.recipes.push({ id: id, out: out, in: inn, vi: vi, en: en, need: need || null }); }
  rec('rope', { rope: 1 }, { fiber: 3 }, 'Bện dây thừng', 'Braid rope');
  rec('bandage', { bandage: 2 }, { cloth: 1 }, 'Cắt băng gạc', 'Cut bandages');
  rec('torch', { torch: 1 }, { wood: 1, cloth: 1 }, 'Làm đuốc', 'Make a torch');
  rec('axe', { axe: 1 }, { wood: 1, stone: 2, fiber: 1 }, 'Làm rìu đá', 'Make a stone axe');
  rec('spear', { spear: 1 }, { wood: 2, fiber: 1, stone: 1 }, 'Chuốt giáo', 'Carve a spear');
  rec('fishline', { fishline: 1 }, { fiber: 2, scrap: 1 }, 'Làm cần câu', 'Make a fishing line');
  rec('bow', { bow: 1 }, { wood: 2, rope: 1, fiber: 1 }, 'Làm cung', 'Make a bow', { workshop: 1 });
  rec('bottle', { bottle: 1 }, { scrap: 2, cloth: 1 }, 'Gò bình nước', 'Hammer a water bottle', { workshop: 1 });

  /* camp structures. cost = base * growth^level (rounded up). max applies to classic; endless has no cap. */
  D.structures = {
    shelter:  { icon: 'tent', vi: 'Chỗ trú', en: 'Shelter', cost: { wood: 3, fiber: 2 }, max: 3,
                d: { vi: 'Ngủ hồi thêm sức, giảm hại từ thời tiết. Nâng cấp để có thêm chỗ cho người.', en: 'Better sleep, less weather damage. Upgrade it for room for more people.' } },
    fire:     { icon: 'flame', vi: 'Lửa trại', en: 'Campfire', cost: { wood: 2, stone: 1 }, max: 3,
                d: { vi: 'Ấm áp và nấu ăn, tốn 1 gỗ mỗi ngày. Giúp tín hiệu rõ hơn.', en: 'Warmth and cooking, burns 1 wood a day. Makes your signal clearer.' } },
    catcher:  { icon: 'cloud-rain', vi: 'Máng hứng mưa', en: 'Rain catcher', cost: { fiber: 2, cloth: 1, scrap: 1 }, max: 3,
                d: { vi: 'Thêm nước mỗi ngày, gấp đôi khi mưa.', en: 'Adds water each day, double in rain.' } },
    garden:   { icon: 'sprout', vi: 'Vườn nhỏ', en: 'Garden', cost: { wood: 2, fiber: 3 }, max: 3,
                d: { vi: 'Thêm lương thực mỗi ngày.', en: 'Adds food each day.' } },
    trap:     { icon: 'fish', vi: 'Bẫy và lưới', en: 'Traps and nets', cost: { fiber: 2, wood: 2, rope: 1 }, max: 3,
                d: { vi: 'Có thể thêm lương thực mỗi ngày, không chắc chắn.', en: 'May add food each day, no guarantee.' } },
    palisade: { icon: 'shield', vi: 'Hàng rào', en: 'Palisade', cost: { wood: 5, rope: 1 }, max: 3,
                d: { vi: 'Giảm thiệt hại khi bị tấn công hoặc thú dữ đột nhập.', en: 'Less damage from raids and animals.' } },
    tower:    { icon: 'radio-tower', vi: 'Tháp quan sát', en: 'Watchtower', cost: { wood: 4, rope: 2, scrap: 1 }, max: 3,
                d: { vi: 'Phát hiện sớm nguy hiểm. Ở Classic còn giúp cứu hộ thấy bạn.', en: 'Spots danger early. In Classic it also helps rescuers find you.' } },
    workshop: { icon: 'hammer', vi: 'Xưởng', en: 'Workshop', cost: { wood: 4, stone: 3, scrap: 2 }, max: 3,
                d: { vi: 'Mở khóa công thức nâng cao.', en: 'Unlocks advanced recipes.' } }
  };
  D.structOrder = ['shelter', 'fire', 'catcher', 'garden', 'trap', 'palisade', 'tower', 'workshop'];

  D.weather = {
    clear: { icon: 'sun', vi: 'Trời quang', en: 'Clear', w: 4 },
    rain:  { icon: 'cloud-rain', vi: 'Mưa', en: 'Rain', w: 2 },
    storm: { icon: 'cloud-lightning', vi: 'Bão', en: 'Storm', w: 1 },
    heat:  { icon: 'thermometer-sun', vi: 'Nóng gắt', en: 'Heat', w: 1.4 },
    cold:  { icon: 'snowflake', vi: 'Lạnh giá', en: 'Cold', w: 1.2 },
    fog:   { icon: 'cloud-fog', vi: 'Sương mù', en: 'Fog', w: 1 }
  };

  /* crew traits: each adds +1 to the listed action key when that person is in the crew */
  D.traits = {
    forager: { icon: 'wheat', vi: 'Biết tìm thức ăn', en: 'Forager', key: 'food' },
    fisher:  { icon: 'fish', vi: 'Biết câu cá', en: 'Fisher', key: 'food' },
    carrier: { icon: 'backpack', vi: 'Khỏe, vác giỏi', en: 'Strong carrier', key: 'mat' },
    builder: { icon: 'hammer', vi: 'Thợ xây', en: 'Builder', key: 'build' },
    medic:   { icon: 'heart-pulse', vi: 'Biết sơ cứu', en: 'Medic', key: 'heal' },
    guard:   { icon: 'shield', vi: 'Giỏi chiến đấu', en: 'Fighter', key: 'defend' },
    scout:   { icon: 'compass', vi: 'Trinh sát', en: 'Scout', key: 'explore' },
    waterfinder: { icon: 'droplet', vi: 'Tìm nước giỏi', en: 'Water-finder', key: 'water' }
  };
  D.traitIds = Object.keys(D.traits);
})(typeof window !== 'undefined' ? window : globalThis);
