/* Embyss balance events (b_): uses for stone, scrap and cloth; wood, fibre and rope finds; the new structures and tools; misc. */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];

  function o(p, vi, en, fx, cause) { var r = { p: p, vi: vi, en: en, fx: fx || {} }; if (cause) r.cause = cause; return r; }
  function op(vi, en, outs, x) { var r = { vi: vi, en: en, outs: outs }; if (x) for (var k in x) r[k] = x[k]; return r; }
  function ev(id, when, vi, en, body, x) {
    var e = { id: id, w: 1, when: when || {}, vi: vi, en: en };
    if (x) for (var k in x) e[k] = x[k];
    if (body[0] && body[0].outs) e.opts = body; else e.outs = body;
    D.events.push(e);
  }
  function T(vi, en) { return { vi: vi, en: en }; }
  /* P: an outcome that spends `cost` items on top of its own fx */
  function P(p, vi, en, cost, fx) {
    var f = {}; var k;
    for (k in (fx || {})) f[k] = fx[k];
    var items = {}; var i;
    for (i in ((fx || {}).items || {})) items[i] = fx.items[i];
    for (i in cost) items[i] = (items[i] || 0) - cost[i];
    f.items = items;
    return o(p, vi, en, f);
  }
  function N(items, x) { var r = { items: items }; if (x) for (var k in x) r[k] = x[k]; return r; }
  var SKIP = function (vi, en, txtvi, txten) { return op(vi, en, [o(1, txtvi, txten, {})]); };

  /* ================= A. STONE, SCRAP AND CLOTH PUT TO USE ================= */

  ev('b_fish_weir', { loc: ['island', 'swamp'], act: ['food'] },
    'Nước nông chảy qua một khe hẹp giữa hai bãi cát. Cá đi qua đó từng đàn nhỏ.',
    'Shallow water ran through a narrow gap between two sandbars. Fish passed through it in small shoals.',
    [op('Xếp đá thành bẫy cá', 'Stack stones into a fish weir', [
      P(3, '{Who} xếp đá thành hình chữ V, và nước thủy triều lùa cá vào đó.', '{Who} piled the stones into a V and the tide drove fish into it.', { stone: 4 }, { items: { fish: [3, 5] }, stats: { en: -8 } }),
      P(1, 'Bẫy đá bị cuốn xiêu một bên, chỉ kịp giữ được vài con.', 'The weir slumped to one side and held only a few fish.', { stone: 4 }, { items: { fish: [1, 2] }, stats: { en: -8 } })],
      { need: N({ stone: 4 }) }),
     op('Lội xuống bắt tay', 'Wade in and grab by hand', [
      o(2, '{Who} bắt được một hai con cá trơn tuột.', '{Who} caught a fish or two, slippery and quick.', { items: { fish: [1, 2] }, stats: { en: -7 } }),
      o(2, 'Cá lách qua chân {who} hết, chỉ còn lại đôi chân lạnh buốt.', 'The fish slipped past {whose} legs and left only cold feet.', { stats: { en: -7 } })])]);

  ev('b_tarp_weights', { act: ['rest', 'sleep', 'build'], weather: ['storm'], time: 'night' },
    'Gió giật mạnh dần. Mái che bắt đầu phập phồng, một góc đã bung khỏi cọc.',
    'The wind grew sharper. The roof began to flutter and one corner had pulled off its stake.',
    [op('Chất đá đè các góc mái', 'Weigh the corners down with stones', [
      P(3, 'Những viên đá giữ chặt mái che. Cả đêm mọi thứ vẫn khô ráo.', 'The stones held the roof down. Everything stayed dry through the night.', { stone: 3 }, { stats: { mo: 4, en: -3 } }),
      P(1, 'Mái vẫn giữ được, nhưng một viên đá lăn rơi và trúng chân {who}.', 'The roof held, but a stone rolled off and struck {whose} foot.', { stone: 3 }, { stats: { hp: -5 } })],
      { need: N({ stone: 3 }) }),
     op('Ngồi giữ mép mái bằng tay', 'Sit up holding the edge by hand', [
      o(3, '{Who} thức trắng đêm với đôi tay tê dại, nhưng mái vẫn còn nguyên.', '{Who} sat awake all night with numb hands, but the roof survived.', { stats: { en: -12, mo: -3 } }),
      o(1, 'Một cơn gió giật hất mái bay mất, mọi thứ ướt sũng.', 'One gust lifted the roof away and soaked everything.', { stats: { en: -10, mo: -6 } })])],
    { w: 1.1 });

  ev('b_ledge_wall', { loc: ['cave', 'canyon'], act: ['rest', 'sleep', 'explore'], minDay: 2 },
    'Chỗ ngủ nằm sát mép một gờ đá hẹp, bên dưới là khoảng tối sâu hun hút. Mỗi khi trở mình, {who} lại thấy bụng thắt lại.',
    'The sleeping place lay right at the edge of a narrow ledge, with a deep dark below. Each time {who} turned over, {whose} stomach tightened.',
    [op('Xây bờ đá thấp quanh mép', 'Build a low stone wall along the edge', [
      P(1, 'Bờ đá thấp đủ để ngăn một cú lăn mình. {Who} ngủ say hơn hẳn.', 'The low wall was enough to stop a roll. {Who} slept far better.', { stone: 4 }, { stats: { mo: 5, en: 4 } })],
      { need: N({ stone: 4 }) }),
     op('Nằm sát vào vách đá', 'Sleep hard against the rock wall', [
      o(3, '{Who} ngủ chập chờn nhưng không sao.', '{Who} slept lightly but came to no harm.', { stats: { en: -3 } }),
      o(1, 'Nửa đêm {who} tuột chân khỏi mép và vội bám lại, trầy cả tay.', 'In the night {whose} foot slid off the edge and {who} scrambled back, scraping both hands.', { stats: { hp: -7, mo: -3 } })])]);

  ev('b_cairn', { loc: ['desert', 'snow', 'canyon'], act: ['explore'], minDay: 2 },
    'Địa hình trống trải, dễ lạc hướng. {Who} nhìn quanh và không thấy một cột mốc nào.',
    'The land was open and easy to get lost in. {Who} looked around and saw no landmark at all.',
    [op('Chất một tháp đá làm mốc', 'Stack a stone cairn as a marker', [
      P(3, 'Tháp đá cao ngang vai hiện lên rõ giữa nền đất. {Who} thấy yên tâm hơn.', 'A shoulder-high cairn stood plain against the ground. {Who} felt steadier for it.', { stone: 3 }, { stats: { mo: 5 }, signal: 1 }),
      P(1, 'Tháp đá làm xong, và {who} tìm thấy đường về dễ dàng.', 'The cairn went up, and {who} found the way back easily.', { stone: 3 }, { stats: { mo: 3, en: 2 } })],
      { need: N({ stone: 3 }) }),
     op('Nhớ đường bằng mắt', 'Memorise the route by eye', [
      o(3, '{Who} tìm lại được đường, dù mất thêm một lúc.', '{Who} found the way back, though it took longer.', { stats: { en: -6 } }),
      o(1, '{Who} đi vòng một đoạn rất xa mới nhận ra mình đã lạc.', '{Who} walked a long way round before realising the mistake.', { stats: { en: -10, mo: -4 } })])]);

  ev('b_whetstone', { act: ['mat', 'build', 'explore'] },
    'Lưỡi dao cùn đến mức chỉ còn đè gãy chứ không cắt. Một phiến đá phẳng nằm ngay bên cạnh.',
    'The blade was so dull it crushed rather than cut. A flat slab of stone lay right beside it.',
    [op('Mài dụng cụ trên đá', 'Sharpen the tool on the stone', [
      P(3, 'Sau một lúc mài, lưỡi sắc trở lại. {Who} chặt được cả một bó cành chắc.', 'After a while the edge came back. {Who} cut a bundle of good branches.', { stone: 1 }, { items: { wood: [3, 4] }, stats: { en: -5 } }),
      P(1, 'Việc mài tốn thời gian hơn dự tính, nhưng cũng được vài cành khô.', 'The honing took longer than expected, but it yielded a few dry branches.', { stone: 1 }, { items: { wood: [1, 2] }, stats: { en: -6 } })],
      { need: { items: { stone: 1 }, anyOf: ['knife', 'axe', 'machete'] } }),
     op('Nhặt cành khô bằng tay', 'Gather dry sticks by hand', [
      o(3, '{Who} nhặt được ít củi nhỏ.', '{Who} collected a little kindling.', { items: { wood: [1, 2] }, stats: { en: -4 } }),
      o(1, 'Cành nào cũng ẩm, {who} chẳng gom được gì.', 'Every branch was damp and {who} gathered nothing.', { stats: { en: -4 } })])]);

  ev('b_scrap_vines', { loc: ['jungle', 'swamp'], act: ['mat', 'explore'] },
    'Dây leo phủ dày lên một thân cây đổ, chằng chịt và dai như thừng. Bẻ bằng tay thì chỉ gãy từng đoạn ngắn.',
    'Vines lay thick over a fallen trunk, knotted and tough as cord. By hand they only snapped into short lengths.',
    [op('Dùng mảnh kim loại làm lưỡi cắt', 'Cut with a scrap-metal blade', [
      P(3, '{Who} chặt đứt những đoạn dài và cuộn lại thành sợi thừng thô.', '{Who} cut long lengths and coiled them into a rough rope.', { scrap: 2 }, { items: { rope: [1, 2], fiber: [2, 3] }, stats: { en: -6 } }),
      P(1, 'Lưỡi kim loại gãy giữa chừng, nhưng cũng đủ cắt được ít sợi.', 'The metal blade snapped midway, but it cut a few strands.', { scrap: 2 }, { items: { fiber: [2, 3] }, stats: { en: -6 } })],
      { need: N({ scrap: 2 }) }),
     op('Bẻ và xé bằng tay', 'Tear them by hand', [
      o(3, '{Who} xé được vài nắm sợi ngắn.', '{Who} tore loose a few handfuls of short fibre.', { items: { fiber: [1, 3] }, stats: { en: -8 } }),
      o(1, 'Dây leo cứa rát lòng bàn tay {who}.', 'The vines burned across {whose} palms.', { items: { fiber: 1 }, stats: { hp: -4, en: -6 } })])]);

  ev('b_scrap_timber', { loc: ['jungle', 'swamp', 'snow'], act: ['mat'], minDay: 2 },
    'Một thân cây gỗ cứng đã chết đứng, khô và thẳng, nhưng vỏ cứng đến mức đá không đập nổi.',
    'A hardwood tree stood dead and dry and straight, but its bark was too hard for a thrown stone.',
    [op('Đẽo bằng thanh kim loại', 'Hew it with a metal strip', [
      P(3, 'Mảnh kim loại làm việc như rìu thô. {Who} hạ được một đoạn gỗ lớn.', 'The metal strip worked like a crude axe. {Who} brought down a heavy length of timber.', { scrap: 2 }, { items: { wood: [3, 5] }, stats: { en: -10 } }),
      P(1, 'Gỗ cứng làm cong lưỡi kim loại, {who} chỉ lấy được vài khúc.', 'The hard wood bent the metal and {who} got only a few billets.', { scrap: 2 }, { items: { wood: [1, 2] }, stats: { en: -8 } })],
      { need: N({ scrap: 2 }) }),
     op('Nhặt cành rơi quanh gốc', 'Collect fallen branches at the foot', [
      o(1, '{Who} gom được một ít cành khô quanh gốc.', '{Who} gathered a few dry limbs around the base.', { items: { wood: [1, 2] }, stats: { en: -4 } })])]);

  ev('b_pry_log', { loc: ['island', 'swamp', 'jungle'], act: ['mat', 'explore'] },
    'Một khúc gỗ to bị kẹt giữa hai tảng đá. Sức một người không đủ để lay nó.',
    'A big log lay wedged between two boulders. One person did not have the strength to shift it.',
    [op('Dùng thanh kim loại làm đòn bẩy', 'Use a scrap bar as a lever', [
      P(3, 'Khúc gỗ nhúc nhích, trượt ra, và {who} xẻ được cả một đống gỗ tốt.', 'The log stirred, rolled free, and {who} split a good stack of timber from it.', { scrap: 2 }, { items: { wood: [4, 5] }, stats: { en: -10 } }),
      P(1, 'Thanh kim loại cong vẹo, nhưng khúc gỗ cũng chịu rời chỗ.', 'The bar bent, but the log did give way.', { scrap: 2 }, { items: { wood: [2, 3] }, stats: { en: -9 } })],
      { need: N({ scrap: 2 }) }),
     op('Đào đất quanh khúc gỗ', 'Dig the ground away around it', [
      o(2, 'Sau một hồi đào bới, {who} cạy ra được vài thanh gỗ rời.', 'After much digging {who} pried out a couple of loose planks.', { items: { wood: [1, 2] }, stats: { en: -12 } }),
      o(2, 'Khúc gỗ không nhúc nhích, {who} bỏ cuộc.', 'The log would not move and {who} gave up.', { stats: { en: -12, mo: -3 } })])]);

  ev('b_wanderer_stone', { loc: ['desert', 'canyon', 'ruins'], minDay: 2, time: 'day' },
    'Một người lạ dắt chiếc xe cút kít lọc cọc đi ngang, đầy dây thừng và sợi vải. Ông nhìn đống đá của bạn rồi gật đầu.',
    'A stranger pushed a rattling handcart past, loaded with rope and fibre bundles. He glanced at the stones in the camp and nodded.',
    [op('Đổi đá lấy dây', 'Trade stones for rope', [
      P(3, 'Ông đếm đá rồi đưa lại dây thừng và một bó sợi. Hai bên không nói thêm lời nào.', 'He counted the stones and handed over rope and a bundle of fibre. Neither said more.', { stone: 3 }, { items: { rope: 2, fiber: 2 } }),
      P(1, 'Ông chỉ chịu đổi một nửa, nhưng cuộn dây vẫn còn tốt.', 'He would trade only half as much, but the rope was good.', { stone: 3 }, { items: { rope: 1, fiber: 2 } })],
      { need: N({ stone: 3 }) }),
     op('Hỏi thăm đường', 'Ask about the way', [
      o(2, 'Ông chỉ cho {who} một lối có nhiều bóng râm, rồi đi tiếp.', 'He pointed {who} to a route with some shade and went on.', { stats: { mo: 3 } }),
      o(2, 'Ông chỉ lắc đầu và đẩy xe đi.', 'He only shook his head and pushed the cart on.', {})])]);

  ev('b_wanderer_scrap', { loc: ['ruins', 'cave', 'swamp'], minDay: 3 },
    'Một người đàn ông gầy gò ngồi dựa tường, quanh chân là những cuộn dây buộc lại cẩn thận. Ông nhìn vào túi bạn, dừng lại ở chỗ có kim loại.',
    'A thin man sat against a wall with neatly tied coils of rope at his feet. He looked at your bag and stopped at the metal.',
    [op('Đổi kim loại vụn lấy dây', 'Trade scrap for rope', [
      P(3, 'Ông gật, cân thử vài mảnh, rồi trao cho {who} một cuộn dây và ít sợi.', 'He nodded, weighed a few pieces, and passed {who} a coil of rope and some fibre.', { scrap: 3 }, { items: { rope: 2, fiber: 3 } }),
      P(1, 'Ông trả giá thấp, nhưng cuộn dây vẫn cầm được.', 'He offered less, but the coil was still worth taking.', { scrap: 3 }, { items: { rope: 1, fiber: 2 } })],
      { need: N({ scrap: 3 }) }),
     op('Nói chuyện vài câu', 'Talk for a while', [
      o(3, 'Họ trao nhau tin tức về những chỗ có nước. {Who} thấy bớt lẻ loi.', 'They swapped news of places with water. {Who} felt less alone.', { stats: { mo: 4 } }),
      o(1, 'Ông ta chẳng nói gì mà chỉ nhìn {who} đi.', 'He said nothing and just watched {who} leave.', { stats: { mo: -2 } })])]);

  ev('b_collapsed_hut', { act: ['explore', 'mat'], minDay: 2 },
    'Một túp lều bỏ hoang đã sập nửa. Mái và xà ngang đè lên nhau, nhưng cột chính vẫn còn đứng.',
    'An abandoned hut had half collapsed. Roof and crossbeams lay on top of each other, but the main post still stood.',
    [op('Chống xà bằng đá rồi gỡ gỗ', 'Prop the beams with stones, then strip it', [
      P(3, 'Chống vững rồi, {who} gỡ ra được một đống gỗ và dây buộc.', 'With the beams propped, {who} stripped out a pile of timber and lashings.', { stone: 2 }, { items: { wood: [3, 5], rope: 1 }, stats: { en: -9 } }),
      P(1, 'Gỗ phần lớn đã mục, nhưng cũng lấy được vài tấm.', 'Most of the wood had rotted, but a few boards came free.', { stone: 2 }, { items: { wood: [1, 2] }, stats: { en: -8 } })],
      { need: N({ stone: 2 }) }),
     op('Chui vào gỡ nhanh', 'Duck in and strip it fast', [
      o(3, '{Who} kéo ra được vài tấm ván rồi lùi ra.', '{Who} dragged out a few boards and backed out.', { items: { wood: [1, 3] }, stats: { en: -7 } }),
      o(2, 'Xà ngang trượt xuống đè lên lưng {who} một cú.', 'A crossbeam slid and struck {whose} back.', { items: { wood: 1 }, stats: { hp: -9 } })], { risk: true, hint: T('mái có thể sập thêm', 'the roof may shift further') })]);

  ev('b_stone_net_anchor', { loc: ['swamp', 'island'], act: ['food'] },
    'Nước đục và chảy chậm. Dưới mặt nước có những bóng cá lớn đang ngoi lên rồi chìm xuống.',
    'The water was murky and slow. Under the surface big fish rose and sank again.',
    [op('Buộc đá làm chì cho dây câu', 'Tie stones on as sinkers', [
      P(3, 'Đá kéo mồi xuống sâu. {Who} kéo lên những con cá nặng tay.', 'The stones carried the bait down deep. {Who} hauled up heavy fish.', { stone: 2 }, { items: { fish: [3, 4] }, stats: { en: -5 } }),
      P(1, 'Dây bị đá kéo đứt, nhưng {who} vẫn được một con.', 'The weight snapped the line, but {who} still landed one.', { stone: 2 }, { items: { fish: 1, fiber: -1 } })],
      { need: { items: { stone: 2, fiber: 1 } } }),
     op('Câu nông ven bờ', 'Fish the shallows', [
      o(3, '{Who} câu được một hai con cá nhỏ.', '{Who} caught a small fish or two.', { items: { fish: [1, 2] }, stats: { en: -4 } }),
      o(2, 'Chẳng con nào cắn câu.', 'Nothing took the bait.', { stats: { en: -4 } })])]);

  ev('b_stone_dam', { loc: ['jungle', 'swamp', 'canyon'], act: ['water'] },
    'Một dòng suối nhỏ chảy xiết qua khe đá. Nước trong, nhưng mỗi lần múc chỉ được nửa chai.',
    'A small stream ran fast through a rock cleft. The water was clear, but each dip filled only half a bottle.',
    [op('Xếp đá chắn tạo vũng nước', 'Pile stones to make a pool', [
      P(3, 'Dòng nước dồn lại thành vũng sâu và lắng trong. {Who} múc được thoải mái.', 'The flow pooled deep and settled clear. {Who} filled up easily.', { stone: 4 }, { items: { water: [4, 5] }, stats: { en: -7 } }),
      P(1, 'Vũng nước rò ở một bên, nhưng vẫn đủ lấy đầy vài chai.', 'The pool leaked at one side, but still filled a few bottles.', { stone: 4 }, { items: { water: [2, 3] }, stats: { en: -7 } })],
      { need: N({ stone: 4 }) }),
     op('Múc từng ít một', 'Dip a little at a time', [
      o(3, '{Who} kiên nhẫn múc được hai chai nước.', '{Who} dipped patiently and filled two bottles.', { items: { water: [1, 2] }, stats: { en: -6 } }),
      o(1, '{Who} trượt chân xuống suối và ướt hết người.', '{Who} slipped into the stream and got soaked through.', { items: { water: 1 }, stats: { en: -8, mo: -3 } })])]);

  ev('b_stone_windbreak', { loc: ['snow', 'canyon', 'desert'], time: 'night', act: ['rest', 'sleep'] },
    'Gió thổi thốc qua chỗ trú, mang theo hơi lạnh buốt. Đống lửa nhỏ cháy lập lòe và chực tắt.',
    'Wind cut through the shelter and brought a biting cold. The little fire flickered and threatened to die.',
    [op('Xếp vòng đá quanh lửa', 'Ring the fire with stones', [
      P(3, 'Vòng đá chắn gió và giữ nhiệt. Ngọn lửa cháy đều, cả nhóm ngủ yên hơn.', 'The ring broke the wind and held heat. The fire burned steadily and everyone slept better.', { stone: 3 }, { stats: { hp: 4, mo: 4, en: 3 } }),
      P(1, 'Đá nóng lên và tỏa hơi ấm đến tận sáng.', 'The stones warmed through and gave heat until dawn.', { stone: 3 }, { stats: { hp: 3, en: 4 } })],
      { need: N({ stone: 3 }) }),
     op('Co người sát đống lửa', 'Huddle close to the flames', [
      o(3, '{Who} chịu lạnh suốt đêm, mệt nhưng không sao.', '{Who} endured the cold all night, tired but unharmed.', { stats: { en: -8, mo: -2 } }),
      o(1, 'Gió quật mạnh làm lửa tắt, {who} run rẩy đến sáng.', 'A gust killed the fire and {who} shivered until morning.', { stats: { hp: -6, en: -8 } })])]);

  ev('b_roof_patch', { loc: ['ruins', 'jungle', 'island'], weather: ['rain'], act: ['rest', 'sleep', 'build'] },
    'Mưa rỉ qua một chỗ thủng trên mái, nhỏ từng giọt xuống chăn ngủ. Chỗ thủng chỉ bằng bàn tay.',
    'Rain seeped through a hole in the roof and dripped onto the bedding. The hole was only a hand wide.',
    [op('Vá bằng tấm kim loại và vải', 'Patch it with scrap and cloth', [
      P(3, 'Tấm kim loại chèn vải ở mép kín khít. Chỗ ngủ khô ráo lại.', 'A metal sheet with cloth packed at the edge sealed the hole. The bedding stayed dry.', { scrap: 2, cloth: 1 }, { stats: { mo: 5, en: 3 } }),
      P(1, 'Miếng vá giữ được, nhưng nước vẫn rỉ ở một góc.', 'The patch held, though water still seeped at one corner.', { scrap: 2, cloth: 1 }, { stats: { mo: 2 } })],
      { need: N({ scrap: 2, cloth: 1 }) }),
     op('Đặt cái bát hứng nước', 'Set a bowl under the drip', [
      o(3, 'Nước mưa hứng được lại thành nước uống.', 'The drip became a little drinking water.', { items: { water: 1 }, stats: { mo: -2 } }),
      o(1, 'Tiếng nước nhỏ giọt làm {who} khó ngủ cả đêm.', 'The sound of dripping kept {who} awake all night.', { stats: { en: -8, mo: -3 } })])]);

  ev('b_cloth_filter', { loc: ['desert', 'swamp', 'island'], act: ['water'] },
    'Nguồn nước ở đây đục ngầu, có váng cặn và mùi bùn. Uống thẳng thì sẽ đau bụng.',
    'The water here was thick with silt and smelled of mud. Drinking it straight would mean a sick stomach.',
    [op('Lọc qua vải và sỏi', 'Strain it through cloth and gravel', [
      P(3, 'Qua nhiều lượt lọc, nước trong dần. {Who} đổ đầy các chai.', 'After several passes the water ran clearer. {Who} filled the bottles.', { cloth: 2, stone: 1 }, { items: { water: [3, 4] }, stats: { en: -5 } }),
      P(1, 'Nước vẫn hơi đục, nhưng uống được.', 'The water stayed a little cloudy, but it was drinkable.', { cloth: 2, stone: 1 }, { items: { water: 2 } })],
      { need: N({ cloth: 2, stone: 1 }) }),
     op('Chắt phần nước ở trên', 'Skim off the top and drink', [
      o(3, 'Phần nước trên cùng tạm uống được, nhưng không nhiều.', 'The top layer was passable, but there was not much.', { items: { water: 1 } }),
      o(2, 'Nước vẫn làm {who} đau quặn bụng.', 'The water still turned {whose} stomach.', { items: { water: 1 }, stats: { hp: -6, en: -5 } })], { risk: true, hint: T('nước bẩn có thể gây bệnh', 'dirty water may make you sick') })]);

  ev('b_cloth_cord', { act: ['mat', 'build', 'craft'], minDay: 2 },
    'Vải vụn nằm nhàn rỗi trong túi, còn chỗ buộc tạm thì đang lỏng lẻo và có thể đứt bất cứ lúc nào.',
    'Spare cloth lay idle in the bag, while a makeshift lashing held loose and might part at any moment.',
    [op('Xé vải và bện thành dây', 'Tear the cloth and braid it into cord', [
      P(3, 'Những dải vải bện chặt thành một đoạn dây chắc tay.', 'Strips of cloth braided tight into a length of sturdy cord.', { cloth: 2 }, { items: { rope: [1, 2] }, stats: { en: -4 } }),
      P(1, 'Dây bện xong hơi mỏng, nhưng vẫn dùng được.', 'The braid came out thin, but usable.', { cloth: 2 }, { items: { rope: 1 }, stats: { en: -4 } })],
      { need: N({ cloth: 2 }) }),
     op('Buộc lại bằng dây cỏ', 'Re-tie it with grass', [
      o(3, 'Chỗ buộc chặt hơn một chút.', 'The lashing held a bit better.', { stats: { en: -2 } }),
      o(1, 'Dây cỏ tuột ngay khi {who} vừa buộc xong.', 'The grass cord slipped as soon as {who} finished.', {})])]);

  ev('b_snare_wire', { loc: ['jungle', 'swamp', 'canyon'], act: ['food'] },
    'Dấu chân thú nhỏ chạy dọc một lối mòn hẹp, thẳng từ bụi rậm ra mép nước.',
    'Small animal tracks ran along a narrow trail, straight from the thicket to the water.',
    [op('Uốn kim loại làm bẫy thòng lọng', 'Bend scrap into a snare', [
      P(3, 'Bẫy kim loại bắt được một con thú nhỏ trước khi trời tối.', 'The metal snare caught a small animal before dark.', { scrap: 2 }, { items: { meat: [2, 3] }, stats: { en: -5 } }),
      P(1, 'Bẫy được đặt ổn, nhưng không thú nào qua đó.', 'The snare was set well, but nothing came by.', { scrap: 2 }, { stats: { en: -5 } })],
      { need: N({ scrap: 2 }) }),
     op('Rình ở lối mòn', 'Wait in ambush on the trail', [
      o(2, '{Who} chờ lâu, rồi chộp được một con chuột nước.', '{Who} waited long, then grabbed a water rat.', { items: { meat: 1 }, stats: { en: -9 } }),
      o(3, 'Chờ cả buổi mà chẳng có gì xuất hiện.', 'A whole session of waiting brought nothing.', { stats: { en: -9, mo: -2 } })])]);

  ev('b_beat_reeds', { loc: ['swamp', 'island', 'jungle'], act: ['mat'] },
    'Lau sậy mọc dày bên mép nước, thân dài và mềm. Thân sậy còn xanh, xơ bên trong chưa tách ra.',
    'Reeds grew thick at the water edge, long and soft. They were still green and the fibres inside had not come apart.',
    [op('Đập sậy trên phiến đá phẳng', 'Beat the reeds on a flat stone', [
      P(3, 'Sau nhiều lần đập, xơ sậy tách ra thành từng búi mềm.', 'After repeated blows the reed fibres separated into soft hanks.', { stone: 2 }, { items: { fiber: [3, 5] }, stats: { en: -7 } }),
      P(1, 'Phiến đá nứt đôi, nhưng {who} vẫn thu được kha khá sợi.', 'The slab cracked in two, but {who} still got a fair amount of fibre.', { stone: 2 }, { items: { fiber: [2, 3] }, stats: { en: -7 } })],
      { need: N({ stone: 2 }) }),
     op('Vuốt xơ bằng móng tay', 'Strip the fibre by hand', [
      o(3, '{Who} tước được vài nắm sợi, ngón tay đau rát.', '{Who} stripped a few handfuls, fingertips sore.', { items: { fiber: [1, 2] }, stats: { en: -8 } }),
      o(1, 'Mép sậy sắc cứa vào tay {who}.', 'A sharp reed edge sliced across {whose} hand.', { items: { fiber: 1 }, stats: { hp: -4, en: -6 } })])]);

  ev('b_wedge_log', { act: ['mat', 'build'], minDay: 2 },
    'Một thân cây đổ nằm ngay lối đi, quá dày để bẻ và quá nặng để lôi. Thớ gỗ đã bắt đầu nứt dọc.',
    'A fallen trunk lay across the path, too thick to snap and too heavy to drag. The grain had already begun to split lengthwise.',
    [op('Đóng nêm đá để tách gỗ', 'Drive stone wedges to split it', [
      P(3, 'Những nhát đập đều tay làm thân cây nứt toác. {Who} có thêm cả đống thanh gỗ.', 'Steady blows split the trunk open. {Who} had a stack of planks.', { stone: 2 }, { items: { wood: [3, 4] }, stats: { en: -9 } }),
      P(1, 'Nêm đá văng ra, nhưng thân cây vẫn bung ra được vài thanh.', 'A wedge popped loose, but a few planks still came away.', { stone: 2 }, { items: { wood: 2 }, stats: { en: -9 } })],
      { need: N({ stone: 2 }) }),
     op('Bẻ những nhánh còn lại', 'Snap the remaining branches', [
      o(3, '{Who} bẻ được vài nhánh khô.', '{Who} snapped off a few dry limbs.', { items: { wood: [1, 2] }, stats: { en: -6 } }),
      o(1, 'Nhánh bật lại, quất vào mặt {who}.', 'A limb whipped back across {whose} face.', { items: { wood: 1 }, stats: { hp: -4, en: -5 } })])]);

  ev('b_stone_causeway', { loc: ['swamp'], act: ['explore', 'mat'] },
    'Bờ bên kia có một đám cây khô đứng sát nhau, nhưng giữa đó và {who} là vạt bùn lún sâu đến đầu gối.',
    'On the far side stood a cluster of dry trees, but between them and {who} lay a stretch of mud knee-deep.',
    [op('Lát đá thành lối đi', 'Lay stones as a causeway', [
      P(3, 'Từng viên đá được thả xuống. {Who} bước qua khô chân và chặt được cả một bó gỗ.', 'Stone by stone the path went down. {Who} crossed dry-footed and cut a bundle of wood.', { stone: 3 }, { items: { wood: [3, 4] }, stats: { en: -7 } }),
      P(1, 'Một viên đá lún xuống bùn, nhưng {who} vẫn qua được và lấy ít củi.', 'One stone sank into the mud, but {who} still crossed and fetched some firewood.', { stone: 3 }, { items: { wood: 2 }, stats: { en: -8 } })],
      { need: N({ stone: 3 }) }),
     op('Lội qua bùn', 'Wade through the mud', [
      o(2, 'Bùn bám chặt chân. {Who} lấy được ít củi rồi lê về, kiệt sức.', 'The mud clung hard. {Who} fetched a little firewood and dragged back, spent.', { items: { wood: 2 }, stats: { en: -15 } }),
      o(2, 'Đến nửa đường {who} nản và quay lại, giày đầy bùn.', 'Halfway across {who} turned back with boots full of mud.', { stats: { en: -12, mo: -3 } })])]);

  ev('b_scrap_door', { loc: ['cave', 'ruins'], time: 'night', act: ['rest', 'sleep'], minDay: 2 },
    'Một lỗ hổng tối om mở ra sau chỗ ngủ. Từ đó vọng ra tiếng cào và hơi thở của một con vật.',
    'A black opening gaped behind the sleeping place. Scratching and an animal breathing came from within.',
    [op('Chắn lối bằng tấm kim loại', 'Block it with a scrap sheet', [
      P(3, 'Tấm kim loại khớp vào lỗ. Tiếng cào xa dần, và {who} ngủ được.', 'The sheet fitted the gap. The scratching faded, and {who} slept.', { scrap: 3 }, { stats: { mo: 5, en: 3 } }),
      P(1, 'Một cú húc làm tấm kim loại rung lên, nhưng nó giữ vững.', 'One shove made the sheet ring, but it held.', { scrap: 3 }, { stats: { mo: 1, en: -3 } })],
      { need: N({ scrap: 3 }) }),
     op('Ngồi canh bằng lửa', 'Sit guard by the fire', [
      o(3, '{Who} canh chừng đến sáng và không có gì ló ra.', '{Who} kept watch until dawn and nothing came out.', { stats: { en: -12, mo: -2 } }),
      o(1, 'Một con vật nhỏ xông ra cắn vào chân {who} rồi biến mất.', 'A small animal burst out, bit {whose} leg and vanished.', { stats: { hp: -9, en: -8 } })], { risk: true, hint: T('có thể bị cắn', 'you may be bitten') })]);

  ev('b_boil_stones', { act: ['water', 'rest'], minDay: 2 },
    'Nước kiếm được vẫn còn nhiều cặn và có mùi. Trong túi không có nồi, nhưng lửa vẫn còn than hồng.',
    'The water collected still carried grit and a smell. There was no pot in the bag, but the fire held red embers.',
    [op('Nung đá rồi thả vào nước', 'Heat stones and drop them into the water', [
      P(3, 'Những viên đá nóng làm nước sôi lăn tăn. Nước được lọc và đun, an toàn hơn nhiều.', 'The hot stones set the water simmering. Strained and heated, it was much safer.', { stone: 2 }, { items: { water: [2, 3] }, stats: { hp: 3, mo: 2 } }),
      P(1, 'Một viên đá nổ lách tách văng ra, nhưng nước vẫn sôi được.', 'One stone cracked and spat sparks, but the water still boiled.', { stone: 2 }, { items: { water: 2 } })],
      { need: N({ stone: 2 }) }),
     op('Uống tạm', 'Drink it as it is', [
      o(3, 'Nước hơi chát nhưng không sao.', 'The water tasted harsh but did no harm.', { items: { water: 1 } }),
      o(2, 'Bụng {who} quặn thắt suốt buổi.', 'The stomach of {who} cramped for the whole session.', { items: { water: 1 }, stats: { hp: -6, en: -6 } })], { risk: true, hint: T('có thể đau bụng', 'may cause stomach trouble') })]);

  ev('b_scrap_sled', { loc: ['snow'], act: ['mat'], minDay: 2 },
    'Gỗ khô nằm rải rác dưới triền dốc, nhưng tuyết sâu khiến mỗi lần vác về đều kiệt sức.',
    'Dry wood lay scattered down the slope, but deep snow made every carry home exhausting.',
    [op('Dùng tấm kim loại làm xe trượt', 'Use a metal sheet as a sled', [
      P(3, 'Tấm kim loại lướt êm trên mặt tuyết. {Who} kéo về cả một đống gỗ.', 'The sheet glided over the snow. {Who} dragged home a whole stack of wood.', { scrap: 2 }, { items: { wood: [4, 5] }, stats: { en: -8 } }),
      P(1, 'Xe trượt lật nghiêng giữa đường, mất vài thanh gỗ.', 'The sled tipped on the way and lost a few sticks.', { scrap: 2 }, { items: { wood: [2, 3] }, stats: { en: -9 } })],
      { need: N({ scrap: 2 }) }),
     op('Vác từng bó', 'Carry it bundle by bundle', [
      o(3, '{Who} vác được hai bó gỗ nhỏ, người rã rời.', '{Who} carried two small bundles, worn out.', { items: { wood: 2 }, stats: { en: -14 } }),
      o(1, 'Tuyết sụt dưới chân làm {who} ngã sấp.', 'The snow gave way and {who} fell face first.', { items: { wood: 1 }, stats: { hp: -5, en: -12 } })])]);

  ev('b_deadfall', { loc: ['canyon', 'desert', 'cave'], act: ['food'] },
    'Có một hốc đá nhỏ nơi thằn lằn và chuột đồng hay chui vào tránh nắng. Dấu phân vẫn còn mới.',
    'A small rock hollow was where lizards and field mice crept in out of the sun. The droppings were fresh.',
    [op('Dựng bẫy đá sập', 'Rig a stone deadfall', [
      P(3, 'Phiến đá chống bằng que rơi đúng lúc. Có thức ăn cho bữa tối.', 'The stone propped on a stick dropped at the right moment. There was food for supper.', { stone: 3 }, { items: { meat: [2, 3] }, stats: { en: -5 } }),
      P(1, 'Bẫy đã sập nhưng con mồi chạy thoát.', 'The trap fell, but the prey got away.', { stone: 3 }, { stats: { en: -5 } })],
      { need: N({ stone: 3 }) }),
     op('Nhét tay vào hốc bắt', 'Reach into the hollow', [
      o(2, '{Who} chộp được một con thằn lằn.', '{Who} grabbed a lizard.', { items: { meat: 1 }, stats: { en: -4 } }),
      o(2, 'Có thứ gì đó cắn vào ngón tay {who}.', 'Something bit {whose} finger.', { stats: { hp: -7 } })], { risk: true, hint: T('có thể bị cắn hoặc chích', 'you may be bitten or stung') })]);

  ev('b_stone_sling', { loc: ['jungle', 'island'], act: ['food'], time: 'day' },
    'Một đàn chim đậu kín trên cành cao, trong tầm mắt nhưng ngoài tầm với của tay ném.',
    'A flock of birds sat packed on a high branch, in sight but out of reach of a hand throw.',
    [op('Làm ná ném đá', 'Make a sling and throw stones', [
      P(3, 'Dây ná xoay vù vù. Một con chim rơi xuống cùng vài quả chín.', 'The sling whirred. A bird dropped, along with some ripe fruit.', { stone: 2, fiber: 1 }, { items: { meat: 1, fruit: [1, 2] }, stats: { en: -4 } }),
      P(2, 'Ná bắn lệch, cả đàn bay đi.', 'The shots went wide and the whole flock flew off.', { stone: 2, fiber: 1 }, { stats: { en: -5 } })],
      { need: { items: { stone: 2, fiber: 1 } } }),
     op('Rung cây cho chim bay', 'Shake the tree', [
      o(2, 'Chim bay đi, còn vài quả rơi xuống đất.', 'The birds flew off, and a little fruit fell.', { items: { fruit: [1, 2] }, stats: { en: -5 } }),
      o(2, 'Cành gãy rơi xuống vai {who}.', 'A snapped branch fell onto {whose} shoulder.', { items: { wood: 1 }, stats: { hp: -5 } })])]);

  ev('b_stone_cache', { loc: ['desert', 'canyon', 'ruins'], minDay: 3, time: 'night' },
    'Tiếng bước chân và tiếng thở trong đêm. Có kẻ đang rình đến lục lọi đồ để lại ngoài trời.',
    'Footsteps and breathing in the dark. Something was prowling for whatever lay unguarded in the open.',
    [op('Chôn đồ dưới đống đá', 'Bury the gear under a stone pile', [
      P(3, 'Đồ đạc được giấu dưới đá. Kẻ lạ đi qua rồi đi mất, không lấy gì.', 'The gear lay hidden under stones. The visitor passed through and left with nothing.', { stone: 2 }, { stats: { mo: 4 } }),
      P(1, 'Kẻ lạ lục được một chỗ nhưng bỏ đi vì quá tốn công bới.', 'The visitor found one corner but left; digging was too much work.', { stone: 2 }, { stats: { mo: -2 } })],
      { need: N({ stone: 2 }) }),
     op('Ôm đồ nằm im', 'Lie still holding the gear', [
      o(2, 'Tiếng động dần xa. {Who} không dám ngủ nữa.', 'The noise faded. {Who} did not dare sleep again.', { stats: { en: -10 } }),
      o(2, 'Kẻ lạ giật mất một túi thức ăn rồi biến mất.', 'The visitor snatched a bag of food and vanished.', { stats: { mo: -7 } })])]);

  ev('b_pulley', { loc: ['ruins', 'cave', 'canyon'], act: ['explore'], minDay: 3 },
    'Một chiếc hòm nằm trên gờ đá cao, cách mặt đất vài sải tay. Nó nặng quá để một mình leo lên kéo xuống.',
    'A crate sat on a high ledge several arm-lengths up. It was too heavy to climb to and drag down alone.',
    [op('Gia cố ròng rọc bằng kim loại', 'Rig a scrap-metal pulley', [
      P(3, 'Ròng rọc kêu kèn kẹt nhưng hạ được chiếc hòm xuống. Bên trong có đồ hộp và dây.', 'The pulley squealed but lowered the crate. Inside were cans and rope.', { scrap: 2, rope: 1 }, { items: { cannedfood: [2, 3], rope: 2 }, stats: { en: -6 } }),
      P(1, 'Chiếc hòm rơi nửa chừng và nứt toác, chỉ còn vài hộp lành lặn.', 'The crate dropped halfway and split, leaving a few cans intact.', { scrap: 2, rope: 1 }, { items: { cannedfood: 1 }, stats: { en: -6 } })],
      { need: { items: { scrap: 2, rope: 1 } } }),
     op('Leo lên nhìn thử', 'Climb up and look', [
      o(2, '{Who} leo lên, hé nắp thấy vài hộp đồ, và mang được một hộp xuống.', '{Who} climbed, lifted the lid, and carried one can down.', { items: { cannedfood: 1 }, stats: { en: -10 } }),
      o(2, 'Tay {who} trượt khỏi gờ đá khi leo xuống.', 'The hand of {who} slipped off the ledge on the way down.', { stats: { hp: -9, en: -8 } })], { risk: true, hint: T('có thể ngã', 'a fall is possible') })]);

  ev('b_floorboards', { loc: ['ruins'], act: ['mat', 'explore'] },
    'Sàn gỗ của một căn phòng bỏ hoang đã bong lên ở nhiều chỗ. Dưới lớp ván còn có những thanh dầm khô ráo.',
    'The wooden floor of an abandoned room had lifted in many places. Dry joists lay beneath the boards.',
    [op('Cạy ván bằng thanh kim loại', 'Pry boards up with a scrap bar', [
      P(3, 'Thanh kim loại lách vào kẽ hở. {Who} cạy lên cả chục tấm ván và vài đoạn dây điện bọc.', 'The bar slipped into the gaps. {Who} pried up a dozen boards and some lengths of covered cable.', { scrap: 1 }, { items: { wood: [3, 5], rope: 1 }, stats: { en: -8 } }),
      P(1, 'Thanh kim loại kẹt cứng và cong đi, nhưng vẫn lấy được ít ván.', 'The bar jammed and bent, but a few boards came loose.', { scrap: 1 }, { items: { wood: [1, 2] }, stats: { en: -8 } })],
      { need: N({ scrap: 1 }) }),
     op('Kéo ván bằng tay không', 'Pull the boards by hand', [
      o(3, 'Chỉ vài tấm ván lỏng chịu rời ra.', 'Only a few loose boards came away.', { items: { wood: [1, 2] }, stats: { en: -7 } }),
      o(1, 'Một chiếc đinh gỉ đâm vào lòng bàn tay {who}.', 'A rusted nail went into {whose} palm.', { items: { wood: 1 }, stats: { hp: -6 } })])]);

  ev('b_stone_ballast', { loc: ['island', 'swamp'], act: ['explore', 'mat'], weather: ['storm', 'rain', 'fog'] },
    'Một tấm lưới và vài mét dây trôi lềnh bềnh ngoài xa, vướng vào cọc gỗ. Sóng đẩy nó ra rồi lại kéo vào.',
    'A net and several metres of line bobbed offshore, snagged on a stake. The waves pushed it out and pulled it back.',
    [op('Buộc đá làm neo ném móc kéo vào', 'Tie a stone to a line and throw a hook', [
      P(3, 'Hòn đá vắt qua dây. {Who} kéo được cả mớ về bờ, vẫn còn dùng được.', 'The stone cast across the line. {Who} hauled the lot ashore, still usable.', { stone: 2 }, { items: { rope: [1, 2], fiber: 2 }, stats: { en: -6 } }),
      P(1, 'Cú ném trượt hai lần, lần thứ ba mới móc được một đoạn dây.', 'Two throws missed; the third hooked a length of line.', { stone: 2 }, { items: { rope: 1 }, stats: { en: -8 } })],
      { need: { items: { stone: 2 } } }),
     op('Lội ra gỡ', 'Wade out to free it', [
      o(2, '{Who} gỡ được một đoạn dây và vài mảnh lưới.', '{Who} freed a length of line and a few scraps of netting.', { items: { rope: 1, fiber: 1 }, stats: { en: -9 } }),
      o(2, 'Sóng đánh {who} ngã xuống, lạnh buốt cả người.', 'A wave knocked {who} down, chilled to the bone.', { stats: { hp: -6, en: -10 } })], { risk: true, hint: T('sóng mạnh, có thể ngã', 'strong waves, a fall is possible') })]);

  /* ================= B. WOOD, FIBRE AND ROPE FINDS ================= */

  ev('b_driftwood_after_storm', { loc: ['island'], act: ['mat', 'explore'], minDay: 2 },
    'Sau cơn bão, bờ biển phủ đầy gỗ trôi dạt. Cành, ván, cả những khúc cây nguyên vẹn còn ướt đẫm.',
    'After the storm the shore lay buried in driftwood. Branches, planks and whole logs, all soaked through.',
    [op('Gom những khúc tốt nhất', 'Gather the best pieces', [
      o(4, '{Who} kéo được một đống gỗ lên chỗ khô để phơi.', '{Who} dragged a pile of timber up to dry ground.', { items: { wood: [3, 5] }, stats: { en: -9 } }),
      o(1, 'Một khúc gỗ lăn đè lên chân {who}.', 'A log rolled onto {whose} foot.', { items: { wood: 2 }, stats: { hp: -6, en: -8 } })]),
     op('Chỉ nhặt cành nhỏ', 'Take only small branches', [
      o(1, '{Who} nhặt được ít củi, nhẹ nhàng không mệt.', '{Who} picked up some kindling without much effort.', { items: { wood: [1, 2] }, stats: { en: -3 } })])]);

  ev('b_windfall_tree', { loc: ['jungle'], act: ['mat', 'explore'] },
    'Một cây lớn vừa đổ xuống sau trận gió, rễ bật lên khỏi nền đất ẩm. Thân cây còn xanh và dài.',
    'A large tree had just come down in the wind, roots torn from the damp ground. The trunk was long and still green.',
    [op('Chặt cành và xẻ thân', 'Cut the limbs and split the trunk', [
      o(4, '{Who} chặt được nhiều gỗ tốt và một ít vỏ cây để bện.', '{Who} cut plenty of good wood and some bark for weaving.', { items: { wood: [3, 5], fiber: [1, 2] }, stats: { en: -11 } }),
      o(1, 'Cành lớn bật trở lại, đập vào vai {who}.', 'A big limb sprang back and struck {whose} shoulder.', { items: { wood: 2 }, stats: { hp: -8, en: -9 } })], { need: { anyOf: ['axe', 'machete', 'knife'] } }),
     op('Bẻ những cành mảnh', 'Snap the thin branches', [
      o(1, '{Who} bẻ được vài cành gọn nhẹ.', '{Who} snapped a few light branches.', { items: { wood: [1, 2] }, stats: { en: -5 } })])]);

  ev('b_swamp_reedbed', { loc: ['swamp'], act: ['mat'], time: 'day' },
    'Một bãi lau sậy cao quá đầu người trải dài trong nắng. Thân sậy khô, dẻo và dễ tước.',
    'A reed bed taller than a person stretched out in the sun. The stalks were dry, supple and easy to strip.',
    [op('Cắt một bó thật lớn', 'Cut a big bundle', [
      o(4, '{Who} ôm về một bó sậy lớn, đủ để bện nhiều lần.', '{Who} carried back a big bundle of reeds, enough for plenty of weaving.', { items: { fiber: [3, 5] }, stats: { en: -8 } }),
      o(1, 'Muỗi bay thành đám, đốt {who} khắp cả cổ và tay.', 'Mosquitoes rose in clouds and bit {who} all over neck and arms.', { items: { fiber: 2 }, stats: { hp: -4, mo: -4 } })]),
     SKIP('Để yên bãi sậy', 'Leave the reed bed', '{Who} không thấy cần thiết lúc này.', '{Who} saw no need for it just then.')]);

  ev('b_wrecked_rigging', { loc: ['island'], act: ['explore'], minDay: 2 },
    'Cột buồm của một chiếc thuyền gãy nằm nửa chìm ở mép nước, dây neo và dây buồm vẫn còn quấn quanh.',
    'The broken mast of a boat lay half sunk at the water line, its stays and sheets still wrapped around it.',
    [op('Gỡ dây buồm ra', 'Untangle the rigging', [
      o(4, '{Who} gỡ được những đoạn dây thừng còn chắc, một ít vải buồm nữa.', '{Who} freed several sound lengths of rope and some sailcloth.', { items: { rope: [2, 3], cloth: 1 }, stats: { en: -9 } }),
      o(1, 'Nước kéo mạnh làm {who} ngã sóng soài, rách cả lớp vải.', 'The water pulled hard and {who} went sprawling, tearing the cloth.', { items: { rope: 1 }, stats: { hp: -5, en: -9 } })]),
     SKIP('Bỏ mặc cột buồm', 'Leave the mast', '{Who} quay đi.', '{Who} turned away.')]);

  ev('b_old_fence', { loc: ['desert', 'canyon', 'ruins'], act: ['mat', 'explore'], minDay: 2 },
    'Một hàng rào gỗ cũ chạy dọc theo con đường đã bị lãng quên. Gỗ khô và bạc màu, nhưng cọc vẫn còn chắc.',
    'An old wooden fence ran beside a forgotten road. The wood was dry and silvered, but the posts still held.',
    [op('Tháo từng thanh', 'Pull it apart rail by rail', [
      o(4, '{Who} gỡ được cả chục thanh gỗ và vài đoạn dây thép buộc.', '{Who} pulled a dozen rails and a few lengths of binding wire.', { items: { wood: [3, 4], wire: 1 }, stats: { en: -9 } }),
      o(1, 'Một mảnh dằm đâm vào tay {who}.', 'A splinter drove into {whose} hand.', { items: { wood: 2 }, stats: { hp: -3, en: -8 } })]),
     SKIP('Đi qua hàng rào', 'Walk past the fence', '{Who} đi tiếp.', '{Who} carried on.')]);

  ev('b_bark_strips', { loc: ['jungle', 'swamp'], act: ['mat'], time: 'day' },
    'Một loại cây có vỏ dày bong thành từng dải dài, dai và mềm khi bẻ cong.',
    'A tree with thick bark was peeling in long strips, tough and supple when bent.',
    [op('Bóc những dải vỏ dài', 'Peel long strips of bark', [
      o(4, '{Who} bóc được cả một bó vỏ cây, đem về xé thành sợi.', '{Who} peeled a bundle of bark to shred into fibre.', { items: { fiber: [2, 4] }, stats: { en: -6 } }),
      o(1, 'Nhựa cây bắn lên tay {who}, rát và ngứa.', 'Sap splashed onto {whose} hand, stinging and itchy.', { items: { fiber: 2 }, stats: { hp: -3 } })]),
     SKIP('Không đụng vào', 'Leave the tree alone', '{Who} để cây yên.', '{Who} left the tree be.')]);

  ev('b_net_washed', { loc: ['island', 'swamp'], act: ['explore', 'food'], minDay: 2 },
    'Một tấm lưới đánh cá trôi dạt vào bờ, rối tung với rong rêu. Có vài con cá chết nằm trong mắt lưới.',
    'A fishing net had washed ashore, tangled in weed. A few dead fish lay in its mesh.',
    [op('Gỡ lưới cho nguyên vẹn', 'Untangle it whole', [
      P(2, '{Who} gỡ được lưới gần như nguyên vẹn, còn lấy được vài sợi dây.', '{Who} freed the net nearly whole and took a few cords too.', {}, { items: { net: 1, rope: 1 }, stats: { en: -9 } }),
      P(2, 'Lưới rách nhiều chỗ, chỉ gỡ được dây và sợi.', 'The net was torn in many places; only line and fibre could be saved.', {}, { items: { rope: 1, fiber: 3 }, stats: { en: -8 } })]),
     op('Chỉ lấy cá chết', 'Take only the dead fish', [
      o(2, 'Có hai con cá còn ăn được.', 'Two of the fish were still edible.', { items: { fish: 2 } }),
      o(2, 'Cá đã ươn, {who} bỏ đi.', 'The fish were spoiled and {who} left them.', {})])]);

  ev('b_dry_scrub', { loc: ['desert'], act: ['mat', 'explore'] },
    'Bụi gai khô mọc từng cụm trên nền cát nóng. Cành cứng và nhiều sợi bên trong thân.',
    'Dry thorn scrub grew in clumps on the hot sand. The branches were hard and the stems full of fibre.',
    [op('Cắt những cành khô nhất', 'Cut the driest branches', [
      o(4, '{Who} gom được củi và một nắm sợi từ vỏ cây.', '{Who} gathered firewood and a handful of fibre from the stems.', { items: { wood: [2, 3], fiber: [1, 2] }, stats: { en: -9 } }),
      o(1, 'Gai nhọn đâm xuyên găng, {who} chảy máu ở ngón tay.', 'Thorns went through, and {who} bled from the fingers.', { items: { wood: 1 }, stats: { hp: -5, en: -7 } })]),
     SKIP('Tìm bóng râm', 'Find some shade', '{Who} nghỉ một lát dưới bóng đá.', '{Who} rested a while in the shade of a rock.')]);

  ev('b_snow_pines', { loc: ['snow'], act: ['mat'], minDay: 2 },
    'Một rặng thông thấp bị bão tuyết làm gãy cành. Cành nằm la liệt trên nền trắng, nhựa còn đọng trên mặt cắt.',
    'A stand of low pines had lost limbs to a blizzard. Branches lay scattered on the white, resin still beading at the breaks.',
    [op('Kéo cành gãy về', 'Drag the broken limbs back', [
      o(4, '{Who} gom được một đống củi cháy lâu, nhưng tay lạnh cóng.', '{Who} gathered a heap of long-burning wood, hands numb with cold.', { items: { wood: [3, 5] }, stats: { en: -11 } }),
      o(1, 'Tuyết ở cành rơi ụp lên đầu {who} và lạnh thấu xương.', 'Snow from the boughs dumped on {whose} head and chilled to the bone.', { items: { wood: 2 }, stats: { hp: -5, en: -10 } })]),
     SKIP('Quay lại chỗ trú', 'Head back to shelter', '{Who} không muốn ở ngoài trời lạnh lâu.', '{Who} did not want to stay out in the cold.')]);

  ev('b_cave_roots', { loc: ['cave'], act: ['mat', 'explore'] },
    'Rễ cây từ trên mặt đất xuyên qua trần hang, rủ xuống thành những bó dài và dai như dây.',
    'Roots from the surface had pushed through the cave roof and hung down in long, rope-tough bundles.',
    [op('Kéo rễ xuống', 'Pull the roots down', [
      o(4, '{Who} kéo xuống những bó rễ dài, đem tước thành sợi và bện lại.', '{Who} pulled down long bundles and shredded and twisted them.', { items: { fiber: [2, 4], rope: 1 }, stats: { en: -8 } }),
      o(1, 'Đất đá rơi lả tả xuống người {who}.', 'Dirt and gravel rained down on {who}.', { items: { fiber: 2 }, stats: { hp: -4 } })]),
     SKIP('Để rễ nguyên chỗ cũ', 'Leave the roots', '{Who} không dám làm trần hang lung lay.', '{Who} did not want to loosen the roof.')]);

  ev('b_ruin_pallets', { loc: ['ruins'], act: ['mat', 'explore'] },
    'Trong một kho trống, từng chồng pallet gỗ xếp cao tới trần, một số đã mục, một số còn rắn chắc.',
    'In an empty warehouse, stacks of wooden pallets rose to the ceiling, some rotten, some still solid.',
    [op('Chọn pallet tốt và tháo ra', 'Pick the sound pallets and break them down', [
      o(4, '{Who} tháo được cả đống ván khô và vài đoạn dây đai.', '{Who} broke down a stack of dry boards and some strapping.', { items: { wood: [3, 5], rope: 1 }, stats: { en: -10 } }),
      o(1, 'Một chồng pallet đổ ập, {who} tránh được nhưng bị sượt qua.', 'A stack toppled; {who} dodged but was clipped.', { items: { wood: 2 }, stats: { hp: -7 } })]),
     SKIP('Đi qua kho', 'Walk through the warehouse', '{Who} đi tiếp.', '{Who} moved on.')]);

  ev('b_canyon_juniper', { loc: ['canyon', 'desert'], act: ['mat', 'explore'] },
    'Một cây bách gai sống sót bên mép vách đá, thân xoắn vặn nhưng cứng như sắt. Nhiều cành khô treo lủng lẳng.',
    'A lone juniper clung to the cliff edge, trunk twisted and hard as iron. Many dead limbs hung off it.',
    [op('Chặt cành khô', 'Cut the dead limbs', [
      o(4, '{Who} chặt được củi cháy tốt và ít vỏ xơ.', '{Who} cut good firewood and some fibrous bark.', { items: { wood: [2, 4], fiber: [1, 2] }, stats: { en: -9 } }),
      o(1, 'Đất mép vách sụt nhẹ, {who} phải bám lại.', 'The cliff edge crumbled a little and {who} had to cling on.', { items: { wood: 1 }, stats: { hp: -5, en: -8 } })], { need: { anyOf: ['axe', 'machete', 'knife'] } }),
     op('Bẻ cành thấp', 'Snap the low limbs', [
      o(1, '{Who} bẻ được ít cành thấp.', '{Who} broke off a few low limbs.', { items: { wood: [1, 2] }, stats: { en: -5 } })])]);

  ev('b_cable_drum', { loc: ['ruins'], act: ['explore'], minDay: 2 },
    'Một cuộn cáp cũ nằm trên bệ xi măng, lớp vỏ nứt nhưng lõi vẫn dai. Bên cạnh có một cuộn dây buộc.',
    'An old cable drum lay on a concrete pad, its sheath cracked but the core still tough. A coil of tie cord lay beside it.',
    [op('Tháo cáp và dây buộc', 'Unwind the cable and cord', [
      o(4, '{Who} tháo được những đoạn cáp dùng như thừng, cùng một ít dây thép mảnh.', '{Who} unwound lengths usable as rope, plus some thin wire.', { items: { rope: [1, 3], wire: 1 }, stats: { en: -8 } }),
      o(1, 'Đầu cáp quất ra, cứa vào tay {who}.', 'A cable end whipped out and cut {whose} hand.', { items: { rope: 1 }, stats: { hp: -5 } })]),
     SKIP('Để lại', 'Leave it', '{Who} không đủ sức mang vác.', '{Who} had no strength to haul it.')]);

  ev('b_lashed_walkway', { loc: ['swamp'], act: ['explore', 'mat'], minDay: 3 },
    'Một lối đi gỗ cũ băng qua đầm lầy, các tấm ván nối với nhau bằng dây thừng đã sẫm màu.',
    'An old boardwalk crossed the marsh, its planks joined by dark, weathered rope.',
    [op('Tháo vài tấm ván cuối lối đi', 'Take planks from the unused end', [
      o(4, '{Who} tháo được ván khô và những đoạn dây còn dùng được.', '{Who} took dry planks and lengths of usable rope.', { items: { wood: [3, 4], rope: [1, 2] }, stats: { en: -10 } }),
      o(1, 'Ván mục gãy dưới chân, {who} sụp xuống bùn tới đầu gối.', 'A rotten plank gave way and {who} sank to the knee in mud.', { items: { wood: 2 }, stats: { hp: -4, en: -10 } })]),
     SKIP('Không đụng đến', 'Do not touch it', '{Who} để lối đi yên.', '{Who} left the walkway alone.')]);

  ev('b_jungle_bamboo', { loc: ['jungle', 'swamp'], act: ['mat'], minDay: 2 },
    'Một bụi tre mọc dày bên suối, thân thẳng và vàng óng. Nhiều cây đã khô, kêu lách cách mỗi khi gió lùa qua.',
    'A thick clump of bamboo grew beside a stream, straight and golden. Many stalks had dried and clicked together in the wind.',
    [op('Chặt những cây khô nhất', 'Cut the driest stalks', [
      o(4, '{Who} chặt được vài cây tre chắc và tước ra ít sợi.', '{Who} cut several sound stalks and stripped some fibre from them.', { items: { wood: [3, 4], fiber: [1, 2] }, stats: { en: -9 } }),
      o(1, 'Một mảnh tre vỡ cứa vào tay {who}.', 'A shard of split bamboo cut {whose} hand.', { items: { wood: 2 }, stats: { hp: -5, en: -8 } })], { need: { anyOf: ['axe', 'machete', 'knife'] } }),
     op('Bẻ những cây nhỏ', 'Snap the thin stalks', [
      o(1, '{Who} bẻ được vài cây nhỏ.', '{Who} snapped a few thin stalks.', { items: { wood: [1, 2] }, stats: { en: -6 } })])]);

  /* ================= C. NEW STRUCTURES AND TOOLS ================= */

  ev('b_well_visitors', { minDay: 3, time: 'day' },
    'Mấy người lạ mặt, mặt đầy bụi, đứng ngoài trại nhìn cái giếng đá. Họ không xin xỏ, chỉ nhìn vào xô nước.',
    'A few strangers, faces dusty, stood outside the camp looking at the stone well. They did not beg, only looked at the bucket.',
    [op('Mời họ uống từ giếng', 'Offer them a drink from the well', [
      o(3, 'Họ uống rồi gật đầu cảm ơn, để lại một cuộn dây trước khi đi.', 'They drank, nodded thanks, and left a coil of rope before going.', { items: { rope: 1 }, stats: { mo: 5 } }),
      o(2, 'Họ uống xong, kể cho {who} nghe về một con suối xa.', 'They drank and told {who} of a distant spring.', { stats: { mo: 4 } })],
      { need: { camp: { well: 1 } } }),
     op('Bảo họ đi tiếp', 'Send them on', [
      o(3, 'Họ lặng lẽ rời đi, {who} thấy khó chịu trong lòng.', 'They left quietly, and {who} felt uneasy about it.', { stats: { mo: -4 } }),
      o(1, 'Họ rời đi, nhưng một người quay lại ném đá vào bể nước rồi chạy.', 'They left, but one turned back and threw a stone at the water store before running.', { stats: { mo: -5 } })])],
    { w: 1.1 });

  ev('b_smoker_catch', { act: ['food'], minDay: 3 },
    'Một mẻ lớn đổ về cùng lúc: cá và thịt tươi chất đống, nếu để qua đêm thì sẽ ươn hết.',
    'A big haul came in all at once: fish and fresh meat piled up that would spoil by morning.',
    [op('Treo lên lò xông khói', 'Hang it in the smokehouse', [
      o(3, 'Khói chậm làm thịt khô và thơm. Số thức ăn này giữ được nhiều ngày.', 'The slow smoke dried and cured the meat. It would keep for days.', { items: { meat: [2, 3], fish: [2, 3] }, stats: { mo: 3 } }),
      o(1, 'Một mẻ bị cháy khét, nhưng phần lớn dùng được.', 'One batch scorched, but most of it was usable.', { items: { meat: 2, fish: 1 } })],
      { need: { camp: { smoker: 1 } } }),
     op('Nấu hết ngay trong tối', 'Cook it all that evening', [
      o(3, 'Cả nhóm ăn no một bữa, phần còn lại đã bắt đầu ươn.', 'Everyone ate a full meal; the rest had begun to turn.', { items: { food: 1 }, stats: { mo: 3, en: 3 } }),
      o(2, 'Thịt hư nhanh hơn dự tính, cả mẻ bị bỏ đi.', 'The meat spoiled sooner than expected and the whole lot was thrown out.', { stats: { mo: -4 } })])]);

  ev('b_beacon_night', { mode: 'classic', time: 'night', minDay: 4 },
    'Trong đêm, có tiếng động cơ xa xa, rồi mất hút. Không rõ nó nhìn thấy gì ở dưới này.',
    'In the night there was a faint engine sound far off, then nothing. It was not clear what it saw below.',
    [op('Đốt lửa trên ngọn hải đăng đá', 'Light the stone beacon', [
      o(3, 'Ngọn lửa bốc cao phía trên đỉnh đá. Một chùm đèn ở xa quét về phía này rồi tắt.', 'The flame rose high on the stone top. A far light swept toward it and went out.', { stats: { mo: 5 }, signal: 3, items: { wood: -2 } }),
      o(1, 'Gió thổi tắt ngọn lửa trước khi ánh sáng kịp được nhìn thấy.', 'Wind put out the flame before it could be seen.', { items: { wood: -2 }, signal: 1, stats: { mo: -2 } })],
      { need: { camp: { beacon: 1 }, items: { wood: 2 } } }),
     op('Vẫy đuốc nhỏ', 'Wave a small torch', [
      o(2, 'Ngọn đuốc nhỏ yếu ớt, không ai đáp lại.', 'The small torch was feeble and no one answered.', { stats: { mo: -3 }, signal: 1 }),
      o(2, 'Tiếng động cơ đã đi xa từ lâu. {Who} đứng chờ trong vô vọng.', 'The engine had long gone. {Who} stood waiting in vain.', { stats: { mo: -4, en: -4 } })])]);

  ev('b_hammer_stakes', { act: ['build', 'mat'], minDay: 2 },
    'Một số thanh gỗ và cọc cần đóng chặt vào đất cứng. Dùng tay không thì chỉ làm trầy tay mà cọc vẫn lung lay.',
    'Several posts and stakes needed driving into hard ground. By hand they only scraped fingers and stayed loose.',
    [op('Dùng búa đóng cọc', 'Drive the stakes with the hammer', [
      o(3, 'Từng nhát búa làm cọc ngập sâu. Công việc xong sớm, {who} còn đủ sức nhặt thêm gỗ.', 'Each blow sank the stakes deep. The work finished early and {who} had strength to gather more wood.', { items: { wood: [1, 2] }, stats: { mo: 3, en: -3 } }),
      o(1, 'Búa trượt khỏi tay, đập vào ngón cái {who}.', 'The hammer slipped and struck {whose} thumb.', { stats: { hp: -5, en: -3 } })],
      { need: { items: { hammer: 1 } } }),
     op('Đập bằng đá', 'Pound them in with a rock', [
      o(3, 'Cọc vào được một nửa, {who} mỏi nhừ cánh tay.', 'The stakes went in half way, and {who} had a sore arm.', { stats: { en: -10 } }),
      o(2, 'Hòn đá văng ra, trúng cổ tay {who}.', 'The rock jumped and struck {whose} wrist.', { stats: { hp: -6, en: -8 } })])]);

  ev('b_hammer_found', { loc: ['ruins', 'canyon', 'island'], act: ['explore'], hasNot: ['hammer'], minDay: 2 },
    'Trong đống đồ nghề rỉ sét của một xưởng cũ, một chiếc búa nằm nghiêng. Cán gỗ đã sẫm màu nhưng đầu búa còn chắc.',
    'In the rusted tool litter of an old workshop lay a hammer on its side. The handle was dark, but the head was sound.',
    [op('Nhặt chiếc búa', 'Take the hammer', [
      o(3, 'Chiếc búa vừa tay. {Who} cảm thấy việc xây dựng sẽ bớt nhọc hơn.', 'The hammer fit the hand. {Who} felt building would come easier.', { items: { hammer: 1 }, stats: { mo: 3 } }),
      o(1, '{Who} nhặt được búa, nhưng cũng trầy tay vào mảnh kim loại sắc.', '{Who} took the hammer but scraped a hand on sharp metal.', { items: { hammer: 1 }, stats: { hp: -4 } })]),
     op('Lục thêm trong xưởng', 'Search the rest of the workshop', [
      o(3, '{Who} tìm thêm vài mảnh kim loại và cuộn dây.', '{Who} found some scrap metal and a coil of cord.', { items: { scrap: [1, 2], rope: 1 }, stats: { en: -5 } }),
      o(1, 'Không có gì đáng giá, chỉ toàn bụi và rỉ sét.', 'Nothing of value, only dust and rust.', { stats: { en: -5 } })])]);

  ev('b_herb_patch', { loc: ['jungle', 'swamp', 'island', 'canyon'], act: ['explore', 'food'], minDay: 2 },
    'Một mảng lá nhỏ mọc dưới tán cây, mùi hăng hắc. {Who} nhận ra giống cây từng được dùng làm thuốc đắp vết thương.',
    'A patch of small leaves grew under the canopy, sharp-smelling. {Who} recognised it as a plant once used for dressing wounds.',
    [op('Nghiền lá trong cối đá', 'Grind the leaves in the mortar', [
      o(3, 'Lá được nghiền thành bột nhão sạch sẽ. {Who} có thêm một liều thuốc đắp.', 'The leaves ground to a clean paste. {Who} had a dose of poultice to carry.', { items: { medicine: 1, herbs: 1 }, stats: { en: -3 } })],
      { need: { items: { mortar: 1 } } }),
     op('Hái lá mang về', 'Pick the leaves', [
      o(3, '{Who} hái được vài nắm thảo dược tươi.', '{Who} picked a few handfuls of fresh herbs.', { items: { herbs: [1, 3] }, stats: { en: -4 } }),
      o(1, 'Lá hái nhầm giống ngứa khiến tay {who} sưng đỏ.', 'Mis-picked itch-leaf left {whose} hands red and swollen.', { items: { herbs: 1 }, stats: { hp: -4, en: -4 } })])]);

  ev('b_mortar_found', { loc: ['canyon', 'ruins', 'desert', 'cave'], act: ['explore'], hasNot: ['mortar'], minDay: 2 },
    'Một tảng đá tròn có hõm sâu ở giữa nằm cạnh dấu vết của một bếp lửa cổ. Lòng hõm được mài nhẵn bởi nhiều thế hệ giã hạt.',
    'A round boulder with a deep hollow sat beside the trace of an ancient hearth. The hollow had been worn smooth by many generations of grinding.',
    [op('Mang chiếc cối đá đi', 'Carry the stone mortar away', [
      o(3, 'Cối đá nặng nhưng chắc. {Who} tìm thấy cả một nắm thảo dược khô quanh đó.', 'The mortar was heavy but sound. {Who} also found a handful of dried herbs nearby.', { items: { mortar: 1, herbs: [1, 2] }, stats: { en: -9 } }),
      o(1, 'Mang cối đi làm {who} đau lưng, nhưng không sao.', 'Hauling it hurt {whose} back, but nothing worse.', { items: { mortar: 1 }, stats: { hp: -3, en: -11 } })]),
     op('Giã thử vài hạt', 'Try grinding a few seeds', [
      o(3, 'Hạt bột nhỏ mịn, nhưng chẳng ăn được là bao.', 'The meal came out fine, but it was hardly food.', { items: { food: 1 }, stats: { en: -4 } }),
      o(2, 'Chẳng có gì để giã, {who} bỏ đi.', 'There was nothing to grind and {who} left.', {})])]);

  ev('b_filter_found', { loc: ['ruins', 'island', 'desert'], act: ['explore'], hasNot: ['waterfilter'], minDay: 3 },
    'Trong một căn phòng kỹ thuật đã hỏng, một ống lọc nước nằm lăn lóc, lớp cát bên trong vẫn còn đầy.',
    'In a ruined utility room a water filter lay on its side, its sand bed still packed.',
    [op('Mang bộ lọc đi', 'Take the water filter', [
      o(3, 'Bộ lọc còn nguyên. Từ nay nước đục không còn là vấn đề lớn như trước.', 'The filter was intact. Muddy water would no longer be such a problem.', { items: { waterfilter: 1 }, stats: { mo: 4 } }),
      o(1, 'Bộ lọc sứt một góc, nhưng vẫn dùng được.', 'The filter was chipped at one corner but still usable.', { items: { waterfilter: 1 }, stats: { en: -4 } })]),
     op('Lục tìm thêm ở căn phòng', 'Search the rest of the room', [
      o(3, '{Who} tìm được vài mảnh kim loại và một cuộn vải.', '{Who} found some scrap and a roll of cloth.', { items: { scrap: [1, 2], cloth: 1 }, stats: { en: -4 } }),
      o(1, 'Chỉ có bụi và mạng nhện.', 'Only dust and cobwebs.', { stats: { en: -3 } })])]);

  ev('b_filter_pond', { loc: ['swamp', 'jungle', 'desert'], act: ['water'], minDay: 2 },
    'Một vũng nước nâu to bằng cái giếng nằm giữa đất ẩm. Nhìn nó, ai cũng đoán là sẽ đau bụng nếu uống.',
    'A brown pool the size of a well sat in the damp ground. Anyone could tell it meant a sick stomach if drunk.',
    [op('Lọc nước bằng bộ lọc', 'Run it through the water filter', [
      o(4, 'Nước chảy qua cát và đá trở nên trong veo. {Who} đổ đầy mọi chai có sẵn.', 'The water ran clear through sand and stone. {Who} filled every bottle on hand.', { items: { water: [4, 6] }, stats: { en: -5, mo: 3 } }),
      o(1, 'Bộ lọc tắc giữa chừng, nhưng cũng cứu được vài chai nước.', 'The filter clogged midway but still saved a few bottles.', { items: { water: 3 }, stats: { en: -5 } })],
      { need: { items: { waterfilter: 1 } } }),
     op('Chắt nước phía trên', 'Skim the top layer', [
      o(3, 'Nước vẫn đục và có mùi, nhưng {who} chắt được một chai.', 'The water stayed cloudy and smelling, but {who} skimmed one bottle.', { items: { water: 1 } }),
      o(2, 'Cả nhóm đau bụng sau khi uống.', 'The drink gave stomach pains afterward.', { items: { water: 1 }, stats: { hp: -7, en: -6 } })], { risk: true, hint: T('nước bẩn có thể gây bệnh', 'dirty water may make you sick') })]);

  ev('b_trapline', { loc: ['jungle', 'swamp', 'snow', 'canyon'], act: ['explore', 'food'], minDay: 3 },
    'Dọc một lối mòn, ai đó đã để lại một chiếc lồng bẫy bằng kim loại và dây, nằm giữa bụi rậm. Cửa lồng đã bị han gỉ.',
    'Along a trail someone had left a trap cage of metal and cord in the brush. The door was crusted with rust.',
    [op('Lấy chiếc lồng bẫy', 'Take the trap cage', [
      o(3, 'Chiếc lồng còn dùng được. {Who} xách nó về trại.', 'The cage still worked. {Who} carried it back to camp.', { items: { trapcage: 1 }, stats: { en: -4 } })],
      {}),
     op('Dùng chính chiếc lồng đặt bẫy tại chỗ', 'Set the cage in place and bait it', [
      o(3, 'Sáng hôm sau, trong lồng đã có một con thú nhỏ. {Who} mang nó về làm bữa tối.', 'By the next session the cage held a small animal. {Who} took it home for supper.', { items: { meat: [2, 3] }, stats: { en: -6 } }),
      o(1, 'Con mồi lớn hơn lồng, nó đập vỡ cửa rồi chạy thoát.', 'The prey was bigger than the cage, smashed the door and escaped.', { stats: { en: -6, mo: -2 } })],
      { need: { items: { trapcage: 1 } } })]);

  /* ================= D. PEOPLE, WEATHER, STRANGE FINDS, SMALL DANGERS ================= */

  ev('b_island_lights', { loc: ['island'], time: 'night', minDay: 3 },
    'Xa ngoài khơi, những đốm sáng nhỏ nhấp nháy rồi tắt. Không có tiếng động cơ nào, chỉ có sóng.',
    'Far out to sea small lights flickered and went out. There was no engine noise, only the surf.',
    [op('Đứng nhìn đến khi hết', 'Watch until they stop', [
      o(3, 'Đó có lẽ chỉ là tảo phát sáng. {Who} vẫn thấy bớt nặng nề hơn.', 'Probably only glowing plankton. Still, {who} felt lighter for it.', { stats: { mo: 4 } }),
      o(2, 'Ánh sáng không quay lại. {Who} thức đến sáng và không nói được vì sao.', 'The lights did not return. {Who} stayed awake until morning, unable to say why.', { stats: { en: -8, mo: -3 } })]),
     op('Đốt lửa vẫy gọi', 'Light a fire and signal', [
      o(2, 'Lửa bùng lên, nhưng không ai đáp lại giữa biển đêm.', 'The fire flared, but no one answered across the dark water.', { items: { wood: -1 }, stats: { mo: -3 }, signal: 1 }),
      o(1, 'Một ánh đèn chớp đáp lại, rồi xa dần.', 'A light blinked back, then drew away.', { items: { wood: -1 }, stats: { mo: 3 }, signal: 2 })], { need: { items: { wood: 1 } } }),
     SKIP('Quay vào ngủ', 'Go back to sleep', 'Giấc ngủ chập chờn nhưng yên.', 'Sleep was light but peaceful.')]);

  ev('b_desert_shade', { loc: ['desert'], time: 'day', weather: ['heat'], act: ['explore', 'food', 'water', 'mat'] },
    'Nắng đứng bóng. Cát bỏng đến mức xuyên qua đế giày, và mỗi bước chân đều nặng nề hơn.',
    'The sun stood overhead. The sand burned through boot soles, and each step weighed more than the last.',
    [op('Nằm chờ dưới bóng đá đến chiều', 'Wait out the heat in rock shade', [
      o(4, 'Qua cơn nóng đỉnh điểm, {who} lại có sức đi tiếp.', 'With the worst heat past, {who} had strength to go on.', { stats: { en: 4 } }),
      o(1, '{Who} ngủ quên, tỉnh dậy với cổ họng khô rát.', '{Who} dozed off and woke with a parched throat.', { stats: { hp: -3, mo: -2 } })]),
     op('Cứ đi tiếp', 'Keep moving', [
      o(2, 'Sức nóng làm {who} choáng váng, phải dừng lại nghỉ.', 'The heat made {who} dizzy and forced a halt.', { stats: { hp: -8, en: -10 } }),
      o(2, 'May mắn, một dải gió nhẹ thổi qua. {Who} đi được thêm một đoạn.', 'By luck a light breeze came through. {Who} covered some more ground.', { stats: { en: -7 } })], { risk: true, hint: T('có thể kiệt sức vì nóng', 'heat exhaustion is possible') })]);

  ev('b_snow_whiteout', { loc: ['snow'], weather: ['cold', 'fog'], act: ['explore', 'mat', 'food'] },
    'Tuyết bay mù mịt, cả thế giới biến thành một màu trắng đục. Dấu chân phía sau đã mờ đi.',
    'Snow blew thick and the whole world turned a milky white. The footprints behind were already fading.',
    [op('Dừng lại đào hố trú', 'Stop and dig in', [
      o(4, '{Who} cuộn người trong hố tuyết cho đến khi bão ngớt.', '{Who} curled up in a snow hole until the squall eased.', { stats: { en: -6, mo: -2 } }),
      o(1, 'Hố sập một phần, {who} phải đào lại từ đầu.', 'The hole partly collapsed and {who} had to dig it again.', { stats: { en: -12, hp: -3 } })]),
     op('Mò mẫm quay về theo dấu cũ', 'Grope back along old tracks', [
      o(2, '{Who} tìm lại được trại, run lẩy bẩy.', '{Who} found camp again, shivering hard.', { stats: { en: -10, mo: -3 } }),
      o(2, '{Who} đi lệch hướng và mất cả buổi mới tìm được đường.', '{Who} drifted off course and lost a whole session finding the way.', { stats: { hp: -8, en: -14 } })], { risk: true, hint: T('có thể lạc hướng trong bão tuyết', 'you may get lost in the whiteout') })]);

  ev('b_swamp_leeches', { loc: ['swamp'], act: ['food', 'mat', 'water'], time: 'day' },
    'Nước đục ngầu sâu đến đùi. Khi {who} bước lên bờ, những vệt đen nhỏ đã bám đầy cổ chân.',
    'The water was thick and thigh deep. When {who} climbed out, small black streaks clung all along the ankles.',
    [op('Rắc ít muối hoặc đốt nhẹ cho chúng rơi', 'Burn or salt them off', [
      o(4, 'Chúng rơi xuống từng con một. {Who} mệt nhưng không mất nhiều máu.', 'They dropped off one by one. {Who} was tired but lost little blood.', { stats: { hp: -3, en: -3 } })],
      { need: { anyOf: ['torch', 'flint', 'lantern'] } }),
     op('Giật ra bằng tay', 'Pull them off by hand', [
      o(3, 'Vết cắn chảy máu một lúc, nhưng rồi cũng cầm.', 'The bites bled for a while but stopped.', { stats: { hp: -7, mo: -3 } }),
      o(1, 'Vết thương nhiễm trùng nhẹ, sưng đỏ suốt cả ngày.', 'A bite got mildly infected and stayed swollen all day.', { stats: { hp: -11, en: -6 } })], { risk: true, hint: T('vết cắn có thể nhiễm trùng', 'bites may get infected') })]);

  ev('b_canyon_flash', { loc: ['canyon'], weather: ['rain', 'storm'], act: ['explore', 'food', 'water', 'mat'] },
    'Trời đã mưa suốt buổi, và từ xa vẳng lại một tiếng ầm ì lạ lùng. Lòng khe cạn dưới chân {who} bắt đầu loang nước.',
    'It had rained for a whole session, and a strange rumble came from far off. The dry gully under {whose} feet had started to darken with water.',
    [op('Chạy lên bậc đá cao', 'Scramble up the high rock', [
      o(4, 'Dòng nước nâu cuốn qua ngay sau đó. {Who} đứng trên cao nhìn nó trôi.', 'A brown surge swept through moments later. {Who} watched it pass from above.', { stats: { en: -9, mo: -2 } }),
      o(1, 'Đá ướt trơn làm {who} trượt tay, rơi xuống một đoạn.', 'Wet rock slipped from {whose} grip and {who} dropped a short way.', { stats: { hp: -11, en: -9 } })], { risk: true, hint: T('đá ướt rất trơn', 'wet rock is slick') }),
     op('Hứng vội nước trước khi lũ tới', 'Fill bottles first', [
      o(2, '{Who} kịp đổ đầy mấy chai rồi mới chạy.', '{Who} filled a few bottles and then ran.', { items: { water: [2, 3] }, stats: { en: -8 } }),
      o(2, 'Nước dâng nhanh hơn dự tính, {who} bị cuốn đi vài bước.', 'The water rose faster than expected and swept {who} a few steps.', { items: { water: 1 }, stats: { hp: -12, en: -10 } })], { risk: true, hint: T('lũ có thể đến rất nhanh', 'a flood can arrive very fast') })],
    { w: 1.2 });

  ev('b_cave_drip', { loc: ['cave'], minDay: 3, act: ['rest', 'sleep', 'explore'] },
    'Có một tiếng gõ đều đặn đâu đó trong bóng tối, không nhanh không chậm. Không ai nhớ đã nghe thấy nó từ bao giờ.',
    'A steady knocking came from somewhere in the dark, neither fast nor slow. No one could remember when it started.',
    [op('Lần theo tiếng động', 'Follow the sound', [
      o(3, 'Đó chỉ là giọt nước nhỏ vào một vũng đá. {Who} múc đầy mấy chai nước mát lạnh.', 'It was only a drip into a rock basin. {Who} filled several bottles with cool water.', { items: { water: [2, 3] }, stats: { mo: 4, en: -4 } }),
      o(2, 'Tiếng gõ biến mất khi {who} đến gần, và {who} quay về với cảm giác bất an.', 'The knocking stopped as {who} drew near, and {who} returned uneasy.', { stats: { mo: -4, en: -5 } })]),
     op('Mặc kệ, cố ngủ', 'Ignore it and try to sleep', [
      o(3, 'Dần dần, tiếng gõ trở thành tiếng ru.', 'Slowly the knocking became a lullaby.', { stats: { en: 3, mo: 2 } }),
      o(2, 'Tiếng gõ làm {who} giật mình mỗi lần chợp mắt.', 'The knocking jolted {who} awake at every attempt to doze.', { stats: { en: -9, mo: -3 } })])]);

  ev('b_ruin_note', { loc: ['ruins'], act: ['explore'], minDay: 2 },
    'Trên bức tường một căn phòng sập, ai đó đã viết bằng than những dòng chữ vội vã: tên người, ngày tháng, và một mũi tên chỉ ra ngoài.',
    'On the wall of a collapsed room someone had written in charcoal in a hurry: names, dates, and an arrow pointing outward.',
    [op('Theo mũi tên', 'Follow the arrow', [
      o(3, 'Mũi tên dẫn tới một góc kho nhỏ còn nguyên, trong đó có đồ hộp và ít vải.', 'The arrow led to a small intact storeroom with tinned food and a little cloth.', { items: { cannedfood: [1, 2], cloth: 1 }, stats: { en: -5 } }),
      o(2, 'Mũi tên dẫn tới một cửa đã bị lấp. Không còn gì ở đó.', 'The arrow led to a sealed door. There was nothing there.', { stats: { en: -5, mo: -3 } })]),
     op('Ghi lại những cái tên', 'Copy down the names', [
      o(3, '{Who} ngồi đọc từng cái tên. Điều này khiến {who} thấy mình không phải người duy nhất.', '{Who} read each name in turn, and it eased the feeling of being the only one.', { stats: { mo: 5 } }),
      o(1, 'Các cái tên khiến {who} nghĩ đến những người không còn ở đây.', 'The names made {who} think of those no longer here.', { stats: { mo: -4 } })])]);

  ev('b_jungle_thieves', { loc: ['jungle', 'island'], time: 'day', act: ['rest', 'build', 'food', 'mat'] },
    'Có tiếng sột soạt trên cành. Một bầy khỉ nhỏ ngồi quan sát túi đồ ăn để hớ hênh, mắt không rời khỏi nó.',
    'Something rustled in the branches. A band of small monkeys watched the unguarded food bag, eyes fixed on it.',
    [op('Dọa cho chúng chạy', 'Chase them off', [
      o(3, 'Chúng chạy tán loạn lên cây, không lấy được gì.', 'They scattered up the trees and got nothing.', { stats: { en: -4 } }),
      o(2, 'Con đầu đàn lao tới chộp một nắm quả rồi biến mất.', 'The leader dashed in, snatched a handful of fruit and was gone.', { stats: { en: -4, mo: -4 } })]),
     op('Ném cho chúng một ít quả', 'Toss them a little fruit', [
      o(3, 'Chúng bắt lấy rồi lặng lẽ rút đi. {Who} thấy buồn cười, lần đầu sau nhiều ngày.', 'They caught it and drew quietly away. {Who} nearly smiled for the first time in days.', { items: { food: -1 }, stats: { mo: 4 } }),
      o(1, 'Chúng ăn xong lại quay lại đòi thêm.', 'They ate and came back for more.', { items: { food: -2 }, stats: { mo: -2 } })], { need: { items: { food: 2 } } })]);

  ev('b_endless_stranger', { mode: 'endless', minDay: 6, time: 'day' },
    'Một người lạ dừng lại ở rìa trại, mang theo cái túi nhỏ. Người này không xin ở lại, chỉ muốn kể về nơi người ta đang đi qua.',
    'A stranger stopped at the edge of camp with a small pack. They did not ask to stay, only to tell of places people were passing through.',
    [op('Mời ngồi và nghe kể', 'Invite them to sit and listen', [
      o(3, 'Họ kể về một con đường nhiều quả rừng và một dòng suối trong. {Who} thấy lòng vững hơn.', 'They told of a trail rich in wild fruit and a clear stream. {Who} felt steadier.', { items: { fruit: 1 }, stats: { mo: 5 } }),
      o(2, 'Câu chuyện nghe buồn nhiều hơn vui, và {who} im lặng khá lâu sau khi họ đi.', 'The story was more sad than hopeful, and {who} stayed silent a long while after they left.', { stats: { mo: -3 } })]),
     op('Chia sẻ một ít nước', 'Share a little water', [
      o(3, 'Họ nhận nước, gật đầu, và để lại một cuộn dây thay lời cảm ơn.', 'They took the water, nodded, and left a coil of rope in thanks.', { items: { water: -1, rope: 1 }, stats: { mo: 3 } }),
      o(1, 'Họ uống rồi đi mà không nói gì.', 'They drank and left without a word.', { items: { water: -1 } })], { need: { items: { water: 1 } } }),
     SKIP('Làm ngơ', 'Ignore them', 'Người lạ đứng một lúc rồi đi.', 'The stranger stood a while and then left.')]);

  ev('b_endless_storm_cache', { mode: 'endless', minDay: 8, weather: ['storm', 'rain'], act: ['explore', 'mat'] },
    'Sau cơn mưa lớn, nước cuốn đi lớp đất bề mặt và để lộ một cạnh hòm kim loại, đã chôn lâu năm.',
    'After heavy rain the water washed topsoil away and bared the edge of an old metal box long buried.',
    [op('Đào hòm lên', 'Dig the box out', [
      o(3, 'Trong hòm có đồ dùng cũ: vải, dây, và một ít đồ hộp.', 'Inside were old supplies: cloth, cord and a few cans.', { items: { cloth: 2, rope: 1, cannedfood: [1, 2] }, stats: { en: -9 } }),
      o(2, 'Nắp bị kẹt gỉ. Bên trong chỉ có nước bẩn và mấy mảnh kim loại.', 'The lid was rust-stuck. Inside there was only foul water and a few scraps of metal.', { items: { scrap: [1, 2] }, stats: { en: -9 } })], {}),
     SKIP('Để nguyên', 'Leave it buried', 'Cái hòm lại được đất vùi dần.', 'The soil crept back over the box.')],
    { w: 1.1 });

  ev('b_desert_cold_night', { loc: ['desert', 'canyon'], time: 'night', act: ['rest', 'sleep'], minDay: 2 },
    'Cát tỏa hết hơi nóng ban ngày, và đêm lạnh đến bất ngờ. Chăn mỏng không đủ để giữ ấm.',
    'The sand gave up its daytime heat and the night turned bitterly cold. The thin blanket was not enough to keep warm.',
    [op('Chôn mình nửa người dưới cát ấm', 'Bury half the body in warm sand', [
      o(3, 'Lớp cát ở sâu còn giữ chút hơi ấm. {Who} ngủ được vài giờ.', 'The deeper sand still held a little warmth. {Who} slept a few hours.', { stats: { en: 3 } }),
      o(1, 'Cát rơi vào áo, {who} bị ngứa và khó ngủ cả đêm.', 'Sand got into the clothes and {who} itched and slept badly all night.', { stats: { en: -6, mo: -2 } })]),
     op('Đốt lửa nhỏ bằng củi', 'Burn a small fire', [
      o(3, 'Lửa nhỏ đủ làm ấm. {Who} ngủ sâu hơn hẳn.', 'A small fire was enough. {Who} slept far deeper.', { items: { wood: -1 }, stats: { en: 5, mo: 3 } })], { need: { items: { wood: 1 } } })]);

  ev('b_message_bottle', { loc: ['island', 'swamp'], act: ['explore'], minDay: 3 },
    'Một chiếc chai thủy tinh nằm giữa đám rong rêu, nút bần bịt kín. Bên trong có một mẩu giấy cuộn lại.',
    'A glass bottle lay in the weed, sealed with cork. A rolled paper was inside.',
    [op('Mở chai ra đọc', 'Open it and read', [
      o(3, 'Lá thư chỉ có một dòng của một người xa lạ: "Vẫn còn hy vọng". {Who} đọc đi đọc lại.', 'The note held one line from a stranger: "There is still hope". {Who} read it again and again.', { items: { bottle: 1 }, stats: { mo: 6 } }),
      o(2, 'Chữ đã nhòe hết, không đọc được gì. Nhưng chiếc chai vẫn còn dùng được.', 'The ink had run and nothing could be read. But the bottle was still good.', { items: { bottle: 1 }, stats: { mo: -2 } })]),
     SKIP('Thả lại chai xuống nước', 'Drop it back into the water', '{Who} nhìn chiếc chai trôi đi xa dần.', '{Who} watched the bottle drift further away.')]);

  ev('b_frozen_bird', { loc: ['snow'], act: ['explore', 'food'], minDay: 2 },
    'Một con chim nằm co ro trên mặt tuyết, lông cứng lại vì giá. Nó vẫn còn thở yếu ớt.',
    'A bird lay curled on the snow, feathers stiff with frost. It was still breathing faintly.',
    [op('Bỏ vào áo cho ấm', 'Tuck it inside the coat to warm it', [
      o(3, 'Sau một lúc, con chim cựa mình rồi bay mất. Lạ là {who} thấy ấm hơn.', 'After a while the bird stirred and flew away. Oddly, {who} felt warmer for it.', { stats: { mo: 6 } }),
      o(2, 'Con chim không qua khỏi. {Who} chôn nó dưới một lớp tuyết.', 'The bird did not survive. {Who} buried it under a layer of snow.', { stats: { mo: -4 } })]),
     op('Giết nó lấy thịt', 'Kill it for meat', [
      o(3, 'Có một chút thịt cho bữa tối. Việc này làm {who} nặng lòng.', 'There was a little meat for supper. It weighed on {who}.', { items: { meat: 1 }, stats: { mo: -3 } })])]);

  ev('b_swamp_heron', { loc: ['swamp', 'jungle'], time: 'day', act: ['explore', 'food', 'water'], minDay: 2 },
    'Một con diệc lớn đứng bất động giữa vùng nước nông, chỉ nhúc nhích khi một con cá bơi qua.',
    'A large heron stood motionless in the shallows, moving only when a fish swam past.',
    [op('Học theo, đứng yên bắt cá', 'Copy it and stand still to catch fish', [
      o(3, 'Sau một hồi kiên nhẫn, {who} chộp được hai con cá béo.', 'After long patience {who} snatched two fat fish.', { items: { fish: 2 }, stats: { en: -5, mo: 2 } }),
      o(2, 'Cá chẳng chịu đến gần, và {who} mỏi cả lưng.', 'No fish would come near, and {who} ended with an aching back.', { stats: { en: -7 } })]),
     SKIP('Đứng ngắm', 'Stand and watch', 'Con diệc bay lên khi {who} nhúc nhích. Không có gì xảy ra thêm.', 'The heron lifted off when {who} moved. Nothing more happened.')]);

  ev('b_canyon_echo', { loc: ['canyon', 'cave'], mode: 'classic', act: ['explore', 'rest'], minDay: 3 },
    'Một bức vách đá cao dội lại mọi tiếng động. Giọng của {who} quay về chậm hơn một nhịp, như của người khác.',
    'A tall rock wall threw back every sound. The voice of {who} returned a beat late, like someone else speaking.',
    [op('Gọi thật to về phía xa', 'Shout far out across the gap', [
      o(3, 'Tiếng gọi vang rất xa, mất hút giữa những ngọn đá. Không ai đáp, nhưng {who} thấy nhẹ lòng hơn.', 'The call carried far and was lost among the peaks. No one answered, but {who} felt lighter.', { stats: { mo: 3, en: -4 }, signal: 1 }),
      o(1, 'Tiếng vang làm vài viên đá lăn xuống từ vách, một viên sượt qua vai {who}.', 'The echo shook loose some stones and one grazed {whose} shoulder.', { stats: { hp: -6, en: -4 }, signal: 1 })], { risk: true, hint: T('tiếng lớn có thể làm đá lở', 'loud noise may loosen rock') }),
     SKIP('Im lặng đi qua', 'Pass through in silence', '{Who} đi tiếp, tai vẫn còn văng vẳng tiếng vọng cũ.', '{Who} went on, the old echo still in the ears.')]);

})(typeof window !== 'undefined' ? window : globalThis);
