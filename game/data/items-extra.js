/* Embyss extra items and recipes. See data/SCHEMA.md. */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];

  function item(id, cat, icon, vi, en, extra) {
    var o = { cat: cat, icon: icon, vi: vi, en: en };
    if (extra) for (var k in extra) o[k] = extra[k];
    D.items[id] = o;
  }

  /* food and drink */
  item('coconut', 'water', 'nut', 'Trái dừa', 'Coconut', { drink: 1 });
  item('fish', 'food', 'fish', 'Cá', 'Fish', { eat: 1 });
  item('meat', 'food', 'beef', 'Thịt', 'Meat', { eat: 2 });
  item('berries', 'food', 'cherry', 'Quả mọng', 'Berries', { eat: 1 });
  item('fruit', 'food', 'apple', 'Trái cây', 'Fruit', { eat: 1 });
  item('eggs', 'food', 'egg', 'Trứng', 'Eggs', { eat: 1 });
  item('cannedfood', 'food', 'package', 'Đồ hộp', 'Canned food', { eat: 2 });
  item('mre', 'food', 'package', 'Khẩu phần quân đội', 'Field ration', { eat: 3 });
  item('waterjug', 'water', 'droplet', 'Can nước lớn', 'Water jug', { drink: 3 });

  /* medicine */
  item('antibiotics', 'medicine', 'tablets', 'Kháng sinh', 'Antibiotics', { use: { stats: { hp: 40 }, vi: 'Hồi 40 máu', en: 'Restores 40 health' } });
  item('herbs', 'medicine', 'leaf', 'Thảo dược', 'Herbs', { use: { stats: { hp: 10 }, vi: 'Hồi 10 máu', en: 'Restores 10 health' } });
  item('antidote', 'medicine', 'syringe', 'Thuốc giải độc', 'Antidote', {});
  item('firstaid', 'medicine', 'cross', 'Túi sơ cứu', 'First aid kit', { use: { stats: { hp: 45 }, vi: 'Hồi 45 máu', en: 'Restores 45 health' } });

  /* weapons and tools */
  item('machete', 'weapon', 'axe', 'Dao rựa', 'Machete', { weapon: 2, bonus: { mat: 1 } });
  item('pistol', 'weapon', 'crosshair', 'Súng lục', 'Pistol', { weapon: 3 });
  item('crowbar', 'weapon', 'wrench', 'Xà beng', 'Crowbar', { weapon: 1, bonus: { explore: 1 } });
  item('shovel', 'tool', 'shovel', 'Xẻng', 'Shovel', { bonus: { water: 1 } });
  item('net', 'tool', 'waves', 'Lưới đánh cá', 'Fishing net', { bonus: { food: 2 } });
  item('pickaxe', 'tool', 'pickaxe', 'Cuốc chim', 'Pickaxe', { bonus: { mat: 2 } });
  item('lantern', 'tool', 'lamp', 'Đèn bão', 'Lantern', { bonus: { explore: 1 } });
  item('binoculars', 'tool', 'binoculars', 'Ống nhòm', 'Binoculars', { bonus: { explore: 1 } });
  item('tent', 'tool', 'tent', 'Lều', 'Tent', {});
  item('blanket', 'misc', 'bed', 'Chăn', 'Blanket', { use: { stats: { mo: 10 }, vi: 'Hồi 10 tinh thần', en: 'Restores 10 morale' } });

  /* signal and tech */
  item('signalmirror', 'signal', 'glasses', 'Gương tín hiệu', 'Signal mirror', {});
  item('satphone', 'signal', 'smartphone', 'Điện thoại vệ tinh', 'Satellite phone', {});
  item('fuel', 'material', 'fuel', 'Nhiên liệu', 'Fuel', {});
  item('engine', 'material', 'cog', 'Động cơ', 'Engine part', {});
  item('solar', 'material', 'zap', 'Tấm pin mặt trời', 'Solar panel', {});
  item('wire', 'material', 'cable', 'Dây điện', 'Electrical wire', {});
  item('tarp', 'material', 'package', 'Tấm bạt', 'Tarp', {});

  /* trade and misc */
  item('jewelry', 'trade', 'gem', 'Trang sức', 'Jewelry', {});
  item('tobacco', 'trade', 'leaf', 'Thuốc lá', 'Tobacco', {});
  item('liquor', 'misc', 'wine', 'Rượu mạnh', 'Liquor', { use: { stats: { mo: 15 }, vi: 'Hồi 15 tinh thần', en: 'Restores 15 morale' } });
  item('book', 'misc', 'book-open', 'Cuốn sách', 'Book', { use: { stats: { mo: 8 }, vi: 'Hồi 8 tinh thần', en: 'Restores 8 morale' } });
  item('photo', 'misc', 'camera', 'Tấm ảnh', 'Photograph', {});
  item('key', 'misc', 'key-round', 'Chìa khóa', 'Key', {});
  item('lifejacket', 'misc', 'life-buoy', 'Áo phao', 'Life jacket', {});

  /* recipes */
  function rec(id, out, inn, vi, en, need) { D.recipes.push({ id: id, out: out, in: inn, vi: vi, en: en, need: need || null }); }
  rec('net', { net: 1 }, { fiber: 3, rope: 1 }, 'Đan lưới đánh cá', 'Knot a fishing net');
  rec('tarp', { tarp: 1 }, { cloth: 3, fiber: 2 }, 'Khâu tấm bạt', 'Stitch a tarp');
  rec('tent', { tent: 1 }, { tarp: 1, rope: 2 }, 'Dựng lều gọn', 'Rig a small tent');
  rec('blanket', { blanket: 1 }, { cloth: 3, fiber: 1 }, 'Khâu chăn', 'Sew a blanket');
  rec('shovel', { shovel: 1 }, { wood: 2, scrap: 1, fiber: 1 }, 'Làm xẻng', 'Make a shovel');
  rec('herbbandage', { bandage: 2 }, { herbs: 1, cloth: 1 }, 'Băng thảo dược', 'Wrap herb dressings');
  rec('signalmirror', { signalmirror: 1 }, { scrap: 2, cloth: 1 }, 'Đánh bóng gương tín hiệu', 'Polish a signal mirror');
  rec('machete', { machete: 1 }, { scrap: 2, wood: 1, fiber: 1 }, 'Rèn dao rựa', 'Forge a machete', { workshop: 1 });
  rec('crowbar', { crowbar: 1 }, { scrap: 3 }, 'Uốn xà beng', 'Bend a crowbar', { workshop: 1 });
  rec('lantern', { lantern: 1 }, { fuel: 1, scrap: 2 }, 'Lắp đèn bão', 'Assemble a lantern', { workshop: 1 });
  rec('pickaxe', { pickaxe: 1 }, { wood: 2, scrap: 2, fiber: 1 }, 'Rèn cuốc chim', 'Forge a pickaxe', { workshop: 2 });
  rec('solarcharger', { battery: 2 }, { solar: 1, wire: 1 }, 'Lắp bộ sạc mặt trời', 'Wire a solar charger', { workshop: 2 });
})(typeof window !== 'undefined' ? window : globalThis);
