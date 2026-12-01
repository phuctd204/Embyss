/* Embyss world events (w_): location events, generic events, classic-only signal events. */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];

  /* helpers: o = outcome, op = option, ev = event (auto outs or opts), sl = slot value */
  /* text tokens: {who} {Who} {whose} = the person the event happens to; {crew} = another crew member */
  function o(p, vi, en, fx, cause) { var r = { p: p, vi: vi, en: en, fx: fx || {} }; if (cause) r.cause = cause; return r; }
  function op(vi, en, outs, x) { var r = { vi: vi, en: en, outs: outs }; if (x) for (var k in x) r[k] = x[k]; return r; }
  function sl(vi, en) { return { vi: vi, en: en }; }
  function ev(id, when, vi, en, body, x) {
    var e = { id: id, when: when || {}, vi: vi, en: en };
    if (x) for (var k in x) e[k] = x[k];
    if (body[0] && body[0].outs) e.opts = body; else e.outs = body;
    D.events.push(e);
  }
  function T(vi, en) { return { vi: vi, en: en }; }
  var DIE_DROWN = T('Bạn chìm xuống và không lên lại.', 'You went under and did not come back up.');
  var DIE_FALL = T('Bạn rơi từ độ cao quá lớn.', 'You fell from too great a height.');

  /* ===================== ISLAND ===================== */
  ev('w_island_tidepool', { loc: ['island'], act: ['food', 'explore'] },
    'Thủy triều rút để lại một hồ nước nhỏ giữa các tảng đá, đầy sò, ốc và vài con cá bị kẹt.',
    'The tide had pulled back and left a pool between the rocks, full of shells, snails and a few stranded fish.',
    [op('Lật đá tìm sò', 'Turn rocks for shellfish', [
      o(3, '{Who} nhặt được một nắm sò còn tươi.', '{Who} gathered a handful of fresh shellfish.', { items: { food: [1, 2] } }),
      o(1, 'Một con cua kẹp vào tay {who} rồi thoát mất.', 'A crab clamped {whose} hand and escaped.', { stats: { hp: -6 } })]),
     op('Cạy hàu bằng dao', 'Pry oysters with a knife', [
      o(4, 'Con dao cạy ra cả chục con hàu béo.', 'The knife pried loose a dozen fat oysters.', { items: { food: [3, 4] } }),
      o(1, 'Lưỡi dao trượt, cứa vào ngón tay {who}.', 'The blade slipped and cut {whose} finger.', { items: { food: 2 }, stats: { hp: -5 } })],
      { need: { items: { knife: 1 } } }),
     op('Bỏ qua', 'Leave it', [o(1, 'Hồ nước được để lại cho chim biển.', 'The pool was left to the gulls.', {})])]);

  ev('w_island_hull', { loc: ['island'], act: ['explore'] },
    'Sóng đã đẩy {thing} lên bãi cát. Gỗ đã mục, phủ đầy hà biển.',
    'The surf had pushed {thing} up the beach. The timber was soft and crusted with barnacles.',
    [op('Lục tìm trong thân tàu', 'Search the hull', [
      o(3, 'Dưới lớp bùn, {who} thấy vài mảnh kim loại còn dùng được.', 'Under the silt {who} found a few usable pieces of metal.', { items: { scrap: [1, 3] } }),
      o(2, '{Who} lôi ra một cuộn dây còn chắc.', '{Who} pulled out a coil of rope that still held.', { items: { rope: 1, cloth: 1 } }),
      o(1, 'Một tấm ván gãy đổ xuống, đập vào vai {who}.', 'A broken plank fell and struck {whose} shoulder.', { stats: { hp: -10 } })]),
     op('Gỡ ván bằng xà beng hoặc rìu', 'Pry planks loose', [
      o(3, '{Who} gỡ được một đống gỗ khô từ bên trong.', '{Who} pried out a stack of dry timber from the inside.', { items: { wood: [3, 5], scrap: 1 } })],
      { need: { anyOf: ['crowbar', 'axe', 'machete'] } }),
     op('Đi tiếp', 'Move on', [o(1, '{Who} không dám đến gần xác tàu.', '{Who} kept clear of the wreck.', {})])],
    { slots: { thing: [sl('một thân phà mục', 'the hull of a rotting ferry'), sl('nửa chiếc thuyền buồm', 'half a sailboat'), sl('một chiếc xuồng gãy đôi', 'a dinghy split in two'), sl('khung gỗ của một chiếc bè', 'the frame of a raft')] } });

  ev('w_island_palm', { loc: ['island'], act: ['food', 'water'] },
    'Một hàng dừa nghiêng ra mép nước, buồng nào cũng nặng trĩu. Thân cây trơn và cao.',
    'A row of palms leaned over the waterline, every cluster heavy with nuts. The trunks were smooth and tall.',
    [op('Trèo lên hái', 'Climb and pick', [
      o(3, '{Who} hái được vài quả rồi tụt xuống an toàn.', '{Who} picked several nuts and slid down safely.', { items: { coconut: [2, 3] }, stats: { en: -8 } }),
      o(2, 'Tay {who} trượt, ngã xuống cát.', '{Who} lost grip and dropped onto the sand.', { items: { coconut: 1 }, stats: { hp: -12 } })], { risk: true, hint: T('thân cây trơn, có thể ngã', 'slippery trunk, a fall is possible') }),
     op('Buộc dây quanh thân để leo', 'Loop a rope round the trunk', [
      o(1, 'Có dây, {who} leo vững và cắt cả buồng.', 'With the rope {who} climbed steadily and cut a whole cluster.', { items: { coconut: [3, 5] }, stats: { en: -5 } })], { need: { items: { rope: 1 } } }),
     op('Ném đá làm rụng quả', 'Throw stones at the nuts', [
      o(2, 'Sau nhiều lần ném trượt, một quả rơi xuống.', 'After many misses, one nut came down.', { items: { coconut: 1 }, stats: { en: -6 } }),
      o(2, 'Tay {who} mỏi mà không được gì.', '{Who} wore out an arm and got nothing.', { stats: { en: -8 } })])]);

  ev('w_island_surge', { loc: ['island'], minDay: 2, act: ['rest', 'sleep', 'build'], time: 'night' },
    'Giữa đêm, tiếng sóng gần hơn mọi khi. Nước biển đang dâng lên theo bãi cát về phía chỗ ngủ.',
    'In the middle of the night the surf sounded closer than usual. The sea was creeping up the sand toward the sleeping place.',
    [op('Dọn đồ lên cao', 'Drag everything uphill', [
      o(3, '{Who} kịp chuyển hết đồ, người ướt lạnh nhưng không mất gì.', '{Who} moved everything in time, cold and wet but missing nothing.', { stats: { en: -10, mo: -3 } }),
      o(1, 'Một con sóng cuốn đi một ít gỗ.', 'A wave took some of the wood.', { items: { wood: -2 }, stats: { en: -10 } })]),
     op('Căng bạt che và buộc chặt', 'Stake a tarp over the gear', [
      o(1, 'Tấm bạt giữ hết đồ khô ráo cho tới sáng.', 'The tarp kept the gear dry until morning.', { stats: { mo: 2 } })], { need: { items: { tarp: 1 } } }),
     op('Mặc kệ, ngủ tiếp', 'Stay put and sleep', [
      o(2, 'Nước dừng lại cách chỗ ngủ một sải tay.', 'The water stopped an arm\'s length from the bedding.', { stats: { mo: 3 } }),
      o(2, 'Nước tràn qua, cuốn mất một số đồ ăn.', 'Water spilled over and carried off some food.', { items: { food: -2 }, stats: { mo: -5 } })])]);

  ev('w_island_turtle', { loc: ['island'], minDay: 3, act: ['food', 'explore'] },
    'Trên bãi cát cao, một con rùa biển đang đào hố. Dấu bò của nó kéo dài từ mép nước.',
    'High on the beach a sea turtle was digging a hole. Its track ran back to the waterline.',
    [op('Lấy trứng', 'Take the eggs', [
      o(3, '{Who} lấy được một túi trứng, béo và chắc dạ.', '{Who} took a pouch of eggs, rich and filling.', { items: { eggs: [3, 5] }, stats: { mo: -4 } })]),
     op('Ngồi nhìn nó làm xong', 'Watch it finish', [
      o(3, 'Con rùa phủ cát rồi trở về biển. Lạ là {who} thấy nhẹ lòng.', 'The turtle covered the nest and returned to the sea. Oddly, it eased {who}.', { stats: { mo: 8 } })]),
     op('Săn con rùa', 'Hunt the turtle', [
      o(3, 'Có thịt cho nhiều bữa, nhưng việc này nặng và tốn sức.', 'There was meat for several meals, but it was heavy work.', { items: { meat: [2, 3] }, stats: { en: -15 } }),
      o(1, 'Con rùa vùng mạnh, mai nó đập vào gối {who}.', 'The turtle thrashed and its shell cracked {whose} knee.', { stats: { hp: -10 } })], { need: { anyOf: ['knife', 'spear', 'machete'] } })]);

  ev('w_island_lagoon', { loc: ['island'], act: ['food'] },
    'Phía sau rạn san hô có một vùng nước phẳng như gương. Bóng cá di chuyển thành đàn trong làn nước trong.',
    'Behind the reef lay water flat as glass. Shoals of fish drifted through it, clear to see.',
    [op('Quăng lưới', 'Cast a net', [
      o(4, 'Một mẻ lưới đầy cá bạc.', 'A net full of silver fish came in.', { items: { fish: [4, 6] }, stats: { en: -6 } }),
      o(1, 'Lưới vướng san hô, rách một góc.', 'The net snagged on coral and tore at one corner.', { items: { fish: 2, fiber: -1 } })], { need: { items: { net: 1 } } }),
     op('Phóng giáo từ bờ đá', 'Spear from the rocks', [
      o(3, '{Who} xiên được ba con cá lớn.', '{Who} speared three good fish.', { items: { fish: [2, 3] }, stats: { en: -8 } }),
      o(1, '{Who} bước hụt xuống rạn sắc, trầy chân.', '{Who} stepped off onto sharp reef and scraped a leg.', { items: { fish: 1 }, stats: { hp: -8 } })], { need: { items: { spear: 1 } } }),
     op('Lội xuống bắt tay không', 'Wade in by hand', [
      o(2, '{Who} túm được vài con cá nhỏ.', '{Who} grabbed a few small fish.', { items: { fish: [1, 2] }, stats: { en: -10 } }),
      o(2, 'Một con cá đuôi gai đâm vào chân {who}.', 'A spiny ray stabbed {whose} foot.', { stats: { hp: -12, en: -8 } })], { risk: true, hint: T('có thể giẫm phải cá độc', 'a venomous fish may be underfoot') })]);

  ev('w_island_bottle', { loc: ['island'], act: ['explore'] },
    'Một cái chai kín nút trôi dạt vào, bên trong có cuộn giấy đã ngả vàng.',
    'A corked bottle had washed in, with a yellowed roll of paper inside.',
    [op('Mở ra đọc', 'Open it and read', [
      o(2, 'Một người lạ đã vẽ bản đồ đảo, có đánh dấu một suối nước ngọt.', 'A stranger had sketched the island with a freshwater spring marked.', { items: { map: 1 }, stats: { mo: 3 } }),
      o(2, 'Chữ đã nhòe hết. {Who} ngồi nhìn tờ giấy trắng một lúc lâu.', 'The ink had run to nothing. {Who} sat staring at the blank paper for a long while.', { stats: { mo: -6 } }),
      o(1, 'Đó là một lời nhắn cho ai đó đã chết từ lâu. {Who} giữ lại chiếc chai.', 'It was a message to someone long dead. {Who} kept the bottle.', { items: { bottle: 1 }, stats: { mo: -3 } })]),
     op('Giữ chai, bỏ giấy', 'Keep the bottle, drop the note', [
      o(1, 'Cái chai chứa nước được. {Who} không muốn đọc thêm.', 'The bottle would hold water. {Who} did not want to read more.', { items: { bottle: 1 } })])]);

  /* ===================== DESERT ===================== */
  ev('w_desert_saltpan', { loc: ['desert'], act: ['explore', 'water'], time: 'day' },
    'Phía xa có một mặt phẳng trắng lấp lánh như hồ nước. Không khí rung lên theo từng đợt nóng.',
    'Far off lay a white flat that shimmered like a lake. The air trembled with each wave of heat.',
    [op('Đi thẳng tới đó', 'Walk straight to it', [
      o(3, 'Đó là một chảo muối khô. {Who} mất sức mà không được gì.', 'It was a dry salt pan. {Who} burned strength and gained nothing.', { stats: { en: -18, mo: -6 } }),
      o(1, 'Ở mép chảo có một vũng nước đục. {Who} lọc qua vải rồi uống.', 'At the edge was a muddy seep. {Who} strained it through cloth and drank.', { items: { water: 2 }, stats: { en: -14 } })]),
     op('Nhìn qua ống nhòm trước', 'Check it through binoculars', [
      o(3, 'Qua ống nhòm, lớp muối nứt nẻ hiện ra rõ ràng. {Who} không phí sức.', 'The binoculars showed cracked salt crust. {Who} saved the effort.', { stats: { mo: -2 } })], { need: { items: { binoculars: 1 } } }),
     op('Làm ngơ, đi hướng khác', 'Ignore it, head elsewhere', [
      o(2, '{Who} quay lưng đi. Hàng giờ sau, ảo ảnh vẫn nằm đó sau gáy.', '{Who} turned away. For hours the mirage sat at the back of {whose} neck.', { stats: { mo: -3 } }),
      o(1, '{Who} nhặt được vài cục muối thô dọc đường.', '{Who} picked up a few lumps of coarse salt along the way.', { items: { trinket: 1 } })])]);

  ev('w_desert_dust', { loc: ['desert'], act: ['explore', 'mat'] },
    'Một bức tường nâu dựng lên ở chân trời, tiến nhanh về phía này. Gió đã mang vị đất vào miệng.',
    'A brown wall rose on the horizon and moved fast. The wind already tasted of dirt.',
    [op('Nằm xuống sau một cồn cát', 'Lie down behind a dune', [
      o(3, 'Cát vùi ngang người nhưng {who} vẫn thở được. Bão tan sau một giờ.', 'Sand piled over {who} but breathing stayed possible. The storm passed within the hour.', { stats: { en: -10, hp: -4 } }),
      o(1, 'Cơn bão kéo dài. {Who} ho ra cát suốt nhiều giờ.', 'The storm dragged on. {Who} coughed up sand for hours.', { stats: { hp: -10, en: -12 } })]),
     op('Trùm bạt và neo xuống đất', 'Pull a tarp over and stake it', [
      o(1, 'Tấm bạt phồng lên nhưng giữ vững. {Who} chờ trong im lặng tối om, không hề hấn gì.', 'The tarp bellied but held. {Who} waited in dark silence, untouched.', { stats: { en: -3 } })], { need: { items: { tarp: 1 } } }),
     op('Chạy tìm chỗ trú', 'Run for shelter', [
      o(1, '{Who} tìm được một khe đá kịp lúc.', '{Who} found a rock cleft just in time.', { stats: { en: -12 } }),
      o(2, 'Bão bắt kịp {who} giữa chỗ trống, mất phương hướng.', 'The storm caught {who} in the open and left {who} without bearings.', { stats: { hp: -8, en: -15, mo: -5 } })])]);

  ev('w_desert_well', { loc: ['desert'], act: ['explore', 'water'] },
    'Một miệng giếng xây bằng gạch bùn nằm trơ trọi, nắp gỗ đã nứt. Bên dưới có mùi ẩm.',
    'A mud-brick well stood alone, its wooden lid split. A damp smell rose from below.',
    [op('Thả dây xuống múc nước', 'Lower a rope and bottle', [
      o(3, 'Nước dưới đáy đục nhưng uống được. Kéo lên được mấy bình.', 'The water at the bottom was cloudy but drinkable. Several loads came up.', { items: { water: [3, 5] }, stats: { en: -8 } }),
      o(1, 'Giếng đã khô. Dây chỉ chạm bùn.', 'The well had dried. The rope only touched mud.', { stats: { mo: -5 } })], { need: { items: { rope: 1 } } }),
     op('Trèo xuống bám các viên gạch', 'Climb down the brickwork', [
      o(2, '{Who} xuống tận đáy và múc được ít nước đọng.', '{Who} reached the bottom and scooped out a little standing water.', { items: { water: [1, 2] }, stats: { en: -15 } }),
      o(2, 'Gạch bở rơi, {who} trượt xuống đáy khô.', 'The crumbling brick gave and {who} slid to the dry floor.', { stats: { hp: -15, en: -12 } })], { risk: true, hint: T('thành giếng mục, có thể rơi', 'crumbling walls, a fall is possible') }),
     op('Chỉ ném đá xuống nghe tiếng', 'Drop a stone and listen', [
      o(1, 'Tiếng đá chạm đáy khô khốc. {Who} bỏ đi.', 'The stone hit dry ground with a dull clack. {Who} walked on.', { stats: { mo: -3 } })])]);

  ev('w_desert_scorpion', { loc: ['desert'], act: ['rest', 'explore'], time: 'day' },
    'Vừa dậy, {who} xỏ chân vào giày và thấy gì đó cựa quậy ở mũi giày. Một con bọ cạp vàng đã chui vào từ đêm qua.',
    'On waking, {who} pushed a foot into a boot and felt something shift at the toe. A pale scorpion had crept in overnight.',
    [op('Hút nọc, băng lại', 'Suck out venom, bandage it', [
      o(3, 'Chân sưng và nhức nhưng bớt dần sau vài giờ.', 'The foot swelled and throbbed but eased over a few hours.', { stats: { hp: -12, en: -8 } }),
      o(1, 'Nọc độc lan nhanh, {who} sốt lả đi trong nhiều giờ.', 'The venom spread fast and {who} lay feverish for hours.', { stats: { hp: -22, en: -18 } })]),
     op('Dùng thuốc giải', 'Use antidote', [
      o(1, 'Thuốc giải làm vết chích bớt đau trong một giờ.', 'The antidote took the sting out within the hour.', { items: { antidote: -1 }, stats: { hp: -3 } })], { need: { items: { antidote: 1 } } }),
     op('Đập chết rồi bỏ qua', 'Crush it and carry on', [
      o(2, '{Who} kịp rút chân. Con bọ cạp chạy mất, chỉ để lại cái giật mình.', '{Who} pulled the foot free. The scorpion scuttled off, leaving only a racing pulse.', { stats: { mo: -2 } }),
      o(2, 'Nó chích vào mắt cá chân trước khi {who} kịp thoát.', 'It stung the ankle before {who} could get clear.', { stats: { hp: -14 } })], { risk: true, hint: T('có thể bị chích', 'a sting is possible') })]);

  ev('w_desert_cactus', { loc: ['desert'], act: ['water', 'food'] },
    'Một cụm xương rồng thùng cao đến ngực mọc trong khe cát. Thân căng mọng dưới lớp gai dày.',
    'A cluster of barrel cacti, chest-high, grew in a gully. The flesh looked full beneath thick spines.',
    [op('Chặt đầu và vắt ruột', 'Cut the top off and wring the pulp', [
      o(3, '{Who} vắt được nước trong và chát, đủ cho một ngày.', '{Who} wrung out clear, bitter water, enough for the day.', { items: { water: [2, 3] }, stats: { en: -6 } }),
      o(1, 'Nước chua làm bụng {who} quặn lại.', 'The sour juice twisted {whose} stomach.', { items: { water: 1 }, stats: { hp: -6 } })], { need: { anyOf: ['knife', 'machete', 'axe'] } }),
     op('Nhổ gai và nhai ruột cây', 'Pull the spines and chew the flesh', [
      o(2, '{Who} lấy được chút nước nhưng đầu ngón tay đầy gai.', '{Who} got a little moisture, and the fingertips were full of spines.', { items: { water: 1 }, stats: { hp: -5 } }),
      o(2, 'Gai đâm sâu, {who} bỏ cuộc.', 'The spines went deep and {who} gave up.', { stats: { hp: -7, mo: -3 } })]),
     op('Để yên', 'Leave it', [o(1, '{Who} đi qua, mắt vẫn dõi theo cái thân căng nước.', '{Who} walked on, eyes still on the swollen green flesh.', { stats: { mo: -2 } })])]);

  ev('w_desert_caravan', { loc: ['desert'], act: ['explore'], minDay: 2 },
    'Bên cạnh một cồn cát lộ ra {thing}, nửa chìm trong cát. Không có dấu chân nào quanh đó.',
    'Beside a dune lay {thing}, half sunk in sand. There were no footprints around it.',
    [op('Đào bới tìm đồ', 'Dig through it', [
      o(3, 'Trong đống đổ nát có ít lương thực khô và vải.', 'In the wreckage there was a little dried food and cloth.', { items: { food: [1, 2], cloth: 1 } }),
      o(2, '{Who} tìm được một bình chứa nước còn nguyên nắp.', '{Who} found a flask with its cap still sealed.', { items: { water: 2 } }),
      o(1, 'Bên dưới là xương người. {Who} lấy một vài thứ rồi rời đi, không nói gì.', 'Beneath lay bones. {Who} took a few things and left without a word.', { items: { trinket: 1 }, stats: { mo: -8 } })]),
     op('Đào sâu hơn bằng xẻng', 'Dig deep with a shovel', [
      o(3, 'Chiếc xẻng đưa {who} xuống tận hòm hàng nằm dưới đáy.', 'The shovel took {who} down to the cargo box at the bottom.', { items: { cannedfood: 2, rope: 1, scrap: 2 }, stats: { en: -12 } })], { need: { items: { shovel: 1 } } }),
     op('Tránh xa', 'Keep away', [o(1, '{Who} giữ khoảng cách và đi tiếp.', '{Who} kept a distance and continued.', {})])],
    { slots: { thing: [sl('khung một chiếc xe tải', 'the frame of a truck'), sl('mấy chiếc rương của đoàn lạc đà', 'a few chests from a camel train'), sl('một chiếc lều rách của đoàn khảo sát', 'a ragged survey tent'), sl('thân một chiếc máy bay nhỏ', 'the fuselage of a small plane')] } });

  ev('w_desert_nightcold', { loc: ['desert'], act: ['rest', 'sleep'], minDay: 2, time: 'night' },
    'Mặt trời đã lặn, cát nhả hết hơi nóng. Chỉ một giờ sau, cái lạnh khiến người ta run bần bật.',
    'The sun was down and the sand gave up all its heat. Within an hour the cold set {who} shaking.',
    [op('Đốt lửa nhỏ', 'Burn a small fire', [
      o(3, 'Ngọn lửa nhỏ đủ giữ ấm qua đêm.', 'A small fire carried {who} through the night.', { items: { wood: -1 }, stats: { en: 4 } })], { need: { items: { wood: 1 } } }),
     op('Quấn chăn', 'Wrap in a blanket', [
      o(1, 'Tấm chăn giữ ấm đủ để ngủ một giấc ngon.', 'The blanket held enough warmth for a real sleep.', { stats: { en: 6, mo: 3 } })], { need: { items: { blanket: 1 } } }),
     op('Đào một hố cát và chui vào', 'Dig a sand hollow and crawl in', [
      o(3, 'Lớp cát sâu còn hơi ấm. {Who} ngủ chập chờn nhưng chịu được.', 'The deeper sand was still faintly warm. {Who} slept in snatches, but managed.', { stats: { en: -6, mo: -2 } }),
      o(1, 'Cái lạnh thấm tới xương. Sáng ra {who} đau khắp người.', 'The cold got into the bone. {Who} woke aching all over.', { stats: { hp: -8, en: -12 } })])]);

  /* ===================== JUNGLE ===================== */
  ev('w_jungle_vines', { loc: ['jungle'], act: ['mat', 'explore'] },
    'Dây leo to bằng cổ tay rủ xuống từ tán cây, đan chằng chịt như lưới. Chúng chắn hết lối đi.',
    'Vines as thick as a wrist hung from the canopy, woven like netting across the path.',
    [op('Phát bằng dao rựa', 'Hack through with a machete', [
      o(3, 'Dây đứt gọn. {Who} gom được một bó sợi tốt.', 'The vines parted cleanly. {Who} gathered a bundle of good fibre.', { items: { fiber: [3, 5] }, stats: { en: -8 } })], { need: { anyOf: ['machete', 'axe'] } }),
     op('Cắt từng sợi bằng dao', 'Cut strands with a knife', [
      o(3, 'Mất khá lâu, nhưng {who} có thêm sợi cây.', 'It took a long time, but {who} came away with fibre.', { items: { fiber: [2, 3] }, stats: { en: -12 } })], { need: { items: { knife: 1 } } }),
     op('Chui và kéo bằng tay', 'Crawl and tear through by hand', [
      o(2, '{Who} lách qua được, tay trầy xước.', '{Who} squeezed through, hands scored raw.', { stats: { hp: -6, en: -12 } }),
      o(2, 'Một cành khô rơi xuống lưng {who}.', 'A dead branch dropped across {whose} back.', { stats: { hp: -10, en: -8 } })])]);

  ev('w_jungle_fruit', { loc: ['jungle'], act: ['food'] },
    'Một cây to trĩu quả vàng cam. Phía trên, {animal} đang tranh nhau từng chùm và ném vỏ xuống đất.',
    'A big tree hung heavy with orange fruit. Above it, {animal} squabbled over each cluster and dropped rinds below.',
    [op('Ném đá đuổi chúng', 'Throw stones to drive them off', [
      o(2, 'Chúng bỏ chạy, để lại vài quả rụng.', 'They scattered and left a few fallen fruit.', { items: { fruit: [2, 3] } }),
      o(2, 'Chúng ném lại một cành gãy và quả thối.', 'They answered with broken branches and rotten fruit.', { stats: { hp: -5, mo: -4 } })]),
     op('Dùng giáo hạ vài quả', 'Knock some down with a spear', [
      o(3, 'Đầu giáo chạm đúng cuống, quả rơi lả tả.', 'The spear tip found the stems and fruit rained down.', { items: { fruit: [3, 4] } })], { need: { items: { spear: 1 } } }),
     op('Nhặt quả rụng và đi', 'Collect fallen fruit and leave', [
      o(3, '{Who} nhặt được vài quả chưa nát.', '{Who} gathered a few that were not yet crushed.', { items: { fruit: [1, 2] } })])],
    { slots: { animal: [sl('một bầy khỉ', 'a troop of monkeys'), sl('một đàn chim bồ câu rừng', 'a flock of wild pigeons'), sl('mấy con vẹt lớn', 'a few large parrots'), sl('một gia đình sóc lớn', 'a family of large squirrels')] } });

  ev('w_jungle_leech', { loc: ['jungle'], act: ['explore', 'water'], weather: ['rain'] },
    'Con suối đục ngầu chắn ngang đường. Lội qua xong, ống chân đã đen những con đỉa no máu.',
    'A muddy stream cut across the route. After wading it, the shins were black with swollen leeches.',
    [op('Dí lửa vào từng con', 'Burn each one off with fire', [
      o(3, 'Những con đỉa rơi xuống. Mất ít máu nhưng không để lại vết loét.', 'The leeches dropped away. A little blood was lost and no sores followed.', { stats: { hp: -4 } })], { need: { anyOf: ['torch', 'flint'] } }),
     op('Giật ra bằng tay', 'Pull them off by hand', [
      o(2, 'Vết cắn chảy máu mãi mới ngừng.', 'The bites bled a long while before they stopped.', { stats: { hp: -8 } }),
      o(2, 'Vài vết sưng tấy, {who} thấy nóng và mệt.', 'A few bites swelled, and {who} felt hot and weak.', { stats: { hp: -12, en: -10 } })]),
     op('Băng lại và đi tiếp', 'Bandage them and go on', [
      o(1, 'Băng gạc giữ máu lại. {Who} tiếp tục công việc.', 'The bandage held the blood. {Who} carried on.', { items: { bandage: -1 }, stats: { hp: -3 } })], { need: { items: { bandage: 1 } } })]);

  ev('w_jungle_snake', { loc: ['jungle'], act: ['explore', 'mat'] },
    'Một con rắn dày như cánh tay cuộn trên lối mòn, da loang lổ hòa lẫn lá khô. Nó chưa động đậy.',
    'A snake as thick as an arm lay coiled on the trail, its mottled skin lost among dead leaves. It had not moved.',
    [op('Dùng giáo hoặc rựa kết liễu', 'Kill it with a spear or machete', [
      o(3, 'Một nhát dứt khoát. Thịt rắn đủ cho hai bữa.', 'One clean strike. The meat would feed two meals.', { items: { meat: 2 } }),
      o(1, 'Nó kịp quất lại, răng quệt qua cẳng tay {who}.', 'It whipped back and a fang scraped {whose} forearm.', { items: { meat: 1 }, stats: { hp: -14 } })], { need: { anyOf: ['spear', 'machete'] }, risk: true, hint: T('rắn có thể phản công', 'the snake may strike back') }),
     op('Đi vòng thật chậm', 'Detour slowly around it', [
      o(3, '{Who} đi vòng, từng bước thật nhẹ. Con rắn vẫn nằm yên.', '{Who} circled it, each step light. It never moved.', { stats: { en: -6 } }),
      o(1, '{Who} dẫm gãy một cành khô và nghe tiếng rít sau lưng.', '{Who} snapped a dry twig and heard a hiss behind.', { stats: { hp: -6, mo: -4 } })]),
     op('Ném đá xua nó đi', 'Throw stones to drive it off', [
      o(2, 'Con rắn trườn vào bụi rậm.', 'The snake slid into the undergrowth.', {}),
      o(2, 'Nó lao tới, {who} nhảy lùi và ngã vào gai.', 'It lunged and {who} stumbled back into thorns.', { stats: { hp: -8 } })])]);

  ev('w_jungle_hive', { loc: ['jungle'], act: ['food', 'explore'] },
    'Trong hốc một cây đa khổng lồ có tổ ong rừng. Tiếng vo ve nghe như tiếng máy xa. Mật nhỏ giọt dọc thân cây.',
    'In the hollow of a vast fig tree hung a wild hive. The drone sounded like distant machinery. Honey ran down the bark.',
    [op('Hun khói bằng đuốc rồi lấy mật', 'Smoke it with a torch and take the honey', [
      o(4, 'Ong lờ đờ vì khói. {Who} cắt được cả một tảng mật.', 'The bees went sluggish in the smoke. {Who} cut away a whole comb.', { items: { food: [3, 4] }, stats: { mo: 5 } }),
      o(1, 'Vài con vẫn đốt vào cổ {who}.', 'A few still stung {whose} neck.', { items: { food: 2 }, stats: { hp: -6 } })], { need: { items: { torch: 1 } } }),
     op('Thò tay lấy nhanh', 'Reach in and grab', [
      o(2, '{Who} giật được một mẩu tổ rồi chạy.', '{Who} snatched a piece of comb and ran.', { items: { food: 2 }, stats: { hp: -12 } }),
      o(2, 'Cả đàn ong tràn ra. {Who} ôm đầu chạy qua bụi rậm.', 'The whole swarm poured out. {Who} ran through the brush with arms over the head.', { stats: { hp: -22, en: -10 } })], { risk: true, hint: T('có thể bị ong đốt nặng', 'a bad stinging is possible') }),
     op('Tránh xa', 'Back away', [o(1, '{Who} lặng lẽ rút lui.', '{Who} withdrew quietly.', {})])]);

  ev('w_jungle_rain', { loc: ['jungle'], weather: ['rain'], act: ['water', 'rest'] },
    'Mưa nhiệt đới đổ xuống tán lá rồi rơi thành từng dòng xuống đất. Nước chảy đầy các rãnh lá.',
    'Tropical rain pounded the canopy and spilled down in ropes. Water filled every leaf gutter.',
    [op('Căng bạt hứng nước', 'Stretch a tarp to catch it', [
      o(1, 'Bạt đầy nước chỉ trong một giờ.', 'The tarp filled in an hour.', { items: { water: [5, 7] } })], { need: { items: { tarp: 1 } } }),
     op('Hứng bằng bình và vải', 'Catch it in bottles and cloth', [
      o(3, '{Who} đổ đầy mọi vật chứa.', '{Who} filled every container at hand.', { items: { water: [2, 4] } })], { need: { anyOf: ['bottle', 'cloth', 'waterjug'] } }),
     op('Há miệng uống ngay', 'Drink straight from the sky', [
      o(2, '{Who} uống thỏa thích, người nhẹ hẳn.', '{Who} drank {whose} fill and felt lighter.', { stats: { en: 6, mo: 4 } }),
      o(1, 'Quần áo ướt sũng, {who} lạnh run dưới tán lá.', 'Soaked to the skin, {who} shivered beneath the leaves.', { stats: { en: -6 } })])], { w: 1.2 });

  ev('w_jungle_oldtrail', { loc: ['jungle'], act: ['explore'], minDay: 3 },
    'Có vết chém gọn trên thân cây: ai đó từng mở lối ở đây. Dây leo đã mọc lại nhưng vết cắt vẫn còn.',
    'There were clean cuts on the trunks: someone had once opened a path here. The vines had grown back but the cuts remained.',
    [op('Lần theo vết chém', 'Follow the cuts', [
      o(3, 'Lối dẫn đến {thing}, bỏ hoang đã lâu.', 'The path led to {thing}, long abandoned.', { items: { rope: 1, cannedfood: 1, cloth: 1 }, stats: { mo: 2 } }),
      o(2, 'Dấu chém dừng giữa rừng, không dẫn đến đâu. Mất cả buổi vô ích.', 'The cuts stopped in the middle of the forest and led nowhere. The whole session was wasted.', { stats: { en: -15, mo: -5 } })]),
     op('Dùng la bàn giữ hướng', 'Hold your bearing by compass', [
      o(3, 'Nhờ la bàn, {who} đi hết lối mà không lạc, đến một khoảng trống có đồ dùng bị bỏ lại.', 'By compass {who} followed it to the end without losing the way, reaching a clearing with abandoned gear.', { items: { rope: 1, cannedfood: 2, scrap: 1 }, stats: { en: -6 } })], { need: { items: { compass: 1 } } }),
     op('Bỏ qua', 'Ignore it', [o(1, '{Who} đi hướng khác, nghĩ mãi về người đã đi trước.', '{Who} went another way, thinking about whoever had come before.', { stats: { mo: -2 } })])],
    { slots: { thing: [sl('một trại tạm đổ nát', 'a collapsed camp'), sl('một chòi gỗ mục', 'a rotted hut'), sl('một đống hòm hàng của đội khảo sát', 'a pile of survey crates')] } });

  /* ===================== SNOW ===================== */
  ev('w_snow_ice', { loc: ['snow'], act: ['explore', 'food'] },
    'Một hồ băng phẳng lì nằm giữa các sườn núi. Đi vòng sẽ mất rất nhiều thời gian, băng thì có vẻ dày.',
    'A smooth frozen lake lay between the slopes. Going around would take a long time, and the ice looked thick.',
    [op('Đi thẳng qua mặt hồ', 'Cross the lake directly', [
      o(4, 'Băng chắc. {Who} qua hồ và tiết kiệm được nhiều thời gian.', 'The ice held. {Who} crossed and saved a great deal of time.', { stats: { en: 4 } }),
      o(1, 'Băng nứt kêu dưới chân. {Who} nằm bò ra và thoát được, ướt tới đùi.', 'The ice groaned and cracked. {Who} crawled out, soaked to the thigh.', { stats: { hp: -15, en: -12 } }),
      o(1, 'Băng sụp. Dòng nước đen kéo {who} xuống.', 'The ice gave way. Black water dragged {who} under.', { stats: { hp: -60 } }, DIE_DROWN)], { risk: true, hint: T('băng có thể vỡ', 'the ice may break') }),
     op('Đục lỗ câu cá', 'Cut a hole and fish', [
      o(3, '{Who} đục lỗ ngoài rìa và kéo lên vài con cá.', '{Who} cut a hole near the edge and hauled up a few fish.', { items: { fish: [2, 3] }, stats: { en: -8 } }),
      o(2, 'Ngồi chờ hàng giờ mà dây không động.', 'Hours of waiting and the line never twitched.', { stats: { en: -10, mo: -4 } })], { need: { anyOf: ['knife', 'spear', 'pickaxe'] } }),
     op('Đi vòng', 'Go around', [
      o(1, '{Who} đi vòng, chân tê cứng nhưng an toàn.', '{Who} went around, feet numb but safe.', { stats: { en: -14 } })])]);

  ev('w_snow_whiteout', { loc: ['snow'], act: ['explore', 'mat', 'food'] },
    'Tuyết cuộn lên trắng xóa. Trời và đất hòa làm một, đến mũi giày của chính mình cũng không còn thấy.',
    'Snow whipped up into a blank white. Sky and ground merged, and not even {whose} own boots could be seen.',
    [op('Ngồi im chờ gió dịu', 'Sit still until it eases', [
      o(3, 'Sau hai giờ co ro, tuyết thưa dần.', 'After two hours curled up, the snow thinned.', { stats: { en: -10, mo: -3 } }),
      o(1, '{Who} ngủ gà và tỉnh dậy với tay chân tê cóng.', '{Who} dozed off and woke with numb hands and feet.', { stats: { hp: -10, en: -10 } })]),
     op('Buộc dây vào điểm cắm trại rồi dò đường', 'Tie a rope to camp and feel the way', [
      o(1, 'Sợi dây dẫn {who} quay về chính xác khi tuyết vẫn chưa ngớt.', 'The rope led {who} straight back while the snow was still blowing.', { stats: { en: -6 } })], { need: { items: { rope: 1 } } }),
     op('Đi theo la bàn', 'Walk on a compass bearing', [
      o(3, 'La bàn giữ {who} đi thẳng. {Who} đến nơi lạnh nhưng không lạc.', 'The compass kept {who} straight. {Who} arrived cold but not lost.', { stats: { en: -10 } })], { need: { items: { compass: 1 } } }),
     op('Cứ đi theo cảm giác', 'Push on by feel', [
      o(2, '{Who} đi vòng tròn hàng giờ rồi mới thấy lại dấu chân của chính mình.', '{Who} walked in circles for hours before finding {whose} own tracks.', { stats: { en: -18, mo: -8 } }),
      o(1, '{Who} trượt xuống một rãnh ẩn trong tuyết.', '{Who} slid into a hidden gully under the snow.', { stats: { hp: -12, en: -12 } })])]);

  ev('w_snow_frostbite', { loc: ['snow'], act: ['mat', 'explore', 'food'] },
    'Ngón tay {who} trắng nhợt và không còn cảm giác. Không ai biết chúng đã tê từ lúc nào.',
    '{Who} noticed {whose} fingertips had gone white and stiff as wood. There was no telling how long they had been that way.',
    [op('Ủ tay vào nách và sưởi lửa', 'Tuck the hands under the arms by a fire', [
      o(3, 'Cơn đau nhói quay lại, nhưng ngón tay hồng trở lại.', 'The sharp pain returned, and with it the pink in the fingers.', { items: { wood: -1 }, stats: { hp: -5, en: -5 } })], { need: { items: { wood: 1 } } }),
     op('Quấn vải quanh tay', 'Wrap them in cloth', [
      o(3, 'Lớp vải giữ ấm dần. Vài ngón sẽ bong da.', 'The cloth warmed them slowly. A few fingers would peel.', { items: { cloth: -1 }, stats: { hp: -6 } })], { need: { items: { cloth: 1 } } }),
     op('Xoa mạnh bằng tuyết', 'Rub them hard with snow', [
      o(2, 'Da bị trầy rách, càng đau hơn.', 'The skin tore and the pain grew worse.', { stats: { hp: -12 } }),
      o(1, 'Máu lưu thông lại sau một lúc.', 'The blood eventually returned.', { stats: { hp: -6, mo: -2 } })])]);

  ev('w_snow_slope', { loc: ['snow'], act: ['explore'], minDay: 3 },
    'Một sườn dốc phủ tuyết dày nằm trên đường đi. Có những đường nứt dài trên mặt, và tuyết kêu rắc dưới mỗi bước chân.',
    'A steep, heavily loaded slope lay across the route. Long cracks ran through the surface and the snow gave a dry crunch underfoot.',
    [op('Băng nhanh qua sườn dốc', 'Dash across the slope', [
      o(3, '{Who} qua được trước khi tuyết kịp trượt.', '{Who} made it across before the snow shifted.', { stats: { en: -8 } }),
      o(1, 'Tuyết trượt phía sau, đẩy {who} ngã sấp.', 'The snow let go behind {who} and knocked {who} flat.', { stats: { hp: -20, en: -15 } }),
      o(1, 'Cả mảng tuyết ập xuống và vùi {who}.', 'A whole slab came down and buried {who}.', { stats: { hp: -60 } }, T('Bạn bị tuyết lở chôn vùi.', 'You were buried by an avalanche.'))], { risk: true, hint: T('có thể gây tuyết lở', 'it may trigger an avalanche') }),
     op('Buộc dây, đi từng người một', 'Rope up and cross carefully', [
      o(1, 'Đi chậm theo dây, {who} qua được an toàn.', 'Moving slowly on the rope, {who} crossed safely.', { stats: { en: -14 } })], { need: { items: { rope: 1 } } }),
     op('Đi vòng sườn núi', 'Take the long way round', [
      o(1, 'Mất rất nhiều thời gian nhưng yên tâm.', 'It cost a great deal of time, but felt safe.', { stats: { en: -16 } })])]);

  ev('w_snow_cache', { loc: ['snow'], act: ['explore'], minDay: 2 },
    'Một góc ba lô đỏ nhô lên khỏi tuyết, vải cứng như gỗ. Có vẻ chủ nhân nó đã nằm đó rất lâu.',
    'The corner of a red pack jutted from the snow, its fabric stiff as wood. Whoever had carried it had lain there a long time.',
    [op('Đào ra bằng xẻng', 'Dig it out with a shovel', [
      o(4, '{Who} đào được cả ba lô và hai túi bên cạnh.', '{Who} dug out the pack and two more bags beside it.', { items: { cannedfood: 2, blanket: 1, fuel: 1 }, stats: { en: -10, mo: -4 } })], { need: { items: { shovel: 1 } } }),
     op('Đào bằng tay', 'Dig with bare hands', [
      o(3, 'Tay {who} tê cứng nhưng lấy được vài món.', '{Who} went numb in the hands but freed a few things.', { items: { cannedfood: 1, cloth: 1 }, stats: { hp: -5, en: -12, mo: -4 } }),
      o(1, 'Bên dưới chỉ có xác chết. {Who} lặng lẽ đắp tuyết lại.', 'There was only a body underneath. {Who} quietly heaped the snow back.', { stats: { mo: -10 } })]),
     op('Để họ yên', 'Leave them be', [o(1, '{Who} đứng một lúc rồi bỏ đi.', '{Who} stood a while, then left.', { stats: { mo: -2 } })])]);

  ev('w_snow_wolf', { loc: ['snow'], act: ['rest', 'sleep', 'explore', 'food'], minDay: 2, time: 'night' },
    'Ngoài vòng tối có dấu chân to trên tuyết, và hai đốm sáng lấp lóe khi ánh lửa lia qua. Có gì đó đang theo sau.',
    'Beyond the dark lay big prints in the snow, and two pale points of light glinted when the firelight swept across them. Something was trailing {who}.',
    [op('Nhóm lửa to thêm', 'Build the fire up', [
      o(3, 'Ánh lửa giữ chúng ở xa suốt đêm.', 'The blaze kept them at a distance all night.', { items: { wood: -2 }, stats: { mo: 2 } })], { need: { items: { wood: 2 } } }),
     op('Chuẩn bị giáo hoặc súng', 'Ready a spear or pistol', [
      o(3, '{Who} đứng canh, bóng kia lùi dần vào bóng tối.', '{Who} stood guard and the shape drifted back into the dark.', { stats: { en: -10 } }),
      o(1, 'Một con sói lao ra. {Who} đẩy lùi nó, tay bị cắn.', 'A wolf rushed in. {Who} drove it off, arm bitten.', { stats: { hp: -14 } })], { need: { anyOf: ['spear', 'pistol', 'bow'] }, risk: true, hint: T('có thể bị cắn', 'a bite is possible') }),
     op('Nằm im giả vờ ngủ', 'Lie still and feign sleep', [
      o(2, 'Chúng ngửi quanh trại rồi bỏ đi.', 'They sniffed around camp and drifted off.', { stats: { mo: -5 } }),
      o(2, 'Chúng cướp phần thịt trước khi biến mất.', 'They stole some of the meat before vanishing.', { items: { food: -2 }, stats: { mo: -6 } })])]);

  /* ===================== RUINS ===================== */
  ev('w_ruins_stairwell', { loc: ['ruins'], act: ['explore'] },
    'Một cầu thang bê tông dẫn xuống tầng hầm đen ngòm. Mùi ẩm mốc và kim loại bốc lên.',
    'A concrete stairwell dropped into a black basement. The smell of damp rot and metal rose from below.',
    [op('Xuống với đuốc', 'Descend with a torch', [
      o(4, 'Ánh đuốc lộ ra những kệ đồ vẫn còn vài thứ dùng được.', 'The torchlight revealed shelves that still held a few useful things.', { items: { cannedfood: [1, 3], scrap: [1, 2], battery: 1 }, stats: { en: -8 } }),
      o(1, 'Sàn hầm ngập nước bẩn. {Who} lội ra, chân nhiễm trùng nhẹ.', 'The cellar floor was awash in dirty water. {Who} waded out with a mild infection in the leg.', { stats: { hp: -8 } })], { need: { anyOf: ['torch', 'lantern'] } }),
     op('Xuống mò trong bóng tối', 'Feel the way down in the dark', [
      o(2, 'Tay {who} chạm được vài hộp đồ trên kệ.', '{Who} found a few boxes on a shelf by touch.', { items: { scrap: 1, cannedfood: 1 }, stats: { en: -10 } }),
      o(2, '{Who} hụt chân ở bậc cuối, cổ chân đau điếng.', '{Who} missed the last step and the ankle screamed.', { stats: { hp: -12, en: -8 } })], { risk: true, hint: T('tối, có thể ngã', 'dark, a fall is possible') }),
     op('Lục các tầng trên', 'Search the upper floors', [
      o(3, '{Who} tìm được ít vải và đồ lặt vặt.', '{Who} found some cloth and odd bits.', { items: { cloth: 1, scrap: 1 } })])]);

  ev('w_ruins_cabinet', { loc: ['ruins'], act: ['explore'] },
    'Trong góc một căn phòng sập có {thing}, khóa vẫn còn nguyên. Bên trong có gì đó va lách cách khi lắc.',
    'In the corner of a collapsed room stood {thing}, its lock still intact. Something inside clinked when shaken.',
    [op('Cậy bằng xà beng', 'Pry it with a crowbar', [
      o(4, 'Khóa bật ra. Bên trong có đồ dùng bị bỏ lại.', 'The lock popped. Inside lay abandoned supplies.', { items: { cannedfood: 2, medicine: 1, trinket: 1 } })], { need: { anyOf: ['crowbar', 'axe', 'pickaxe'] } }),
     op('Dùng chìa khóa', 'Use a key', [
      o(1, 'Chìa khớp. Ổ khóa mở gọn gàng.', 'The key fit. The lock opened cleanly.', { items: { cannedfood: 2, medicine: 1, jewelry: 1 } })], { need: { items: { key: 1 } } }),
     op('Đập bằng đá', 'Smash it with stones', [
      o(2, 'Sau nhiều lần đập, khóa bung, nhưng nửa số đồ đã vỡ.', 'After many blows the lock burst, but half the contents were broken.', { items: { cannedfood: 1 }, stats: { en: -10 } }),
      o(2, 'Mảnh kim loại văng vào mặt {who}.', 'A shard of metal flew into {whose} face.', { stats: { hp: -9, en: -6 } })])],
    { slots: { thing: [sl('một tủ hồ sơ sắt', 'a steel filing cabinet'), sl('một két sắt nhỏ', 'a small safe'), sl('một tủ thuốc treo tường', 'a wall medicine cabinet'), sl('một hòm dụng cụ khóa chặt', 'a locked toolbox')] } });

  ev('w_ruins_library', { loc: ['ruins'], act: ['explore', 'mat'] },
    'Một thư viện không mái. Mưa đã làm sách phồng lên và dính vào nhau, nhưng vài giá cao vẫn còn khô.',
    'A library with no roof. Rain had swollen the books into pulp, but a few high shelves had stayed dry.',
    [op('Chọn vài cuốn còn đọc được', 'Take a few readable volumes', [
      o(3, '{Who} mang theo một cuốn sách. Đọc nó lúc nghỉ là một niềm an ủi nhỏ.', '{Who} carried off a book. Reading it during a rest was a small comfort.', { items: { book: 1 }, stats: { mo: 4 } })]),
     op('Xé sách khô làm mồi lửa', 'Tear dry books for kindling', [
      o(3, 'Giấy khô cháy tốt. Đủ mồi lửa cho nhiều ngày.', 'The dry paper burned well. It made kindling for days.', { items: { wood: [2, 3] }, stats: { mo: -4 } })]),
     op('Tìm sách chỉ đường hoặc bản đồ', 'Look for atlases or maps', [
      o(2, '{Who} tìm được một tấm bản đồ khu vực, mép đã rách.', '{Who} found a regional map, the edges torn.', { items: { map: 1 } }),
      o(2, 'Chỉ có sách nấu ăn và truyện cũ. Thời gian bị phí vô ích.', 'Only cookbooks and old novels. The time was wasted.', { stats: { en: -6 } })])]);

  ev('w_ruins_wall', { loc: ['ruins'], act: ['explore', 'mat'] },
    'Bức tường cao bằng ba tầng nhà đứng lệch, gạch rơi lục cục. Phía dưới đống vụn có thể còn nhiều đồ.',
    'A three-storey wall stood out of true, bricks dropping with dull clatters. Under the rubble there might be plenty to salvage.',
    [op('Chui dưới tường tìm đồ', 'Crawl beneath for salvage', [
      o(3, '{Who} lượm được mấy thứ rồi chạy ra kịp.', '{Who} grabbed a few things and got out in time.', { items: { scrap: [2, 3], cloth: 1 }, stats: { en: -6 } }),
      o(2, 'Một mảng gạch rơi, đập vào lưng {who}.', 'A section of brick fell across {whose} back.', { items: { scrap: 1 }, stats: { hp: -18 } })], { risk: true, hint: T('tường có thể sập', 'the wall may collapse') }),
     op('Kéo đổ bằng dây', 'Pull it down with a rope', [
      o(4, '{Who} đứng xa, kéo mạnh. Bức tường sụp, để lại đống gạch và kim loại.', '{Who} hauled from a distance. The wall came down in a heap of brick and metal.', { items: { scrap: [3, 4], stone: [2, 3] }, stats: { en: -10 } })], { need: { items: { rope: 1 } } }),
     op('Đi chỗ khác', 'Go elsewhere', [o(1, '{Who} tránh xa bức tường.', '{Who} kept well clear of it.', {})])]);

  ev('w_ruins_shop', { loc: ['ruins'], act: ['explore'] },
    'Một cửa hàng điện tử cháy dở. Sau quầy, dây điện đen thòng xuống như rễ cây.',
    'A scorched electronics shop. Behind the counter, black wiring hung like roots.',
    [op('Lục các ngăn kéo', 'Search the drawers', [
      o(3, '{Who} tìm được vài cục pin còn dùng và ít dây điện.', '{Who} found a few working batteries and some wire.', { items: { battery: [1, 2], wire: 1 } }),
      o(2, 'Mảnh kính vỡ cứa vào lòng bàn tay {who}.', 'Broken glass sliced {whose} palm.', { items: { battery: 1 }, stats: { hp: -8 } }),
      o(1, 'Một tấm pin mặt trời nhỏ nằm cuối ngăn kéo, vẫn nguyên vẹn.', 'A small solar panel lay at the back of a drawer, intact.', { items: { solar: 1 } })]),
     op('Cậy tủ kính bằng xà beng', 'Pry open the glass case', [
      o(3, 'Trong tủ kính còn một chiếc radio nhỏ.', 'The glass case still held a small radio.', { items: { radio: 1, battery: 1 } })], { need: { anyOf: ['crowbar', 'axe', 'machete'] } }),
     op('Bỏ đi', 'Skip it', [o(1, 'Không ai đủ sức lục cả cửa hàng.', 'There was not the strength to comb the whole shop.', {})])]);

  ev('w_ruins_rats', { loc: ['ruins'], act: ['explore', 'rest'], hasNot: ['pistol'] },
    'Một hầm chứa ngập mùi thức ăn mốc. Trong bóng tối có tiếng vuốt cào và hàng chục con mắt nhỏ phản chiếu lại.',
    'A storage cellar reeked of spoiled food. In the dark came the sound of claws and dozens of small eyes reflecting back.',
    [op('Đốt đuốc xua lũ chuột', 'Drive the rats out with a torch', [
      o(4, 'Lũ chuột tản đi hết. Trên kệ còn mấy hộp thức ăn nguyên vẹn.', 'The rats scattered. A few sealed tins remained on the shelf.', { items: { cannedfood: [2, 3] }, stats: { en: -6 } })], { need: { items: { torch: 1 } } }),
     op('Xông vào lấy nhanh', 'Rush in and grab what you can', [
      o(2, '{Who} vơ được hai hộp rồi chạy ra, chân bị cắn.', '{Who} grabbed two tins and ran out, leg bitten.', { items: { cannedfood: 2 }, stats: { hp: -10 } }),
      o(2, 'Lũ chuột tràn lên người {who}. {Who} thoát ra tay trắng.', 'The rats swarmed over {who}, and {who} escaped empty-handed.', { stats: { hp: -12, mo: -6 } })], { risk: true, hint: T('lũ chuột có thể cắn', 'the rats may bite') }),
     op('Đóng cửa hầm lại', 'Shut the cellar door', [o(1, '{Who} đóng cửa và đi khỏi đó.', '{Who} closed the door and left.', {})])]);

  ev('w_ruins_tank', { loc: ['ruins'], act: ['water', 'explore'] },
    'Trên nóc một tòa nhà còn đứng có bồn nước kim loại, han gỉ. Nắp bồn sẫm màu vì ẩm.',
    'On the roof of a standing building sat a rusted metal tank. Its lid was dark with damp.',
    [op('Leo lên bằng dây', 'Climb up on a rope', [
      o(3, 'Bồn còn một ít nước mưa tích lại, hơi vàng nhưng uống được.', 'The tank held some collected rainwater, a little yellow but drinkable.', { items: { water: [3, 4] }, stats: { en: -10 } }),
      o(1, 'Nước đã thối. Chuyến leo lên hóa ra vô ích.', 'The water had gone foul. The climb was for nothing.', { stats: { en: -12, mo: -4 } })], { need: { items: { rope: 1 } } }),
     op('Trèo theo ống thoát nước gỉ', 'Climb the rusted drainpipe', [
      o(2, '{Who} lên được mái và lấy nước.', '{Who} reached the roof and took water.', { items: { water: [2, 3] }, stats: { en: -14 } }),
      o(2, 'Ống gãy khi {who} đang leo giữa chừng.', 'The pipe snapped while {who} was halfway up.', { stats: { hp: -18 } })], { risk: true, hint: T('ống gỉ có thể gãy', 'the rusted pipe may snap') }),
     op('Tìm cách khác', 'Look elsewhere', [o(1, '{Who} bỏ cái bồn lại.', '{Who} left the tank be.', {})])]);

  /* ===================== SWAMP ===================== */
  ev('w_swamp_mud', { loc: ['swamp'], act: ['explore', 'mat'] },
    'Lối đi biến thành một bãi bùn xám mịn, mặt phẳng lì. Bên kia là đất khô, chỉ cách khoảng hai chục bước.',
    'The path dissolved into smooth gray mud with a flat, unbroken surface. Dry ground lay twenty paces beyond.',
    [op('Dò từng bước bằng giáo', 'Probe each step with a spear', [
      o(4, 'Mũi giáo tìm ra chỗ cứng. {Who} qua được bờ bên kia.', 'The spear found the firm ground. {Who} reached the far side.', { stats: { en: -8 } })], { need: { items: { spear: 1 } } }),
     op('Buộc dây vào gốc cây rồi đi', 'Tie off to a tree and cross', [
      o(3, '{Who} chìm tới đùi nhưng sợi dây kéo ra được.', '{Who} sank to the thigh but the rope pulled {who} out.', { stats: { en: -14 } }),
      o(1, 'Dây vững, {who} qua được dễ dàng.', 'The line held and {who} crossed easily.', { stats: { en: -5 } })], { need: { items: { rope: 1 } } }),
     op('Lội qua', 'Wade across', [
      o(2, '{Who} lún sâu rồi vùng vẫy mãi mới thoát ra, kiệt sức.', '{Who} sank deep and struggled long before breaking free, spent.', { stats: { en: -22, mo: -6 } }),
      o(2, '{Who} mất giày vào bùn, chân đầy vết xước.', '{Who} lost a boot to the mud, foot scored all over.', { stats: { hp: -10, en: -15 } }),
      o(1, 'Bùn nuốt đến ngực. {Who} bám một rễ cây và kéo mình ra.', 'The mud took {who} to the chest. {Who} caught a root and dragged free.', { stats: { hp: -20, en: -25 }, items: { cloth: -1 } })], { risk: true, hint: T('bùn có thể nuốt người', 'the mud can swallow a person') }),
     op('Đi vòng quanh đầm', 'Go around the pool', [o(1, 'Mất rất nhiều thời gian để vòng qua.', 'It cost a great deal of time to loop around.', { stats: { en: -14 } })])]);

  ev('w_swamp_mosquito', { loc: ['swamp'], act: ['rest', 'sleep', 'explore', 'water'], minDay: 2, time: 'night' },
    'Khi trời tối, một đám mây muỗi dày đặc bốc lên từ mặt nước. Tiếng vo ve nghe như một nốt nhạc nhức nhối.',
    'As darkness fell, a thick cloud of mosquitoes rose off the water. The whine was one piercing note.',
    [op('Đốt lửa khói', 'Build a smoky fire', [
      o(3, 'Khói xua đàn muỗi đi. {Who} ngủ được, dù mắt xót cay.', 'Smoke drove the swarm off. {Who} slept, though the eyes stung.', { items: { wood: -1 }, stats: { mo: 1 } })], { need: { items: { wood: 1 } } }),
     op('Quấn vải kín người', 'Wrap up in cloth', [
      o(3, 'Lớp vải chặn được phần lớn. Vài chỗ hở vẫn bị đốt.', 'The cloth blocked most of them. A few bites got through at the gaps.', { stats: { hp: -3, mo: -3 } })], { need: { items: { cloth: 1 } } }),
     op('Chịu đựng', 'Endure it', [
      o(2, '{Who} bị đốt khắp người, ngứa suốt đêm.', '{Who} was bitten all over and itched through the night.', { stats: { hp: -6, en: -10, mo: -5 } }),
      o(1, 'Hai hôm sau, {who} lên cơn sốt nhẹ.', 'Two days later a mild fever set in on {who}.', { stats: { hp: -15, en: -15 } })])]);

  ev('w_swamp_stilt', { loc: ['swamp'], act: ['explore'], minDay: 2 },
    'Phía trên mặt nước đen nhô ra một túp lều sàn gỗ, cột nghiêng. Cửa mở toang và không có tiếng động.',
    'Above the black water rose a stilt hut, its posts leaning. The door hung open and nothing stirred.',
    [op('Lội tới lục lọi', 'Wade over and search', [
      o(3, 'Trong lều còn {thing}.', 'Inside the hut {who} found {thing}.', { items: { fishline: 1, cannedfood: 1, rope: 1 }, stats: { en: -10 } }),
      o(2, 'Sàn gỗ mục sập xuống, {who} lọt xuống nước lạnh.', 'The rotten floor gave way and {who} dropped into cold water.', { stats: { hp: -10, en: -12 } })], { risk: true, hint: T('sàn có thể sập', 'the floor may give way') }),
     op('Quăng dây có móc để lấy đồ', 'Hook things out with a rope', [
      o(3, '{Who} kéo được vài món qua ngưỡng cửa mà không phải bước vào.', '{Who} dragged a few items across the threshold without going in.', { items: { rope: 1, cloth: 1, scrap: 1 }, stats: { en: -6 } })], { need: { items: { rope: 1 } } }),
     op('Chỉ nhìn rồi đi', 'Look and move on', [o(1, '{Who} nghĩ tới người từng sống ở đây rồi quay đi.', '{Who} thought of whoever had lived there and turned away.', { stats: { mo: -3 } })])],
    { slots: { thing: [sl('một ống câu và vài hộp thức ăn', 'a fishing rod and a few tins'), sl('một cái nồi sắt và vài cuộn dây', 'an iron pot and coils of line'), sl('một chiếc chiếu và chút lương khô', 'a sleeping mat and some dry rations')] } });

  ev('w_swamp_croc', { loc: ['swamp'], act: ['water', 'food', 'explore'] },
    'Một khúc gỗ nổi giữa lạch nước. Rồi nó chậm rãi quay về phía này, hai mắt nhô lên khỏi mặt nước.',
    'A log floated in the channel. Then it turned slowly, two eyes breaking the surface.',
    [op('Lùi lại từ từ khỏi bờ', 'Back away from the bank', [
      o(3, '{Who} lùi từng bước. Nó chìm xuống rồi biến mất.', '{Who} backed off step by step. It sank and vanished.', { stats: { mo: -3 } }),
      o(1, 'Nó lao lên bờ, {who} chạy thoát trong gang tấc.', 'It lunged onto the bank and {who} barely got clear.', { stats: { hp: -10, en: -10 } })]),
     op('Chống trả bằng giáo hoặc súng', 'Fight it off with a spear or pistol', [
      o(2, '{Who} đẩy lùi nó. Nó bỏ lại một đoạn đuôi, đủ thịt để ăn.', '{Who} drove it back. It left a piece behind, enough meat to eat.', { items: { meat: 2 }, stats: { en: -10 } }),
      o(2, 'Cú đớp của nó xé toạc cẳng chân {who}.', 'Its snap tore open {whose} calf.', { stats: { hp: -25, en: -10 } }),
      o(1, 'Nó kéo {who} xuống nước.', 'It dragged {who} into the water.', { stats: { hp: -70 } }, T('Bạn bị cá sấu kéo xuống nước.', 'You were dragged under by a crocodile.'))], { need: { anyOf: ['spear', 'pistol', 'bow'] }, risk: true, hint: T('rất nguy hiểm', 'extremely dangerous') }),
     op('Ném mồi nhử ra xa', 'Toss bait far down the bank', [
      o(1, 'Nó bơi theo miếng mồi. {Who} lấy nước ở phía thượng nguồn.', 'It swam after the bait. {Who} drew water upstream.', { items: { food: -1, water: 2 } })], { need: { items: { food: 1 } } })]);

  ev('w_swamp_lights', { loc: ['swamp'], act: ['rest', 'sleep', 'explore'], minDay: 3, time: 'night' },
    'Trong đêm, những đốm sáng xanh nhạt lơ lửng trên mặt nước và dịch chuyển chậm rãi. Chúng không có tiếng động.',
    'In the dark, pale green lights hung over the water and drifted slowly. They made no sound.',
    [op('Đi theo ánh sáng', 'Follow the lights', [
      o(2, 'Chúng dẫn {who} tới một gò đất khô giữa đầm, an toàn để ngủ.', 'They led {who} to a dry mound in the marsh, safe to sleep on.', { stats: { en: 6, mo: 3 } }),
      o(2, '{Who} lún xuống một vũng sâu và ướt sũng.', '{Who} stepped into a deep hole and was soaked through.', { stats: { hp: -8, en: -14, mo: -5 } })]),
     op('Soi đuốc về phía chúng', 'Shine a torch at them', [
      o(2, 'Dưới ánh đuốc, đó chỉ là khí đầm cháy leo lắt. Không gì hơn.', 'In torchlight it was only marsh gas guttering. Nothing more.', { stats: { mo: 2 } }),
      o(1, 'Khí cháy bùng lên, lửa liếm qua mu bàn tay {who}.', 'The gas flared and licked across the back of {whose} hand.', { stats: { hp: -7 } })], { need: { items: { torch: 1 } } }),
     op('Quay lưng, nằm ngủ', 'Turn your back and lie down', [
      o(3, '{Who} ngủ chập chờn, tiếng lách tách theo vào giấc mơ.', '{Who} slept in fits, the faint crackling following into dreams.', { stats: { mo: -3, en: -4 } })])]);

  ev('w_swamp_reeds', { loc: ['swamp'], act: ['food', 'mat'] },
    'Một bãi lau sậy và cỏ nến mọc dày ở mép nước. Rễ chúng trắng và mập, ngập trong bùn.',
    'Dense reeds and cattails crowded the water\'s edge. Their roots were pale and fat in the mud.',
    [op('Đào rễ bằng xẻng', 'Dig the roots with a shovel', [
      o(4, '{Who} đào được cả một giỏ rễ bột, và cắt luôn lau sậy.', '{Who} dug a full basket of starchy roots and cut reeds as well.', { items: { food: [3, 4], fiber: 2 }, stats: { en: -10 } })], { need: { items: { shovel: 1 } } }),
     op('Móc rễ bằng tay', 'Grub roots by hand', [
      o(3, 'Tay lấm bùn, {who} nhổ được vài củ.', 'Hands caked in mud, {who} pulled a few roots.', { items: { food: [1, 2] }, stats: { en: -10 } }),
      o(1, 'Một con đỉa đã bám vào cổ tay {who}.', 'A leech was already on {whose} wrist.', { items: { food: 1 }, stats: { hp: -5 } })]),
     op('Chỉ cắt sậy lấy sợi', 'Just cut reeds for fibre', [
      o(3, 'Sậy dai, dễ bện thành dây.', 'The reeds were tough and braided well.', { items: { fiber: [2, 4] }, stats: { en: -5 } })])]);

  ev('w_swamp_water', { loc: ['swamp'], act: ['water'] },
    'Nước ở đây màu trà đặc, nổi váng. Cổ họng khô rát, và đó là thứ duy nhất xung quanh.',
    'The water here was the color of strong tea, with a skin on top. The throat was raw, and this was all there was.',
    [op('Đun sôi trên lửa', 'Boil it over a fire', [
      o(4, 'Nước đun sôi và lọc qua vải. Có vị bùn nhưng đáng tin.', 'Boiled and strained through cloth. It tasted of mud but could be trusted.', { items: { wood: -1, water: [3, 4] } })], { need: { items: { wood: 1 } } }),
     op('Lọc qua vải rồi uống', 'Strain through cloth and drink', [
      o(2, 'Nước đỡ đục hơn và {who} không sao.', 'It was clearer and {who} suffered no ill effect.', { items: { water: 2 }, stats: { en: 2 } }),
      o(2, 'Một lúc sau {who} quặn bụng, nôn đến lả người.', 'Not long after, {whose} gut cramped and {who} retched until limp.', { items: { water: 2 }, stats: { hp: -14, en: -15 } })], { need: { items: { cloth: 1 } } }),
     op('Uống thẳng', 'Drink it raw', [
      o(2, '{Who} thấy dễ chịu trong chốc lát.', '{Who} felt better for a short while.', { items: { water: 1 } }),
      o(3, 'Bụng {who} đau quặn suốt nhiều giờ sau đó.', '{Who} suffered stomach cramps for hours afterwards.', { items: { water: 1 }, stats: { hp: -12, en: -14 } })], { risk: true, hint: T('có thể bị bệnh', 'illness is possible') })]);

  /* ===================== CANYON ===================== */
  ev('w_canyon_flood', { loc: ['canyon'], weather: ['rain', 'storm'], act: ['explore', 'water', 'mat'] },
    'Phía thượng nguồn có tiếng ầm ì. Đáy hẻm bắt đầu sũng nước, và mùi bùn đỏ bốc lên.',
    'A rumble built upstream. The canyon floor began to run wet, and the smell of red mud rose.',
    [op('Trèo ngay lên gờ đá cao', 'Scramble up to a high ledge', [
      o(3, 'Dòng nước dữ dội lướt qua bên dưới. {Who} an toàn nhưng run rẩy.', 'The torrent roared by below. {Who} was safe but shaking.', { stats: { en: -12, mo: -3 } }),
      o(1, '{Who} kịp trèo lên nhưng một ít đồ bị cuốn mất.', '{Who} climbed in time but some gear was swept away.', { items: { wood: -2, food: -1 }, stats: { en: -12 } })]),
     op('Neo dây lên vách rồi leo', 'Anchor a rope to the wall and climb', [
      o(1, 'Dây giúp {who} lên cao nhanh, kéo cả đồ lên theo.', 'The rope got {who} up fast, gear and all.', { stats: { en: -6 } })], { need: { items: { rope: 1 } } }),
     op('Chạy xuôi dòng tìm lối ra', 'Run downstream for a way out', [
      o(2, '{Who} tìm thấy một khe nứt dẫn lên cao vừa kịp lúc.', '{Who} found a cleft leading up just in time.', { stats: { en: -15 } }),
      o(2, 'Nước đuổi kịp, quật {who} ngã vào đá.', 'The water overtook {who} and flung {who} into the rock.', { stats: { hp: -22, en: -15 } })], { risk: true, hint: T('nước có thể đuổi kịp', 'the water may catch up') })], { w: 1.4 });

  ev('w_canyon_ledge', { loc: ['canyon'], act: ['explore'] },
    'Con đường men theo vách đá thu hẹp còn một bàn chân. Một tảng đá lớn đổ xuống và chặn nửa lối đi.',
    'The path along the wall narrowed to the width of one foot. A fallen boulder blocked half the ledge.',
    [op('Buộc dây vào móc đá và vượt qua', 'Tie off to the rock and edge past', [
      o(4, 'Có dây bảo hiểm, {who} bước qua vững chãi.', 'Secured by the rope, {who} edged past steadily.', { stats: { en: -8 } })], { need: { items: { rope: 1 } } }),
     op('Áp sát vách đá, bước từng bước', 'Hug the wall and shuffle across', [
      o(3, 'Tim đập mạnh nhưng {who} qua được.', 'Heart pounding, {who} made it.', { stats: { en: -10, mo: -2 } }),
      o(1, 'Đá dưới chân vỡ vụn. {Who} bám lại được bằng một tay, đau cánh tay.', 'The rock crumbled underfoot. {Who} caught on with one hand and wrenched the arm.', { stats: { hp: -15, en: -12 } }),
      o(1, 'Đá vỡ hẳn. {Who} không kịp nắm gì.', 'The ledge broke away. {Who} found nothing to catch.', { stats: { hp: -70 } }, DIE_FALL)], { risk: true, hint: T('rơi từ độ cao lớn', 'a long fall') }),
     op('Quay lại tìm đường khác', 'Turn back and find another way', [o(1, 'Mất nhiều thời gian nhưng an toàn.', 'It cost a good deal of time, but it was safe.', { stats: { en: -10 } })])]);

  ev('w_canyon_dwelling', { loc: ['canyon'], act: ['explore'], minDay: 2 },
    'Cách chân vách chừng mười lăm mét có những ô cửa vuông đục vào đá: một khu nhà vách đá cổ, nhìn xuống hẻm trống.',
    'Fifteen metres up the wall, square doorways were cut into the stone: an ancient cliff dwelling, watching the empty canyon.',
    [op('Leo lên bằng dây', 'Climb up on a rope', [
      o(3, 'Trong các gian phòng có vài chum gốm còn nguyên và hạt giống khô.', 'In the rooms there were a few intact clay jars and dried seeds.', { items: { seeds: 2, water: 2, stone: 2 }, stats: { en: -10 } }),
      o(1, 'Các căn phòng chỉ có bụi và tiếng gió, nhưng là chỗ trú rất tốt.', 'The rooms held only dust and wind, but made a good shelter.', { stats: { en: 6, mo: 4 } })], { need: { items: { rope: 1 } } }),
     op('Tìm lối lên bằng các hõm đá cũ', 'Find the old handholds', [
      o(2, 'Những hõm đá cổ dẫn lên. {Who} lấy được một ít đồ.', 'Old handholds led up. {Who} took a little.', { items: { seeds: 1, stone: 1 }, stats: { en: -16 } }),
      o(2, 'Một hõm vỡ ra, {who} rơi xuống đống đá.', 'A hold broke off and {who} dropped onto a rockpile.', { stats: { hp: -16, en: -10 } })], { risk: true, hint: T('có thể rơi', 'a fall is possible') }),
     op('Ngắm từ dưới rồi đi', 'Admire it from below and go', [o(1, '{Who} đứng ngắm một lúc, rồi đi tiếp.', '{Who} stood a moment, then continued.', { stats: { mo: 2 } })])]);

  ev('w_canyon_seep', { loc: ['canyon'], act: ['water', 'explore'] },
    'Vách đá có một vệt rêu xanh sẫm, nước rỉ ra từng giọt từ khe nứt.',
    'A dark green stain of moss ran down the wall, and water beaded from a crack, drop by drop.',
    [op('Hứng bằng bình', 'Catch it in a bottle', [
      o(4, 'Nước rỉ chậm nhưng lạnh và sạch. Phải đợi đến khi đầy.', 'The seep was slow but cold and clean. The wait lasted until the bottle filled.', { items: { water: [3, 4] }, stats: { en: -5 } })], { need: { anyOf: ['bottle', 'waterjug'] } }),
     op('Hứng bằng vải rồi vắt', 'Soak cloth and wring it out', [
      o(3, 'Mất khá nhiều thời gian nhưng cũng có được ít nước.', 'It took a long while but some water was gathered.', { items: { water: [1, 2] }, stats: { en: -8 } })], { need: { items: { cloth: 1 } } }),
     op('Liếm trực tiếp từ vách đá', 'Lick it straight off the rock', [
      o(2, '{Who} đỡ khát trong chốc lát.', 'It eased {whose} thirst briefly.', { stats: { en: 2 } }),
      o(2, 'Nước có vị khoáng đậm, bụng {who} cồn cào.', 'The water was heavy with minerals and {whose} stomach churned.', { stats: { hp: -6, en: -6 } })])]);

  ev('w_canyon_goat', { loc: ['canyon'], act: ['food', 'explore'], minDay: 2 },
    'Một con dê núi đứng trên mỏm đá, cách chừng ba chục bước. Nó nhìn chằm chằm, nhai chậm rãi, như đã biết đây là ai.',
    'A mountain goat stood on a rock shelf thirty paces off. It watched, chewing slowly, as if it knew exactly what it was looking at.',
    [op('Bắn cung hoặc súng', 'Shoot with bow or pistol', [
      o(3, 'Phát bắn trúng đích. Có thịt cho nhiều ngày.', 'The shot landed true. There was meat for days.', { items: { meat: [3, 4] }, stats: { mo: 5 } }),
      o(1, 'Phát bắn trượt, con dê biến mất sau mỏm đá.', 'The shot missed and the goat vanished behind the ridge.', { stats: { mo: -4 } })], { need: { anyOf: ['bow', 'pistol'] } }),
     op('Rình lại gần với giáo', 'Stalk close with a spear', [
      o(2, '{Who} áp sát được và hạ nó.', '{Who} closed the gap and brought it down.', { items: { meat: [2, 3] }, stats: { en: -14 } }),
      o(2, 'Nó nhảy khỏi tầm với, công sức đổ sông đổ bể.', 'It bounded out of reach and the effort was wasted.', { stats: { en: -16, mo: -3 } })], { need: { items: { spear: 1 } } }),
     op('Chỉ nhìn', 'Just watch it', [o(1, 'Con dê quay đi, nhẩn nha leo lên cao hơn.', 'The goat turned and climbed higher without a care.', { stats: { mo: 2 } })])]);

  ev('w_canyon_eagle', { loc: ['canyon'], act: ['food', 'explore'], minDay: 3 },
    'Trên vách đá có một tổ chim lớn bằng cành khô. Bên trong thấp thoáng những quả trứng đốm. Chim mẹ đang bay xa kiếm ăn.',
    'High on the wall sat a huge nest of dry branches. Spotted eggs showed inside. The parent was away hunting.',
    [op('Leo lên bằng dây lấy trứng', 'Rope up and take the eggs', [
      o(3, '{Who} lấy được hai quả trứng lớn và xuống an toàn.', '{Who} took two large eggs and got down safely.', { items: { eggs: 2 }, stats: { en: -14 } }),
      o(1, 'Chim mẹ quay về, cào vào lưng {who} trước khi kịp thoát.', 'The parent returned and raked {whose} back before {who} could escape.', { items: { eggs: 1 }, stats: { hp: -16, en: -10 } })], { need: { items: { rope: 1 } } }),
     op('Leo thẳng, không dây', 'Free-climb to the nest', [
      o(2, '{Who} trèo lên, lấy trứng rồi xuống.', '{Who} climbed, took eggs and descended.', { items: { eggs: 2 }, stats: { en: -20 } }),
      o(1, '{Who} tuột tay giữa chừng.', '{Who} lost grip halfway.', { stats: { hp: -60 } }, DIE_FALL),
      o(2, 'Chim mẹ lao xuống, {who} phải bỏ cuộc.', 'The parent dived and {who} gave up.', { stats: { hp: -8, en: -12 } })], { risk: true, hint: T('rơi từ độ cao lớn', 'a long fall') }),
     op('Bỏ qua', 'Leave it', [o(1, '{Who} không đủ liều để lên đó.', '{Who} was not reckless enough to try.', {})])]);

  /* ===================== CAVE ===================== */
  ev('w_cave_bats', { loc: ['cave'], act: ['explore'] },
    'Trần hang treo kín dơi, tiếng rít khẽ lan khắp. Dưới sàn là lớp phân dày, mùi nồng nặc.',
    'The ceiling was packed with bats, a faint chittering filling the dark. The floor was deep in guano and the smell was thick.',
    [op('Đưa đuốc qua, đi nhanh', 'Pass through with a torch held high', [
      o(3, 'Bầy dơi lao tung nhưng không đụng tới ai. {Who} qua được.', 'The colony burst overhead but touched no one. {Who} got through.', { stats: { en: -5 } }),
      o(1, 'Một con dơi đập vào mặt {who}, cào xước má.', 'A bat slammed {whose} face and scratched the cheek.', { stats: { hp: -4 } })], { need: { anyOf: ['torch', 'lantern'] } }),
     op('Rón rén đi sát tường', 'Creep along the wall', [
      o(2, '{Who} đi qua mà không đánh thức chúng.', '{Who} passed without waking them.', { stats: { en: -8 } }),
      o(2, 'Cả bầy bay tán loạn, {who} ngã giữa bóng đen và phân.', 'The whole colony burst and {who} fell in the black, in the guano.', { stats: { hp: -8, mo: -5 } })]),
     op('Bắt vài con để ăn', 'Catch a few to eat', [
      o(2, '{Who} bắt được vài con. Thịt ít, mùi khó chịu, nhưng no bụng.', '{Who} caught a few. Little meat, a foul smell, but it filled the stomach.', { items: { food: 2 }, stats: { mo: -4 } }),
      o(1, '{Who} bị cắn và ốm nhẹ sau đó.', '{Who} was bitten and fell mildly ill afterwards.', { stats: { hp: -12, en: -8 } })], { need: { items: { net: 1 } } })]);

  ev('w_cave_pool', { loc: ['cave'], act: ['water', 'food'] },
    'Một hồ ngầm tối đen và trong vắt. Những con cá trắng không mắt lờ đờ bơi dưới đáy.',
    'An underground pool, black and perfectly clear. White, eyeless fish drifted near the bottom.',
    [op('Thả lưới', 'Drop a net', [
      o(4, 'Lưới kéo lên đầy những con cá nhỏ trắng như sữa.', 'The net came up full of small milk-white fish.', { items: { fish: [3, 5] }, stats: { en: -6 } })], { need: { items: { net: 1 } } }),
     op('Múc nước uống', 'Scoop water to drink', [
      o(3, 'Nước lạnh buốt và ngọt. Bình nào cũng được đổ đầy.', 'The water was bitterly cold and sweet. Every container was filled.', { items: { water: [2, 4] } }),
      o(1, 'Nước có vị kim loại lạ, bụng {who} sôi lên.', 'It tasted oddly of metal and {whose} stomach rolled.', { items: { water: 1 }, stats: { hp: -6 } })]),
     op('Bắt cá bằng tay', 'Catch fish by hand', [
      o(2, 'Cá chậm chạp. {Who} túm được vài con.', 'The fish were sluggish. {Who} grabbed a few.', { items: { fish: [1, 2] }, stats: { en: -8 } }),
      o(2, '{Who} trượt chân xuống nước băng lạnh.', '{Who} slipped into the freezing water.', { stats: { hp: -6, en: -14 } })])]);

  ev('w_cave_squeeze', { loc: ['cave'], act: ['explore'], minDay: 2 },
    'Hang thu hẹp thành một khe vừa đủ cho người nằm nghiêng. Từ phía bên kia có gió thổi ra, nghĩa là có chỗ rộng.',
    'The passage narrowed to a slot that fit a person on their side. A faint draught blew from the far end, which meant space beyond.',
    [op('Buộc dây vào người và chui qua', 'Tie a rope on and crawl through', [
      o(4, 'Có dây, {who} bình tĩnh hơn. Bên kia là một hốc rộng còn nguyên đồ của ai đó.', 'The rope steadied {who}. Beyond was a chamber still holding someone\'s gear.', { items: { cannedfood: 1, scrap: 2, cloth: 1 }, stats: { en: -10 } })], { need: { items: { rope: 1 } } }),
     op('Chui qua, thở ra hết cỡ', 'Squirm through, breathing out', [
      o(3, '{Who} bị kẹt một lúc rồi bật ra, đầy trầy xước.', '{Who} stuck for a while, then popped free, scraped all over.', { stats: { hp: -6, en: -14, mo: -3 } }),
      o(1, '{Who} kẹt hẳn. Nỗi hoảng sợ ập đến, và phải rất lâu mới thoát ra được.', '{Who} jammed fast. Panic flooded in, and it took a very long time to wriggle free.', { stats: { hp: -14, en: -25, mo: -10 } })], { risk: true, hint: T('có thể bị kẹt', 'getting stuck is possible') }),
     op('Quay lại', 'Turn back', [o(1, '{Who} lùi ra khỏi khe, nhẹ nhõm.', '{Who} backed out of the slot, relieved.', { stats: { mo: -2 } })])]);

  ev('w_cave_torch', { loc: ['cave'], act: ['explore'], has: ['torch'] },
    'Ngọn đuốc yếu dần, ngọn lửa cúi xuống và co lại. Bóng tối bắt đầu nuốt các vách hang.',
    'The torch was guttering, the flame bowing low and shrinking. The dark began to swallow the walls.',
    [op('Châm đuốc mới', 'Light a fresh torch', [
      o(1, 'Ngọn đuốc mới bừng lên. Công việc tiếp tục trong ánh sáng đều đặn.', 'The fresh torch flared up. The work went on in steady light.', { items: { torch: -1 } })], { need: { items: { torch: 2 } } }),
     op('Thổi nhẹ để nuôi lửa', 'Coax it with a breath', [
      o(2, 'Ngọn lửa hồi lại một chút, đủ để đi tiếp một đoạn.', 'The flame recovered a little, enough to go on a while.', { stats: { en: -6 } }),
      o(2, 'Đuốc tắt hẳn. {Who} phải lần mò ra theo tường.', 'The torch died. {Who} groped out along the wall.', { items: { torch: -1 }, stats: { hp: -6, en: -14, mo: -6 } })]),
     op('Đổ nhiên liệu vào đuốc', 'Soak it with fuel', [
      o(1, 'Ngọn đuốc bùng sáng và cháy rất lâu.', 'The torch roared up and burned a long while.', { items: { fuel: -1 }, stats: { mo: 3 } })], { need: { items: { fuel: 1 } } })]);

  ev('w_cave_drip', { loc: ['cave'], act: ['water', 'rest', 'sleep'] },
    'Từ nhũ đá, nước nhỏ từng giọt xuống một vũng đá vôi. Tiếng tí tách vang đều trong im lặng.',
    'From a stalactite, water fell drop by drop into a limestone basin. The ticking echoed steadily in the silence.',
    [op('Đặt bình và chờ', 'Set a bottle and wait', [
      o(3, 'Sau vài giờ, bình nước sạch đã đầy.', 'After some hours there was a bottle of clean water.', { items: { water: [2, 3] }, stats: { en: -4 } })], { need: { anyOf: ['bottle', 'waterjug'] } }),
     op('Úp bàn tay hứng', 'Cup the hands', [
      o(3, '{Who} uống từng ngụm. Không nhiều, nhưng đủ cho hôm nay.', '{Who} drank in sips. Not much, but enough for today.', { items: { water: 1 }, stats: { en: 3 } }),
      o(1, 'Trần hang rung nhẹ, một mảnh đá vụn rơi vào đầu {who}.', 'The roof shivered and a shard of rock dropped on {whose} head.', { stats: { hp: -6 } })]),
     op('Nằm xuống nghe nước rơi', 'Lie down and listen to the drops', [
      o(2, 'Tiếng nhỏ giọt ru {who} vào giấc ngủ sâu.', 'The dripping lulled {who} into deep sleep.', { stats: { en: 10, mo: 3 } }),
      o(1, '{Who} mơ thấy mưa, tỉnh dậy trong bóng tối hoàn toàn và hoảng sợ.', '{Who} dreamed of rain and woke in complete dark, in a panic.', { stats: { mo: -6 } })])]);

  ev('w_cave_cache', { loc: ['cave'], act: ['explore'], minDay: 2 },
    'Ở một ngách hang có {thing}, phủ lớp bụi dày. Ai đó đã giấu đồ ở đây rồi không bao giờ quay lại.',
    'In a side chamber sat {thing}, thick with dust. Someone had hidden supplies here and never came back for them.',
    [op('Cậy bằng xà beng', 'Pry it open with a crowbar', [
      o(4, 'Nắp bật ra. Bên trong có đủ thứ dùng được.', 'The lid popped. Inside was a useful mix of supplies.', { items: { lantern: 1, cannedfood: 2, fuel: 1 } })], { need: { anyOf: ['crowbar', 'pickaxe', 'axe'] } }),
     op('Mở bằng tay', 'Open it by hand', [
      o(3, 'Nắp không khóa. {Who} lấy được vài món.', 'The lid was not locked. {Who} took a few things.', { items: { cannedfood: 1, cloth: 1, rope: 1 } }),
      o(1, 'Hộp chỉ có xương và mảnh vải mục.', 'The box held only bones and rotted rags.', { stats: { mo: -6 } })]),
     op('Để nguyên', 'Leave it', [o(1, '{Who} thấy nó thuộc về người đã cất nó.', 'It felt to {who} like it belonged to whoever had left it.', { stats: { mo: -1 } })])],
    { slots: { thing: [sl('một hòm gỗ bọc sắt', 'an iron-bound chest'), sl('một thùng sắt đậy kín', 'a sealed steel drum'), sl('một ba lô vải dầu', 'an oilcloth pack'), sl('một hộp dụng cụ của thợ mỏ', 'a miner\'s toolbox')] } });

  /* ===================== GENERIC ===================== */
  ev('w_gen_rainstart', { weather: ['rain'], act: ['water', 'rest', 'build'] },
    'Những hạt mưa đầu tiên rơi lộp độp xuống cát và lá. Chỉ vài phút sau, mưa đã đổ xối xả.',
    'The first fat drops pattered on sand and leaves. Within minutes the rain was coming down in sheets.',
    [op('Căng bạt hứng nước', 'Spread a tarp to catch it', [
      o(1, 'Bạt đầy nước nhanh chóng.', 'The tarp filled quickly.', { items: { water: [5, 6] } })], { need: { items: { tarp: 1 } } }),
     op('Hứng bằng mọi vật chứa', 'Set out every container', [
      o(3, '{Who} đặt bình, chai, vải khắp nơi.', '{Who} set out bottles, tins and cloth everywhere.', { items: { water: [2, 4] } })], { need: { anyOf: ['bottle', 'waterjug', 'cloth'] } }),
     op('Trú mưa và nghỉ ngơi', 'Shelter and rest', [
      o(3, 'Tiếng mưa trên mái khiến {who} dễ ngủ.', 'The sound of rain on the roof made sleep easy for {who}.', { stats: { en: 8, mo: 2 } }),
      o(1, 'Mưa tạt vào chỗ trú, đồ đạc ẩm ướt.', 'Rain drove into the shelter and soaked the belongings.', { stats: { en: -4, mo: -4 } })])], { repeat: true });

  ev('w_gen_stormnight', { weather: ['storm'], act: ['rest', 'sleep', 'build'] },
    'Gió gào, chỗ trú rung bần bật. Một tia chớp đánh xuống rất gần, và tiếng sấm làm điếc tai trong giây lát.',
    'The wind howled and the camp shuddered. Lightning struck close and the thunder deafened {who} for a moment.',
    [op('Chằng thêm dây và bạt', 'Lash everything down with rope and tarp', [
      o(3, 'Chỗ trú trụ vững qua cơn bão.', 'The camp held through the storm.', { items: { rope: -1 }, stats: { en: -6 } })], { need: { items: { rope: 1, tarp: 1 } } }),
     op('Giữ chặt cột chống', 'Hold the posts', [
      o(2, '{Who} kiệt sức nhưng chỗ trú vẫn còn.', '{Who} was exhausted but the shelter stood.', { stats: { en: -18, mo: -3 } }),
      o(2, 'Một nửa mái bay mất.', 'Half the roof tore away.', { camp: { shelter: -1 }, stats: { en: -14, mo: -6 } })]),
     op('Bò ra chỗ trũng thấp nằm sát đất', 'Lie flat in a low hollow', [
      o(2, '{Who} sống sót qua cơn bão, ướt đẫm nhưng nguyên vẹn.', '{Who} got through the storm soaked but whole.', { stats: { en: -12, mo: -4 } }),
      o(1, 'Nước dồn xuống hố, {who} ướt lạnh tới xương.', 'Water funneled into the hollow and chilled {who} to the bone.', { stats: { hp: -10, en: -14 } })])], { repeat: true, w: 1.3 });

  ev('w_gen_heat', { weather: ['heat'], act: ['explore', 'mat', 'food'], time: 'day' },
    'Hơi nóng đè xuống như một tấm chăn. Da khô ráp, môi nứt nẻ, và mồ hôi bay hơi gần như tức thì.',
    'The heat pressed down like a blanket. Skin was dry, lips cracked, and sweat evaporated almost at once.',
    [op('Nghỉ trong bóng râm tới chiều', 'Rest in shade until evening', [
      o(3, '{Who} mất một khoảng giữa ngày nhưng giữ được sức.', '{Who} lost the middle of the day but kept {whose} strength.', { items: { water: -1 }, stats: { en: 6 } })]),
     op('Che người bằng vải và làm việc', 'Cover up with cloth and keep working', [
      o(3, 'Vải che nắng giúp {who} chịu được thêm.', 'The cloth shielded {who} enough to carry on.', { stats: { en: -8 } })], { need: { items: { cloth: 1 } } }),
     op('Cứ làm việc bình thường', 'Work on regardless', [
      o(2, '{Who} kiệt sức và choáng váng.', '{Who} tired and grew dizzy.', { stats: { hp: -6, en: -18 } }),
      o(1, '{Who} gục xuống, hoa mắt và buồn nôn.', '{Who} collapsed, vision spotting, nauseous.', { stats: { hp: -16, en: -25 } })])], { repeat: true });

  ev('w_gen_coldsnap', { weather: ['cold'], act: ['rest', 'sleep', 'explore', 'mat'], time: 'night' },
    'Trời tối nhanh và cái lạnh bám vào mọi thứ. Hơi thở đóng thành sương, nước trong bình bắt đầu kết váng băng.',
    'Darkness came fast and the cold clung to everything. Breath turned to frost and a skin of ice formed in the water.',
    [op('Nhóm lửa và ngồi sát', 'Light a fire and sit close', [
      o(4, 'Lửa giữ {who} ấm cho tới sáng.', 'The fire kept {who} warm until morning.', { items: { wood: -2 }, stats: { en: 4, mo: 3 } })], { need: { items: { wood: 2 } } }),
     op('Quấn chăn', 'Bundle in a blanket', [
      o(1, 'Tấm chăn đủ ngăn lạnh.', 'The blanket was enough to hold the cold off.', { stats: { en: 4 } })], { need: { items: { blanket: 1 } } }),
     op('Co người lại chịu lạnh', 'Curl up and bear it', [
      o(3, '{Who} ngủ rất ít, người cứng đờ khi trời sáng.', '{Who} slept very little and woke stiff.', { stats: { hp: -6, en: -14, mo: -4 } }),
      o(1, 'Cái lạnh gặm vào tay chân. {Who} lo cho các ngón tay.', 'The cold gnawed at hands and feet. {Who} worried about the fingers.', { stats: { hp: -12, en: -14 } })])], { repeat: true });

  ev('w_gen_fog', { weather: ['fog'], act: ['explore', 'food', 'mat'] },
    'Sương mù dày đến mức chỉ thấy được vài bước. Âm thanh trở nên lạ: gần như xa, xa như gần.',
    'The fog was thick enough that only a few steps could be seen. Sounds turned strange: near seeming far, far seeming near.',
    [op('Dùng la bàn giữ hướng', 'Hold a heading by compass', [
      o(3, '{Who} đi đúng hướng và còn phát hiện được vài thứ.', '{Who} kept the heading and even turned up a few things.', { items: { scrap: 1, fiber: 1 } })], { need: { items: { compass: 1 } } }),
     op('Chờ sương tan', 'Wait for it to clear', [
      o(3, 'Sương tan sau vài giờ. Mất thời gian nhưng không sao.', 'The fog lifted after a few hours. Time was lost but nothing else.', { stats: { en: 3, mo: -2 } })]),
     op('Mò đi tiếp', 'Feel the way on', [
      o(2, '{Who} đi lòng vòng và trở về điểm xuất phát.', '{Who} walked in circles and returned to the starting point.', { stats: { en: -12, mo: -5 } }),
      o(1, '{Who} vấp phải một hố ẩn trong sương.', '{Who} caught a foot in a hole hidden by the fog.', { stats: { hp: -10, en: -8 } })])], { repeat: true });

  ev('w_gen_footsteps', { minDay: 2, act: ['rest', 'sleep'], time: 'night' },
    'Giữa đêm có tiếng bước chân nhẹ quanh trại: lạo xạo, ngừng lại, rồi lại lạo xạo. Rồi không còn gì nữa.',
    'In the middle of the night soft steps sounded around camp: a crunch, a pause, another crunch. Then nothing.',
    [op('Lặng lẽ cầm vũ khí và chờ', 'Take a weapon and wait', [
      o(3, '{Who} thức đến sáng. Chỉ có dấu chân một con vật nhỏ quanh chỗ đồ ăn.', '{Who} stayed awake until dawn. The only sign was small animal tracks near the food.', { stats: { en: -10, mo: 1 } }),
      o(1, 'Một bóng đen vọt vào trại, {who} xua nó đi bằng vũ khí.', 'A dark shape bolted into camp and {who} drove it off with a weapon.', { stats: { en: -8 } })], { need: { anyOf: ['spear', 'machete', 'pistol', 'knife', 'axe'] } }),
     op('Thắp đèn xem sao', 'Light a lantern and look', [
      o(2, 'Ánh đèn hắt ra hai đốm mắt rồi chúng biến mất.', 'The light caught two glowing eyes, then they were gone.', { stats: { mo: 2 } })], { need: { anyOf: ['lantern', 'torch'] } }),
     op('Nằm im nghe ngóng', 'Lie still and listen', [
      o(3, '{Who} thức trắng, tim đập thình thịch. Sáng ra không mất gì.', '{Who} lay awake, heart hammering. By morning nothing was gone.', { stats: { en: -12, mo: -4 } }),
      o(2, 'Sáng ra, đồ ăn bị lục tung.', 'By morning the food had been raided.', { items: { food: -2 }, stats: { mo: -5 } })])], { repeat: true });

  ev('w_gen_stars', { minDay: 2, act: ['rest', 'sleep'], time: 'night' },
    'Trời đêm quang đãng. Cả dải ngân hà trải ngang đầu, rõ đến mức gần như có tiếng.',
    'The night sky was clear. The whole Milky Way spread overhead, so bright it almost seemed to hum.',
    [o(3, '{Who} nằm ngắm đến khi ngủ thiếp đi, lòng bình lặng lạ thường.', '{Who} lay watching until falling asleep, strangely at peace.', { stats: { mo: 8, en: 4 } }),
     o(2, '{Who} nghĩ về những người ở nhà. Nỗi nhớ khiến {who} trằn trọc rất lâu.', '{Who} thought of the people at home. The longing kept {who} awake a long while.', { stats: { mo: -6, en: -4 } }),
     o(1, 'Một vì sao băng lướt qua. {Who} không dám ước điều gì, chỉ thở ra.', 'A shooting star slid by. {Who} made no wish, only breathed out.', { stats: { mo: 4 } })], { repeat: true });

  ev('w_gen_feverdream', { minDay: 3, act: ['rest', 'sleep'], lowHp: 60 },
    '{Who} ngủ mê và mơ thấy mình đang ngồi bên bàn ăn quen thuộc. Mọi người nói chuyện nhưng không nghe được lời nào.',
    '{Who} slept fitfully and dreamed of sitting at a familiar table. Everyone talked, and not a word could be heard.',
    [o(2, '{Who} tỉnh dậy với một cảm giác ấm áp kỳ lạ.', '{Who} woke with a strange warmth.', { stats: { mo: 8 } }),
     o(2, '{Who} tỉnh dậy ướt mồ hôi, không nhớ mình đang ở đâu trong vài giây.', '{Who} woke drenched in sweat, not knowing where {who} was for several seconds.', { stats: { mo: -7, en: -4 } }),
     o(1, 'Trong mơ, {who} nhớ ra một chi tiết hữu ích: nơi mình đã để quên một thứ.', 'In the dream {who} remembered a useful detail: where something had been left behind.', { items: { cloth: 1, rope: 1 } })], { repeat: true });

  ev('w_gen_ankle', { act: ['explore', 'mat', 'food', 'water'], minDay: 2 },
    'Bàn chân {who} lún xuống một hốc đất. Có tiếng rắc khẽ, rồi cơn đau chạy từ mắt cá lên đầu gối.',
    '{Who} dropped a foot into a hollow in the ground. There was a soft crack, then pain ran from ankle to knee.',
    [op('Quấn băng và nghỉ', 'Bind it and rest', [
      o(3, 'Cổ chân được quấn chặt, {who} đi cà nhắc nhưng vẫn đi được.', 'The ankle was bound tight and {who} limped on.', { items: { bandage: -1 }, stats: { hp: -5, en: -6 } })], { need: { items: { bandage: 1 } } }),
     op('Chườm lạnh, kê cao chân', 'Cool it and prop it up', [
      o(3, 'Sau vài giờ cổ chân bớt sưng. {Who} vẫn phải đi chậm.', 'The ankle went down after a few hours. {Who} still had to move slowly.', { stats: { hp: -8, en: -10 } }),
      o(1, 'Chỉ là bong gân nhẹ, nghỉ một lúc là đỡ.', 'Only a mild sprain; a rest settled it.', { stats: { hp: -3, en: -4 } })]),
     op('Cắn răng đi tiếp', 'Grit your teeth and go on', [
      o(2, 'Cơn đau tăng dần. Đến cuối việc, {who} gần như không đứng nổi.', 'The pain mounted. By the end of the task {who} could barely stand.', { stats: { hp: -14, en: -16, mo: -4 } }),
      o(1, '{Who} cứ đi mãi và dần quen cơn đau.', '{Who} walked on and slowly got used to it.', { stats: { hp: -8, en: -10 } })])], { repeat: true });

  ev('w_gen_infected', { minDay: 3, act: ['rest', 'sleep', 'explore', 'mat'] },
    'Vết cắt cũ ở tay {who} đỏ lên, nóng và đập theo nhịp tim. Một vệt đỏ mảnh bắt đầu lan lên cổ tay.',
    'An old cut on {whose} hand had gone red, hot, pulsing with the heartbeat. A thin red streak crept toward the wrist.',
    [op('Uống kháng sinh', 'Take antibiotics', [
      o(1, 'Sau hai ngày vết nhiễm trùng lui hẳn.', 'Within two days the infection receded completely.', { items: { antibiotics: -1 }, stats: { hp: 8 } })], { need: { items: { antibiotics: 1 } } }),
     op('Rửa sạch, đắp thuốc và băng', 'Clean it, dress it with medicine', [
      o(3, 'Vết thương dịu dần sau khi được chăm đúng cách.', 'The wound settled once properly tended.', { items: { medicine: -1, bandage: -1 }, stats: { hp: 6 } })], { need: { items: { medicine: 1, bandage: 1 } } }),
     op('Rửa bằng nước và rạch nặn mủ', 'Wash with water and drain it', [
      o(2, 'Đau điếng, nhưng mủ chảy ra và vết thương đỡ hơn.', 'It hurt badly, but the pus drained and the wound was better for it.', { items: { water: -1 }, stats: { hp: -6, mo: -3 } }),
      o(2, 'Vết nhiễm lan, {who} lên cơn sốt.', 'The infection spread and a fever took hold of {who}.', { items: { water: -1 }, stats: { hp: -18, en: -14 } })], { need: { items: { water: 1 }, anyOf: ['knife', 'machete'] } }),
     op('Mặc kệ', 'Ignore it', [
      o(2, 'Vết thương ngày một tệ hơn.', 'The wound worsened by the day.', { stats: { hp: -14, en: -10 } }),
      o(1, 'Cơ thể tự chống lại và cơn sốt hạ dần.', 'The body fought it off and the fever slowly broke.', { stats: { hp: -6, en: -8 } })])], { repeat: true });

  ev('w_gen_stomach', { minDay: 2, act: ['food', 'water', 'rest'] },
    'Bụng {who} thắt lại từng cơn. Có thứ gì đó đã ăn hoặc uống không hợp, và cơn buồn nôn dâng lên nhanh.',
    'Cramps tightened {whose} gut in waves. Something eaten or drunk had not agreed with {who}, and the nausea rose fast.',
    [op('Nghỉ ngơi, uống nước từng ngụm', 'Rest and sip water', [
      o(3, 'Sau vài giờ cơn đau bụng dịu dần.', 'After some hours the cramps eased.', { items: { water: -1 }, stats: { hp: -4, en: -6 } })], { need: { items: { water: 1 } } }),
     op('Uống thuốc', 'Take medicine', [
      o(1, 'Thuốc có tác dụng nhanh. Chỉ sau một giờ đã đỡ.', 'The medicine worked fast. Relief came within the hour.', { items: { medicine: -1 }, stats: { hp: 5 } })], { need: { items: { medicine: 1 } } }),
     op('Ráng chịu và tiếp tục làm việc', 'Bear it and keep working', [
      o(2, '{Who} gập người nôn khan nhiều lần, mất hết thời gian của việc đang làm.', '{Who} doubled over retching again and again, losing hours of the task.', { stats: { hp: -8, en: -18 } }),
      o(1, 'Cơn đau qua nhanh hơn dự đoán.', 'It passed faster than expected.', { stats: { hp: -4, en: -8 } })])], { repeat: true });

  ev('w_gen_stray', { minDay: 2, act: ['rest', 'sleep', 'explore', 'food'], time: 'night' },
    'Một {animal} gầy trơ xương lảng vảng ở rìa trại trong bóng tối, mắt dán vào chỗ đồ ăn nhưng không dám lại gần.',
    'A starved {animal} lingered at the edge of camp in the dark, eyes fixed on the food but unwilling to come closer.',
    [op('Chia cho nó một ít đồ ăn', 'Share a little food', [
      o(2, 'Nó ăn ngấu nghiến rồi ngồi cạnh {who}. Có bầu bạn khiến đêm bớt dài.', 'It gulped it down and sat beside {who}. Company made the night shorter.', { items: { food: -1 }, stats: { mo: 8 } }),
      o(2, 'Nó chộp thức ăn rồi biến mất vào bóng tối.', 'It snatched the food and vanished into the dark.', { items: { food: -1 }, stats: { mo: -2 } })], { need: { items: { food: 1 } } }),
     op('Xua nó đi', 'Drive it off', [
      o(3, 'Nó lùi dần rồi biến mất.', 'It backed away and was gone.', {}),
      o(1, 'Nó gầm gừ rồi cắn vào tay {who} trước khi chạy.', 'It snarled and bit {whose} hand before running.', { stats: { hp: -8 } })]),
     op('Bắt nó làm thức ăn', 'Take it for food', [
      o(2, 'Có một bữa thịt, nhưng chẳng ai thấy vui.', 'There was a meal of meat, and no pleasure in it.', { items: { meat: 1 }, stats: { mo: -8 } }),
      o(2, 'Nó lẩn nhanh hơn dự đoán và để lại vết cào trên tay {who}.', 'It slipped away faster than expected, leaving a scratch on {whose} arm.', { stats: { hp: -6, mo: -3 } })], { need: { anyOf: ['knife', 'spear', 'machete', 'pistol', 'net'] } })],
    { slots: { animal: [sl('con chó hoang', 'wild dog'), sl('con cáo', 'fox'), sl('con mèo rừng', 'wildcat'), sl('con lợn rừng con', 'young wild pig')] } });

  ev('w_gen_wreckage', { act: ['explore'], minDay: 1 },
    '{Who} tình cờ thấy {thing} nằm lẻ loi, dấu hiệu của một tai nạn nào đó từ trước.',
    '{Who} came across {thing} lying alone, a sign of some accident from before.',
    [op('Lục soát cẩn thận', 'Search it carefully', [
      o(3, '{Who} lượm được vài thứ còn dùng được.', '{Who} salvaged a few usable things.', { items: { scrap: [1, 2], cloth: 1 } }),
      o(2, '{Who} tìm được một hộp đồ ăn đóng hộp mắc dưới đống đổ nát.', '{Who} found a tin of food wedged beneath the debris.', { items: { cannedfood: 1 } }),
      o(1, 'Kim loại sắc cứa sâu vào tay {who}.', 'Sharp metal cut {whose} hand deeply.', { stats: { hp: -10 } })]),
     op('Tháo vật liệu bằng xà beng', 'Strip materials with a crowbar', [
      o(3, 'Xà beng giúp {who} gỡ ra được nhiều thứ hơn.', 'The crowbar let {who} strip a good deal more.', { items: { scrap: [2, 4], wood: 2 } })], { need: { anyOf: ['crowbar', 'axe', 'machete'] } }),
     op('Bỏ đi', 'Leave it', [o(1, '{Who} không muốn nhìn lâu.', '{Who} did not want to look too long.', {})])],
    { slots: { thing: [sl('một cánh máy bay gãy', 'a broken aircraft wing'), sl('một thùng container han gỉ', 'a rusted shipping container'), sl('một chiếc xuồng cứu sinh lật úp', 'an overturned lifeboat'), sl('một chiếc xe tải bỏ lại', 'an abandoned truck')] } });

  ev('w_gen_lost', { minDay: 2, act: ['explore', 'mat', 'food'], has: ['rope'] },
    'Khi dừng nghỉ, {who} sờ tay lên túi và nhận ra mất {thing}. Có thể đã rơi dọc đường.',
    'When {who} stopped to rest, {thing} turned out to be missing from the pack. It may have fallen out along the way.',
    [op('Quay lại đường cũ tìm', 'Retrace the steps', [
      o(2, '{Who} tìm lại được ở một bụi cây, nhưng tốn gần hết thời gian.', '{Who} found it in a bush, but it cost most of the time.', { stats: { en: -14 } }),
      o(2, '{Who} không thấy gì cả và trở về mệt phờ.', '{Who} found nothing and returned worn out.', { items: { rope: -1 }, stats: { en: -14, mo: -5 } })]),
     op('Chấp nhận mất', 'Accept the loss', [
      o(1, '{Who} buông bỏ và tiếp tục.', '{Who} let it go and carried on.', { items: { rope: -1 }, stats: { mo: -3 } })])],
    { slots: { thing: [sl('cuộn dây', 'the coil of rope'), sl('đoạn dây buộc', 'a length of line'), sl('sợi dây thừng', 'the rope')] } });

  ev('w_gen_luck', { act: ['explore', 'food', 'mat'], minDay: 1 },
    'Dưới một tảng đá có một vật nhỏ phản chiếu ánh sáng. {Who} cúi xuống nhặt nó lên.',
    'Beneath a rock something small caught the light. {Who} stooped and picked it up.',
    [o(3, 'Một gói khẩu phần quân đội còn niêm phong.', 'A sealed military ration pack.', { items: { mre: 1 }, stats: { mo: 4 } }),
     o(2, 'Một cái bật lửa dùng dở và một cuộn băng dính. Rất hữu ích.', 'A half-used lighter and a roll of tape. Very useful.', { items: { flint: 1, fiber: 2 }, stats: { mo: 2 } }),
     o(2, 'Một con dao gấp còn tốt, gỉ nhẹ.', 'A folding knife in decent shape, lightly rusted.', { items: { knife: 1 } }),
     o(1, 'Một bức ảnh gia đình nhàu nát của ai đó. {Who} giữ lấy.', 'A crumpled family photograph belonging to someone else. {Who} kept it.', { items: { photo: 1 }, stats: { mo: -2 } })], { repeat: true });

  ev('w_gen_ration', { minDay: 3, has: ['food'], act: ['rest', 'food'] },
    'Số lương thực còn lại được đếm lại. Nếu cứ ăn như bây giờ thì không đủ cho nhiều ngày. Phải đưa ra một quyết định.',
    'What was left of the food was counted again. At the present rate it would not last many days. A decision had to be made.',
    [op('Giảm khẩu phần một nửa', 'Halve the rations', [
      o(3, 'Ăn ít hơn. Bụng cồn cào nhưng thức ăn kéo dài hơn.', 'Eating less left the stomach gnawing but made the food last longer.', { stats: { en: -10, mo: -6 } })]),
     op('Ăn như thường', 'Eat as usual', [
      o(3, '{Who} ăn đủ no và thấy khá hơn, dù lòng vẫn lo.', '{Who} ate enough and felt steadier, though the worry stayed.', { items: { food: -1 }, stats: { en: 6, mo: 4 } })]),
     op('Gom hết ăn một bữa thật no', 'Eat everything in one real meal', [
      o(2, '{Who} ăn tới no căng. Cả người ấm lên nhưng ngày mai trống rỗng.', '{Who} ate until full. The body warmed, but tomorrow was empty.', { items: { food: -3 }, stats: { en: 14, mo: 8 } }),
      o(1, 'Ăn quá nhiều sau thời gian đói khiến {who} đau bụng.', 'Eating so much after hunger knotted {whose} stomach.', { items: { food: -3 }, stats: { hp: -6, en: 8, mo: 4 } })])], { repeat: true });

  ev('w_gen_exhaust', { minDay: 3, act: ['explore', 'mat', 'build'] },
    'Chân {who} bỗng nặng như đeo chì. Đầu óc mờ đi, những việc đơn giản cũng khiến {who} thở dốc.',
    'Suddenly {whose} legs felt weighted with lead. The mind blurred and even simple tasks left {who} breathless.',
    [op('Nghỉ hẳn một lúc', 'Stop and rest properly', [
      o(3, '{Who} ngủ như chết. Khi tỉnh người nhẹ hơn.', '{Who} slept like the dead and woke lighter.', { stats: { en: 16, mo: 2 } })]),
     op('Uống một chút rượu hoặc ăn đồ ngọt', 'Take a stimulant or sweet', [
      o(2, 'Chút ngọt khiến {who} tỉnh lại.', 'A little sweetness brought {who} around.', { items: { food: -1 }, stats: { en: 12 } })], { need: { anyOf: ['fruit', 'berries', 'liquor'] } }),
     op('Cố gắng làm tiếp', 'Push through', [
      o(2, '{Who} làm xong việc nhưng đầu óc quay cuồng.', '{Who} finished the task but the head spun.', { stats: { en: -14, hp: -4 } }),
      o(1, '{Who} mắc lỗi và làm hỏng một thứ.', '{Who} made a mistake and ruined something.', { items: { fiber: -1, wood: -1 }, stats: { en: -10, mo: -4 } })])], { repeat: true });

  ev('w_gen_dreamhome', { minDay: 4, act: ['rest', 'sleep'], time: 'night' },
    'Trong mơ, {who} nghe thấy tiếng gọi tên mình, rất quen, từ rất xa. {Who} tỉnh dậy giữa đêm và chỉ nghe thấy gió.',
    'In a dream {who} heard a name called, a very familiar voice, very far off. {Who} woke in the night to the wind.',
    [o(3, '{Who} nằm yên thật lâu, chỉ nghe thấy gió. Nhưng chút ấm áp trong lòng vẫn còn.', '{Who} lay still for a long time, hearing only wind. But a small warmth stayed.', { stats: { mo: 6 } }),
     o(2, '{Who} không thể ngủ lại. Nỗi nhớ nhà đè nặng đến sáng.', '{Who} could not sleep again. Homesickness weighed on {who} until dawn.', { stats: { mo: -8, en: -6 } })], { repeat: true });

  ev('w_gen_note', { minDay: 2, act: ['explore'] },
    '{Who} tìm thấy một mẩu giấy nhét trong {thing}. Chữ viết nguệch ngoạc, vội vã.',
    '{Who} found a scrap of paper tucked into {thing}. The writing was scrawled and hurried.',
    [op('Đọc kỹ và làm theo', 'Read it closely and follow it', [
      o(2, 'Tờ giấy chỉ về một chỗ giấu đồ cách đây không xa. Mọi thứ đúng như được ghi.', 'The note pointed to a stash not far away. It was there as described.', { items: { cannedfood: 1, rope: 1, medicine: 1 }, stats: { en: -8 } }),
      o(2, 'Ghi chú dẫn tới một chỗ trống trơn. Ai đó đã đến trước.', 'The note led to an empty spot. Someone had got there first.', { stats: { en: -10, mo: -5 } })]),
     op('Giữ lại, chưa làm gì', 'Keep it, do nothing yet', [
      o(2, '{Who} đọc đi đọc lại mẩu giấy. Biết có người khác từng ở đây khiến {who} nhẹ lòng.', '{Who} reread it several times. Knowing someone else had been here lightened {who}.', { stats: { mo: 4 } }),
      o(1, '{Who} đọc đi đọc lại nhưng không hiểu gì. Cảm giác cô đơn càng nặng hơn.', '{Who} reread it and understood nothing. The loneliness only deepened.', { stats: { mo: -4 } })])],
    { slots: { thing: [sl('một khe đá', 'a crack in the rocks'), sl('một chai nhựa', 'a plastic bottle'), sl('một chiếc giày bỏ lại', 'an abandoned boot'), sl('túi áo một người đã chết', 'the pocket of a dead traveller')] } });

  ev('w_gen_toolfail', { minDay: 3, act: ['mat', 'food', 'explore'], has: ['knife'] },
    'Lưỡi dao kêu rắc khi {who} dùng nó cắt một khúc gỗ cứng. Một vết mẻ lớn chạy dọc lưỡi.',
    'The knife gave a crack as {who} cut a hard length of wood. A large chip ran along the blade.',
    [op('Mài lại bằng đá', 'Grind it back on a stone', [
      o(3, 'Sau một lúc mài, lưỡi dao dùng được trở lại.', 'After a while of grinding the blade served again.', { items: { stone: -1 }, stats: { en: -6 } })], { need: { items: { stone: 1 } } }),
     op('Tiếp tục dùng cái lưỡi mẻ', 'Keep using the chipped blade', [
      o(2, 'Lưỡi dao hoạt động kém đi, mọi việc tốn thêm sức.', 'The blade worked poorly and every task cost more effort.', { stats: { en: -8 } }),
      o(2, 'Lưỡi dao gãy hẳn khi bị dùng lực mạnh.', 'The blade snapped in two under heavy pressure.', { items: { knife: -1 }, stats: { mo: -5 } })]),
     op('Gò lại thành mũi nhọn', 'Reshape it into a spike', [
      o(2, 'Chế được một mũi nhọn, còn hơn là không có gì.', 'The result was a spike, better than nothing.', { items: { knife: -1, scrap: 1 }, stats: { mo: -2 } })])], { repeat: true });

  ev('w_gen_ants', { minDay: 2, has: ['food'], act: ['rest', 'sleep', 'food'], time: 'day' },
    'Vừa dậy, {who} thấy một dòng kiến đen kéo dài từ gốc cây tới chỗ đồ ăn. Chúng đã đục vào túi từ lúc nào không hay.',
    'On waking, {who} saw a black line of ants running from the roots to the food. They had got into the pack at some point in the night.',
    [op('Hun khói và nhặt từng miếng', 'Smoke them off and salvage what you can', [
      o(3, 'Phần lớn thức ăn được cứu lại.', 'Most of the food was rescued.', { items: { wood: -1, food: -1 }, stats: { en: -4 } })], { need: { items: { wood: 1 } } }),
     op('Đổ nước quanh túi đồ ăn', 'Pour a water moat around the pack', [
      o(2, 'Kiến bị chặn lại nhưng vài con đã vào trong.', 'The line was cut off but a few were already inside.', { items: { water: -1, food: -1 } })], { need: { items: { water: 1 } } }),
     op('Rũ kiến ra và ăn luôn', 'Shake them out and eat now', [
      o(2, 'Mất khá nhiều đồ ăn nhưng phần còn lại được ăn ngay.', 'A fair amount was lost but what remained was eaten straight away.', { items: { food: -2 }, stats: { en: 4 } }),
      o(1, 'Kiến cắn {who} khắp tay, phải đập mạnh để hất chúng đi.', 'Ants bit {who} all along the arms and had to be beaten off.', { items: { food: -1 }, stats: { hp: -5 } })])], { repeat: true });

  ev('w_gen_blister', { minDay: 2, act: ['explore'], weather: ['clear', 'heat'] },
    'Gót chân {who} rát buốt. Khi cởi giày ra, {who} thấy một mảng da phồng rộp lẫn máu.',
    'A burning pain flared in {whose} heel. When the boot came off, there was a blister, torn and bleeding.',
    [op('Quấn vải và đổi cách đi', 'Wrap it in cloth and change your gait', [
      o(3, 'Lớp vải giảm ma sát. Cơn đau dịu đi.', 'The cloth cut the friction. The pain subsided.', { items: { cloth: -1 }, stats: { en: -3 } })], { need: { items: { cloth: 1 } } }),
     op('Chọc rộp, để khô rồi đi tiếp', 'Pop it, let it dry, and walk on', [
      o(3, 'Đau nhói nhưng vài giờ sau đỡ hơn.', 'It stung, but was better after a few hours.', { stats: { hp: -4, en: -8 } }),
      o(1, 'Vết thương nhiễm bẩn và sưng nóng.', 'The wound picked up dirt and swelled hot.', { stats: { hp: -10, en: -10 } })]),
     op('Mặc kệ', 'Ignore it', [
      o(3, 'Mỗi bước đi là một hồi cực hình.', 'Every step was a small torment.', { stats: { hp: -6, en: -12, mo: -4 } })])], { repeat: true });

  ev('w_gen_thief', { minDay: 2, act: ['rest', 'food', 'build'], has: ['food'], time: 'day' },
    'Một con chim đen to đáp xuống gần chỗ làm việc, nghiêng đầu nhìn túi thức ăn đang mở, như đang tính toán.',
    'A large black bird landed near the work spot, head tilted toward the open food bag, calculating.',
    [op('Đập xuống đất xua nó', 'Slap the ground to scare it off', [
      o(3, 'Con chim bay đi vài mét rồi quay lại nhìn, nhưng không lấy gì.', 'The bird hopped a few metres off and watched, but took nothing.', {}),
      o(1, 'Nó lao xuống giật mất một phần đồ ăn trước khi kịp phản ứng.', 'It dived in and snatched some food before anyone could react.', { items: { food: -1 }, stats: { mo: -3 } })]),
     op('Ném đá bắt nó', 'Throw stones to catch it', [
      o(1, '{Who} ném trúng. Thịt chim thơm và đủ cho một bữa.', '{Who} landed a hit. The bird made a good meal.', { items: { meat: 1 } }),
      o(3, '{Who} ném trượt, và nó đã lấy một phần thức ăn.', '{Who} missed, and it took some food.', { items: { food: -1 }, stats: { mo: -4 } })]),
     op('Che túi lại bằng vải', 'Cover the bag with cloth', [
      o(1, 'Con chim nhìn một lúc rồi bay đi.', 'The bird studied the bag a moment and flew off.', {})], { need: { items: { cloth: 1 } } })], { repeat: true });

  ev('w_gen_medic_fever', { crewMin: 1, trait: 'medic', minDay: 3, act: ['rest', 'sleep'] },
    '{crew} nằm co ro, sốt hầm hập và mê man gọi tên người nào đó. {Who} không biết phải làm gì.',
    '{crew} lay curled up, burning with fever and calling for someone in a half-sleep. {Who} had no idea what to do.',
    [op('Nhờ người sơ cứu của nhóm', 'Let the medic handle it', [
      o(3, 'Người sơ cứu của nhóm hạ sốt bằng khăn ướt và chăm suốt nhiều giờ. Sau đó {crew} đã tỉnh táo.', 'The group medic cooled the fever with wet cloths and sat up for hours. After that {crew} was lucid.', { crew: { heal: 25 }, items: { water: -1 }, stats: { en: -8 } })], { need: { trait: 'medic' } }),
     op('Cho uống thuốc', 'Give medicine', [
      o(1, 'Thuốc hạ sốt sau vài giờ.', 'The fever dropped after a few hours.', { crew: { heal: 20 }, items: { medicine: -1 } })], { need: { items: { medicine: 1 } } }),
     op('Chỉ chườm khăn ướt', 'Just use damp cloths', [
      o(2, 'Cơn sốt lui chậm. {crew} yếu nhưng ổn.', 'The fever receded slowly. {crew} was weak but steady.', { crew: { heal: 8 }, stats: { en: -10 } }),
      o(1, 'Sốt không hạ. {crew} yếu đi trông thấy.', 'The fever would not break. {crew} visibly weakened.', { crew: { hurt: 15 }, stats: { mo: -5 } })])]);

  ev('w_gen_scout_trail', { crewMin: 1, trait: 'scout', minDay: 2, act: ['explore'] },
    '{crew} chỉ vào đám cỏ bị dẫm: những dấu vết nhỏ, gọn, đi về cùng một hướng, gần như mờ hẳn.',
    '{crew} pointed to flattened grass: small neat tracks heading one way, almost faded.',
    [op('Để {crew} dẫn đường theo dấu', 'Let {crew} follow the tracks', [
      o(3, 'Dấu vết dẫn tới một chỗ nước rỉ và vài bụi quả.', 'The tracks led to a water seep and a few fruiting bushes.', { items: { water: 2, berries: 2 }, stats: { en: -6 } }),
      o(1, 'Dấu vết đứt giữa chừng. {Who} mất công đi vòng về.', 'The tracks vanished midway. {Who} lost effort doubling back.', { stats: { en: -10 } })], { need: { trait: 'scout' } }),
     op('Bỏ qua', 'Pass it by', [o(1, '{Who} tiếp tục công việc của mình.', '{Who} carried on with the task at hand.', {})])]);

  ev('w_gen_carrier_log', { crewMin: 2, minDay: 2, act: ['mat', 'build'] },
    'Một thân cây khô lớn đổ ngang lối đi, gỗ dày và cứng. Một mình {who} không thể nhấc nổi.',
    'A big dead trunk lay across the path, thick and hard. {Who} could never have lifted it alone.',
    [op('Cả nhóm cùng khiêng về trại', 'Carry it back together', [
      o(3, 'Cả nhóm cùng sức khiêng về, tốn mồ hôi nhưng được cả đống gỗ.', 'Working together they hauled it back, sweating but with a heap of timber.', { items: { wood: [4, 6] }, stats: { en: -12 } }),
      o(1, 'Thân gỗ trượt, đè lên chân một người trong nhóm.', 'The trunk slipped and crushed a foot belonging to one of the group.', { items: { wood: 3 }, crew: { hurt: 12 }, stats: { en: -10 } })]),
     op('Chặt nhỏ bằng rìu', 'Chop it up with an axe', [
      o(3, 'Rìu giúp {who} chặt gọn gàng rồi mang về từng đợt.', 'The axe made short work of it, and {who} ferried it in loads.', { items: { wood: [3, 5] }, stats: { en: -10 } })], { need: { anyOf: ['axe', 'machete'] } }),
     op('Bỏ lại', 'Leave it', [o(1, '{Who} đi qua và không quay đầu.', '{Who} walked past without looking back.', {})])]);

  /* ===================== CLASSIC ONLY ===================== */
  ev('w_cl_plane', { mode: 'classic', minDay: 3, act: ['explore', 'rest', 'food', 'mat', 'signal'], time: 'day' },
    'Một tiếng động cơ thấp vọng tới từ trên cao. Một chiếc máy bay bay ngang bầu trời, nhỏ như hạt cát, và có vẻ không đổi hướng.',
    'A low engine drone reached {who} from high up. A plane crossed the sky, small as a grain of sand, holding its course.',
    [op('Bắn pháo sáng', 'Fire a flare', [
      o(3, 'Pháo sáng vẽ một vệt đỏ rực lên trời. Cánh máy bay nghiêng nhẹ, rồi vòng lại một lần.', 'The flare traced a red streak across the sky. The wings dipped once, and the plane circled back.', { items: { flare: -1 }, signal: 3, rescue: -2, stats: { mo: 10 } }),
      o(1, 'Pháo sáng cháy, nhưng máy bay đã quá xa.', 'The flare burned but the plane was already too far.', { items: { flare: -1 }, signal: 1, stats: { mo: -4 } })], { need: { items: { flare: 1 } } }),
     op('Lóe gương phản chiếu', 'Flash the signal mirror', [
      o(3, 'Tia sáng quét lên bầu trời đủ lâu. Máy bay lắc cánh rồi nghiêng đi.', 'The flash swept the sky long enough. The plane rocked its wings and banked.', { signal: 2, rescue: -1, stats: { mo: 8 } }),
      o(2, 'Gương lóe mãi nhưng máy bay không hề đổi hướng.', 'The mirror flashed and flashed but the plane never changed course.', { signal: 1, stats: { mo: -4 } })], { need: { items: { signalmirror: 1 } } }),
     op('Đốt thêm gỗ ướt để tạo khói', 'Pile damp wood on the fire for smoke', [
      o(2, 'Cột khói đen cuộn lên. Có thể ai đó đã thấy.', 'A black column of smoke rolled up. Someone may have seen it.', { items: { wood: -2 }, signal: 2, stats: { mo: 4 } }),
      o(2, 'Khói loãng và tan nhanh. Máy bay đi khuất.', 'The smoke was thin and scattered. The plane passed out of sight.', { items: { wood: -2 }, signal: 1, stats: { mo: -5 } })], { need: { items: { wood: 2 } }, hint: T('cần có lửa đã đốt', 'works best with a lit fire') }),
     op('Vẫy tay và hét', 'Wave and shout', [
      o(1, 'Máy bay biến mất. {Who} đứng nhìn bầu trời trống rỗng.', 'The plane was gone. {Who} stood staring at the empty sky.', { stats: { mo: -8 } }),
      o(1, 'Nó khuất sau mây. Có thể phi công đã thoáng thấy.', 'It slipped behind cloud. The pilot may have glimpsed something.', { signal: 1, stats: { mo: -3 } })])]);

  ev('w_cl_ship', { mode: 'classic', minDay: 4, loc: ['island', 'swamp', 'canyon'], act: ['explore', 'rest', 'food', 'water', 'signal'] },
    'Ở rìa đường chân trời có một bóng tối ngang, nhỏ nhưng chắc chắn: một con tàu. Nó đang chạy song song với bờ, rất xa.',
    'At the rim of the horizon sat a low dark shape, small but certain: a ship, running parallel to the coast, very far off.',
    [op('Bắn pháo sáng', 'Fire a flare', [
      o(3, 'Pháo sáng đỏ rực trên mặt biển. Tàu đáp lại một tiếng còi dài rồi đổi hướng.', 'The flare burned red over the water. The ship answered with one long blast of its horn and altered course.', { items: { flare: -1 }, signal: 3, rescue: -2, stats: { mo: 12 } }),
      o(1, 'Pháo sáng cháy vô ích. Tàu vẫn đi.', 'The flare burned for nothing. The ship went on.', { items: { flare: -1 }, signal: 1, stats: { mo: -6 } })], { need: { items: { flare: 1 } } }),
     op('Đốt đống lửa lớn', 'Light a signal bonfire', [
      o(3, 'Đống lửa bốc cao. Bóng tàu có vẻ chậm lại một lúc.', 'The bonfire climbed high. The ship seemed to slow for a while.', { items: { wood: -3 }, signal: 2, rescue: -1, stats: { mo: 6 } }),
      o(2, 'Lửa cháy nhưng con tàu nhỏ dần, rồi mất hút.', 'The fire burned, but the ship shrank and faded from view.', { items: { wood: -3 }, signal: 1, stats: { mo: -6 } })], { need: { items: { wood: 3 } } }),
     op('Nhìn kỹ bằng ống nhòm', 'Study it through binoculars', [
      o(2, 'Qua ống nhòm, đó rõ ràng là tàu đánh cá. {Who} vội vẫy, nó không phản ứng.', 'Through the binoculars it was clearly a fishing boat. {Who} waved frantically; it did not react.', { signal: 1, stats: { mo: -4 } }),
      o(1, 'Ống nhòm cho thấy một tàu hải quân đang tuần tra. {Who} kịp phát tín hiệu.', 'The binoculars revealed a naval patrol vessel. {Who} got a signal off in time.', { signal: 2, rescue: -1, stats: { mo: 6 } })], { need: { items: { binoculars: 1 } } }),
     op('Vẫy cờ vải trên cây sào', 'Wave a cloth flag from a pole', [
      o(2, '{Who} vẫy hàng giờ. Con tàu khuất dần mà không đáp lại.', '{Who} waved for hours. The ship faded without a reply.', { stats: { en: -10, mo: -8 } }),
      o(1, 'Một chớp sáng từ tàu lóe lên, hoặc chỉ là nắng phản chiếu trên kính.', 'A flash from the ship, or only the sun glinting off glass.', { signal: 1, stats: { en: -8, mo: 2 } })])]);

  ev('w_cl_smoke', { mode: 'classic', minDay: 3, act: ['explore', 'rest', 'signal'], time: 'day' },
    'Phía chân trời có một cột khói mảnh, xám, thẳng đứng. Nó có thể là cháy rừng, có thể là một đoàn người khác.',
    'On the horizon a thin gray column of smoke rose straight up. It could have been a brush fire, or other people.',
    [op('Đáp lại bằng khói của mình', 'Answer with a smoke of your own', [
      o(3, 'Lửa khói được nhóm lên. Một lúc sau, cột khói xa kia chuyển thành ba làn ngắn, rồi tắt.', 'A smoky fire was built. After a while the distant column split into three short puffs, then faded.', { items: { wood: -2 }, signal: 2, rescue: -1, stats: { mo: 8 } }),
      o(2, 'Khói đáp trả bay lên nhưng không có phản hồi.', 'The answering smoke rose and got no reply.', { items: { wood: -2 }, signal: 1, stats: { mo: -4 } })], { need: { items: { wood: 2 } } }),
     op('Soi bằng ống nhòm', 'Check it with binoculars', [
      o(2, 'Qua ống nhòm, đó là một bãi cây cháy âm ỉ. Không ai ở đó.', 'Through the binoculars it was smoldering scrub. Nobody was there.', { stats: { mo: -4 } }),
      o(2, '{Who} thấy bóng người nhỏ xíu quanh một đống lửa trại.', '{Who} made out tiny figures around a camp fire.', { signal: 1, stats: { mo: 5 } })], { need: { items: { binoculars: 1 } } }),
     op('Đi về phía đó', 'Walk toward it', [
      o(2, 'Sau nhiều giờ đi, {who} thấy chỉ là một khu cây khô đang cháy âm ỉ. {Who} quay lại kiệt sức.', 'After hours of walking, {who} found only dry scrub smoldering. {Who} returned exhausted.', { stats: { en: -22, mo: -8 } }),
      o(1, '{Who} tới một trại bỏ hoang, tro còn ấm, và một ít đồ bị bỏ lại.', '{Who} reached an abandoned camp, ash still warm, with some gear left behind.', { items: { cannedfood: 1, rope: 1, cloth: 1 }, signal: 1, stats: { en: -20, mo: 4 } })]),
     op('Mặc kệ và giữ sức', 'Ignore it and conserve strength', [
      o(1, '{Who} nhìn cột khói tan dần mà không làm gì. Câu hỏi không có lời đáp vẫn ở lại.', '{Who} watched the smoke thin out and did nothing. The unanswered question stayed.', { stats: { mo: -5 } })])]);

  ev('w_cl_radio', { mode: 'classic', minDay: 4, has: ['radio'], act: ['rest', 'sleep', 'explore'], time: 'night' },
    'Giữa đêm, chiếc radio kêu một tiếng rè dài và xen vào đó là một giọng nói đứt quãng, nghe như một lời đếm.',
    'In the middle of the night the radio hissed long, and through it came a broken voice, like a count of numbers.',
    [op('Thay pin và đáp lại', 'Fit fresh batteries and reply', [
      o(3, '{Who} đọc to vị trí và tình trạng của cả nhóm. Giọng kia dừng, rồi lặp lại một chữ rõ ràng: đã nhận.', '{Who} read out the group\'s position and condition. The voice stopped, then repeated one clear word: received.', { items: { battery: -1 }, signal: 3, rescue: -2, stats: { mo: 12 } }),
      o(2, 'Sóng yếu đến mức không ai chắc có người nghe thấy.', 'The signal was so weak no one could tell if anyone had heard.', { items: { battery: -1 }, signal: 1, stats: { mo: -2 } })], { need: { items: { battery: 1 } } }),
     op('Xoay núm dò sóng cho đến sáng', 'Turn the dial until dawn', [
      o(2, '{Who} bắt được vài đoạn dự báo thời tiết, và một thông báo tìm kiếm ở khu vực lân cận.', '{Who} caught a few weather bulletins and a search notice for a nearby area.', { signal: 1, stats: { mo: 4, en: -10 } }),
      o(2, 'Chỉ còn tĩnh điện. {Who} thức trắng đêm vô ích.', 'Only static now. {Who} stayed up the whole night for nothing.', { stats: { mo: -6, en: -14 } })]),
     op('Tắt đi để tiết kiệm pin', 'Switch it off to save the battery', [
      o(1, '{Who} nằm nghe sự im lặng, tự hỏi giọng nói ấy có thật không.', '{Who} lay listening to the silence, wondering if the voice had been real.', { stats: { mo: -4 } })])]);

  ev('w_cl_light', { mode: 'classic', minDay: 5, act: ['rest', 'sleep'], time: 'night' },
    'Trên nền trời đêm có một đốm sáng nhỏ, đều đặn, di chuyển theo đường thẳng, không tiếng động. Nó không giống sao hay máy bay.',
    'In the night sky a small steady light moved in a straight line without a sound. It was not like a star or a plane.',
    [op('Bật đuốc vẫy về phía nó', 'Wave a torch at it', [
      o(2, 'Đốm sáng nhấp nháy hai lần, hay chỉ là tưởng tượng. Rồi nó khuất sau đỉnh đồi.', 'The light seemed to blink twice, or it was imagined. Then it slipped behind a ridge.', { signal: 1, stats: { mo: 3, en: -4 } }),
      o(2, 'Nó vẫn đi theo đường cũ, không hề đổi hướng.', 'It held its course without any change.', { stats: { mo: -6 } })], { need: { anyOf: ['torch', 'lantern'] } }),
     op('Bắn pháo sáng', 'Fire a flare at it', [
      o(2, 'Đốm sáng chậm lại một chút rồi tiếp tục đi. Nhưng ai đó có thể đã thấy.', 'The light slowed briefly, then moved on. But someone may have seen.', { items: { flare: -1 }, signal: 2, stats: { mo: 4 } }),
      o(1, 'Pháo sáng cháy tắt. Đốm sáng kia không để ý gì.', 'The flare burned out. The light took no notice.', { items: { flare: -1 }, stats: { mo: -8 } })], { need: { items: { flare: 1 } } }),
     op('Chỉ ngồi nhìn', 'Just sit and watch', [
      o(2, 'Nó trượt khỏi tầm nhìn sau vài phút. Không ai biết đó là gì.', 'It slid out of view in a few minutes. No one learned what it was.', { stats: { mo: -4 } }),
      o(1, '{Who} nhìn tới khi mắt mỏi và thiếp đi, nhẹ nhõm kỳ lạ.', '{Who} watched until the eyes tired and drifted off, strangely eased.', { stats: { mo: 2 } })])]);

  ev('w_cl_engine', { mode: 'classic', minDay: 4, act: ['explore', 'rest', 'water', 'food', 'signal'] },
    'Tiếng động cơ nhỏ vọng về từ phía biển hoặc từ trong mây, thấp và đều. {Who} đứng dậy, nín thở lắng nghe.',
    'The sound of a small engine drifted in from the sea, or from inside the clouds, low and steady. {Who} stood up and held {whose} breath.',
    [o(2, 'Tiếng động cơ nhỏ dần rồi tắt hẳn. {Who} đứng thật lâu nhìn về phía đó mà không thấy gì.', 'The engine faded and stopped. {Who} stood a long while looking that way and saw nothing.', { stats: { mo: -10 } }),
     o(2, 'Có lẽ chỉ là gió thổi qua một khe đá. {Who} tự cười mình và thấy mắt cay.', 'Perhaps it was only wind through a rock cleft. {Who} laughed at the idea and felt {whose} eyes sting.', { stats: { mo: -7 } }),
     o(1, 'Một chiếc xuồng nhỏ lướt qua ở xa, không ai trên đó nhìn về phía này. {Who} kịp vẫy tay, và có thể họ đã thấy.', 'A small boat slid by far out, nobody aboard looking this way. {Who} got one wave in, and maybe they saw.', { signal: 1, stats: { mo: 2 } })], { repeat: true });

  ev('w_cl_glint', { mode: 'classic', minDay: 5, act: ['explore', 'rest', 'signal'], time: 'day' },
    'Trên một sườn đồi xa có một tia sáng lóe lên rồi tắt, đều đặn ba lần. Có vẻ như là ánh nắng phản chiếu từ một mặt kính hay kim loại.',
    'On a distant ridge a point of light flashed and died, regularly, three times. It looked like sun glinting off glass or metal.',
    [op('Lóe gương đáp lại ba lần', 'Flash your mirror back three times', [
      o(3, 'Tia sáng kia đáp lại ngay. Gương lóe tiếp, rồi tia sáng biến mất. Có thể một nhóm tìm kiếm đã biết có người ở đây.', 'The distant light answered at once. The mirror flashed again and then it vanished. A search party might know someone was here now.', { signal: 2, rescue: -1, stats: { mo: 10 } }),
      o(1, 'Không có đáp lại. Có thể đó chỉ là mảnh kính vỡ đang xoay trong gió.', 'No reply. It may only have been a shard of glass turning in the wind.', { signal: 1, stats: { mo: -4 } })], { need: { items: { signalmirror: 1 } } }),
     op('Soi bằng ống nhòm', 'Check it with binoculars', [
      o(2, 'Qua ống nhòm, đó rõ ràng là một mảnh kim loại của chiếc xe cũ bị gió làm xoay.', 'The binoculars showed it clearly: a piece of metal from an old wreck turned by the wind.', { stats: { mo: -5 } }),
      o(2, 'Qua ống nhòm, {who} thấy bóng một người vẫy tay, nhưng họ đã quay đi.', 'Through the binoculars {who} saw a figure wave, then turn away.', { signal: 1, stats: { mo: 4 } })], { need: { items: { binoculars: 1 } } }),
     op('Leo lên đồi xem sao', 'Climb the hill to look', [
      o(2, '{Who} leo hàng giờ liền. Trên đỉnh chỉ có mảnh chai vỡ cắm trong đá.', '{Who} climbed for hours. At the top there was only a broken bottle wedged in rock.', { stats: { en: -22, mo: -8 } }),
      o(1, '{Who} tới nơi và thấy dấu vết cắm trại, tàn lửa còn mới, như thể ai đó vừa đi khỏi.', '{Who} arrived and found signs of a camp, ash still fresh, as if someone had just left.', { items: { cannedfood: 1 }, signal: 1, stats: { en: -20, mo: 4 } })])]);

  ev('w_cl_drop', { mode: 'classic', minDay: 6, act: ['explore', 'food', 'signal'], time: 'day' },
    'Một thùng nhựa bạc có dù nhỏ rơi xuống cách đó một quãng. Dù đã bị gió thổi dạt, và tiếng máy bay đã khuất sau mây từ lúc nào.',
    'A silver crate with a small chute had fallen some distance away. The wind had dragged the canopy, and the aircraft had vanished behind cloud long ago.',
    [op('Chạy đến lấy thùng hàng', 'Run to collect the crate', [
      o(3, 'Trong thùng có nước, thuốc và một mảnh giấy ghi: ở yên một chỗ.', 'In the crate were water, medicine and a note: stay in one place.', { items: { waterjug: 1, medicine: 1, mre: 1 }, signal: 1, stats: { mo: 10, en: -10 } }),
      o(1, 'Thùng bị vỡ do rơi, chỉ còn vài thứ dùng được.', 'The crate had burst on landing and only a few things survived.', { items: { water: 1 }, stats: { mo: 2, en: -10 } })]),
     op('Trải vải xếp chữ trên cát', 'Lay out a cloth arrow on the sand', [
      o(3, 'Mũi tên bằng vải và đá được xếp, chỉ vào nơi đóng trại. Có thể chuyến bay sau sẽ thấy.', 'An arrow of cloth and stones was laid out, pointing at the camp. The next flight might see it.', { items: { cloth: -2, stone: -1 }, signal: 2, rescue: -1, stats: { mo: 6, en: -8 } })], { need: { items: { cloth: 2, stone: 1 } } }),
     op('Chờ máy bay quay lại', 'Wait for the plane to return', [
      o(2, '{Who} chờ hàng giờ mà không có gì xuất hiện.', '{Who} waited for hours and nothing appeared.', { stats: { mo: -8 } }),
      o(1, '{Who} chờ rất lâu và nghe tiếng động cơ nhỏ ở xa. Rồi tắt.', '{Who} waited a long time and heard a distant engine. Then it faded.', { signal: 1, stats: { mo: -2 } })])]);

})(typeof window !== 'undefined' ? window : globalThis);
