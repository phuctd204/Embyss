/* Embyss locations, scenarios, rescues, names, backstories. See data/SCHEMA.md. */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];

  function g(item, q, w) { return { item: item, q: q, w: w }; }
  function loc(id, vi, en, icon, tags, weather, gather) {
    D.locations[id] = { vi: vi, en: en, icon: icon, tags: tags, weather: weather, gather: gather };
  }

  /* ---------- locations ---------- */
  loc('island', 'Đảo hoang', 'Desert island', 'waves', ['island', 'coast', 'tropical'],
    { clear: 4, rain: 3, storm: 1.5, heat: 2, cold: 0, fog: 0.5 },
    {
      food: [g('fish', [1, 3], 6), g('fruit', [1, 2], 2), g('eggs', [1, 2], 2), g('meat', 1, 0.6)],
      water: [g('water', [1, 3], 4), g('coconut', [1, 2], 4), g('waterjug', 1, 0.3)],
      mat: [g('wood', [1, 3], 6), g('fiber', [1, 3], 4), g('stone', [1, 2], 2), g('rope', 1, 0.5)],
      explore: [g('scrap', [1, 2], 3), g('cloth', 1, 2), g('cannedfood', 1, 1), g('rope', 1, 1), g('lifejacket', 1, 0.6)]
    });
  loc('desert', 'Sa mạc', 'Desert', 'sun', ['desert', 'dry', 'hot'],
    { clear: 4, rain: 0.2, storm: 0.8, heat: 5, cold: 1, fog: 0.1 },
    {
      food: [g('fruit', 1, 3), g('meat', 1, 2), g('eggs', 1, 1.5), g('berries', 1, 0.5)],
      water: [g('water', 1, 4), g('water', 2, 1), g('waterjug', 1, 0.3)],
      mat: [g('stone', [1, 3], 4), g('scrap', [1, 2], 3), g('fiber', [1, 2], 2), g('wood', 1, 1.5), g('cloth', 1, 1)],
      explore: [g('scrap', [1, 2], 3), g('fuel', 1, 1.5), g('cloth', 1, 2), g('tarp', 1, 1), g('engine', 1, 0.8), g('signalmirror', 1, 0.5), g('jewelry', 1, 0.4)]
    });
  loc('jungle', 'Rừng nhiệt đới', 'Jungle', 'trees', ['jungle', 'forest', 'tropical', 'wet'],
    { clear: 3, rain: 5, storm: 1.5, heat: 3, cold: 0, fog: 2 },
    {
      food: [g('fruit', [1, 3], 5), g('berries', [1, 3], 3), g('eggs', [1, 2], 2), g('fish', [1, 2], 2), g('meat', 1, 1)],
      water: [g('water', [1, 3], 5), g('coconut', [1, 2], 2), g('fruit', 1, 0.5)],
      mat: [g('wood', [1, 3], 5), g('fiber', [1, 3], 5), g('stone', [1, 2], 2), g('herbs', [1, 2], 1.5)],
      explore: [g('herbs', [1, 2], 2), g('scrap', 1, 2), g('cloth', 1, 1.5), g('rope', 1, 1), g('machete', 1, 0.4), g('antidote', 1, 0.5)]
    });
  loc('snow', 'Núi tuyết', 'Snow mountains', 'snowflake', ['snow', 'cold', 'mountain'],
    { clear: 3, rain: 0.1, storm: 2.5, heat: 0, cold: 6, fog: 1.5 },
    {
      food: [g('meat', [1, 2], 1.5), g('fish', [1, 2], 2), g('berries', 1, 1), g('cannedfood', 1, 0.8)],
      water: [g('water', [1, 2], 5), g('water', 1, 2), g('waterjug', 1, 0.4)],
      mat: [g('stone', [1, 3], 4), g('wood', [1, 2], 3), g('fiber', 1, 1.5), g('scrap', 1, 1)],
      explore: [g('cloth', 1, 2), g('blanket', 1, 1.5), g('mre', 1, 1), g('fuel', 1, 1), g('flint', 1, 0.6), g('tent', 1, 0.4), g('firstaid', 1, 0.4)]
    });
  loc('ruins', 'Thành phố đổ nát', 'Ruined city', 'building-2', ['ruins', 'city', 'urban'],
    { clear: 4, rain: 3, storm: 1, heat: 1.5, cold: 2, fog: 1.5 },
    {
      food: [g('cannedfood', [1, 3], 4), g('food', 1, 2), g('mre', 1, 1), g('fruit', 1, 0.8)],
      water: [g('water', [1, 2], 3), g('waterjug', 1, 1), g('water', [2, 3], 1)],
      mat: [g('scrap', [1, 3], 5), g('cloth', [1, 2], 3), g('wood', [1, 3], 3), g('wire', 1, 2), g('rope', 1, 1.5), g('stone', [1, 2], 2)],
      explore: [g('scrap', [1, 2], 2), g('cloth', [1, 2], 2), g('cannedfood', 1, 2), g('bandage', 1, 1), g('medicine', 1, 1), g('battery', 1, 1), g('crowbar', 1, 0.8), g('book', 1, 1), g('jewelry', 1, 0.6), g('pistol', 1, 0.3), g('antibiotics', 1, 0.5), g('radio', 1, 0.3)]
    });
  loc('swamp', 'Đầm lầy', 'Swamp', 'droplets', ['swamp', 'wet', 'forest'],
    { clear: 2, rain: 4, storm: 1, heat: 2, cold: 0.3, fog: 3 },
    {
      food: [g('fish', [1, 3], 5), g('eggs', [1, 2], 2), g('meat', 1, 1), g('berries', [1, 2], 1.5), g('fruit', 1, 1)],
      water: [g('water', 1, 3), g('water', [1, 2], 1), g('waterjug', 1, 0.3)],
      mat: [g('fiber', [1, 4], 6), g('wood', [1, 3], 4), g('stone', 1, 1), g('cloth', 1, 0.6)],
      explore: [g('scrap', 1, 2), g('cloth', 1, 1.5), g('net', 1, 1), g('tarp', 1, 0.8), g('fuel', 1, 0.8), g('herbs', 1, 1.5), g('lifejacket', 1, 0.8), g('antidote', 1, 0.6)]
    });
  loc('canyon', 'Hẻm núi', 'Canyon', 'mountain', ['canyon', 'dry', 'mountain'],
    { clear: 5, rain: 0.7, storm: 1.5, heat: 3, cold: 1.5, fog: 0.3 },
    {
      food: [g('meat', 1, 2), g('eggs', 1, 1.5), g('berries', 1, 1.5), g('fruit', 1, 1), g('fish', 1, 1)],
      water: [g('water', 1, 3), g('water', [1, 2], 0.8), g('waterjug', 1, 0.3)],
      mat: [g('stone', [1, 4], 6), g('wood', [1, 2], 2), g('scrap', 1, 2), g('fiber', 1, 1.5), g('rope', 1, 0.5)],
      explore: [g('scrap', [1, 2], 2), g('rope', 1, 1.5), g('cloth', 1, 1.5), g('fuel', 1, 1), g('pickaxe', 1, 0.5), g('shovel', 1, 0.5), g('signalmirror', 1, 0.4), g('crowbar', 1, 0.5), g('binoculars', 1, 0.4), g('tobacco', 1, 0.5)]
    });
  loc('cave', 'Hang động', 'Cave system', 'moon', ['cave', 'underground', 'dark'],
    { clear: 2.5, rain: 0.5, storm: 0.3, heat: 0, cold: 2, fog: 0.3 },
    {
      food: [g('fish', [1, 2], 2), g('meat', 1, 1.5), g('berries', 1, 1.5), g('food', 1, 1)],
      water: [g('water', [1, 2], 5), g('water', 1, 3), g('waterjug', 1, 0.3)],
      mat: [g('stone', [1, 4], 6), g('scrap', 1, 2), g('wood', 1, 1.5), g('fiber', 1, 1), g('rope', 1, 0.6)],
      explore: [g('torch', 1, 1.5), g('scrap', [1, 2], 2), g('lantern', 1, 0.8), g('rope', 1, 1.5), g('jewelry', 1, 1), g('cloth', 1, 1), g('battery', 1, 1), g('key', 1, 0.4), g('crowbar', 1, 0.5), g('pickaxe', 1, 0.5)]
    });

  /* ---------- scenarios ---------- */
  function sc(id, locId, tag, sev, tvi, ten, ivi, ien, hvi, hen, items, stats, crew) {
    var o = {
      id: id, loc: locId,
      title: { vi: tvi, en: ten }, intro: { vi: ivi, en: ien }, hint: { vi: hvi, en: hen },
      sev: sev, tags: [tag], items: items || {}, stats: stats || {}
    };
    if (crew) o.crew = crew;
    D.scenarios.push(o);
  }

  /* island */
  sc('island_plane', 'island', 'crash', 1.1,
    'Rơi máy bay', 'Plane crash',
    'Bạn là hành khách ghế 23C, và bây giờ ghế đó nằm cách bạn ba trăm mét, cháy âm ỉ trên bãi cát. Chiếc máy bay nhỏ đã hạ cánh khẩn cấp xuống đảo, không ai khác bạn thấy còn thở. Hành lý vương vãi dọc bờ biển, nước thủy triều đang dần cuốn chúng đi. Đầu bạn ù ù và mùi xăng bám vào cổ họng.',
    'You were in seat 23C, and now that seat lies three hundred metres away, smouldering on the sand. The small plane made a forced landing on the island, and you cannot see anyone else breathing. Luggage is scattered along the shoreline and the tide is slowly taking it. Your ears ring and the smell of fuel clings to your throat.',
    'Tìm nước ngọt trước khi thủy triều cuốn hành lý, rồi dựng chỗ trú bằng vải và gỗ dạt.',
    'Find fresh water before the tide takes the luggage, then rig a shelter from cloth and driftwood.',
    { water: 2, food: 1, cloth: [2, 4], book: 1, photo: 1 }, { hp: -15, en: -10, mo: -10 });
  sc('island_ship', 'island', 'shipwreck', 1.0,
    'Đắm tàu', 'Shipwreck',
    'Bạn là thủy thủ trên chiếc tàu hàng nhỏ, và nó đã nứt đôi trên rạn san hô trong đêm. Bạn bám vào một thùng gỗ trôi cho đến khi sóng ném bạn lên bãi cát. Áo phao vẫn còn trên người, cuộn dây thừng quấn ngang eo. Ngoài khơi, phần đuôi tàu còn nhô lên khỏi mặt nước.',
    'You were a deckhand on a small cargo ship, and it split open on the reef during the night. You clung to a drifting crate until the surf threw you onto the sand. The life jacket is still on you, a coil of rope wrapped around your waist. Out at sea, the stern of the ship still sticks up from the water.',
    'Dây thừng và con dao là vốn liếng của bạn: tìm nước, dựng chỗ trú trên bãi cao, rồi giữ một cột khói hướng ra khơi.',
    'Your rope and knife are your capital: find water, shelter above the tide line, and keep smoke going toward the open sea.',
    { lifejacket: 1, rope: 2, bottle: 1, knife: 1 }, { hp: -5, en: -15, mo: -5 });
  sc('island_storm', 'island', 'castaway', 0.9,
    'Dạt vào sau bão', 'Washed up after the storm',
    'Bạn là ngư dân, chiếc thuyền chài của bạn bị bão đẩy đi suốt hai đêm mà bạn không còn nhớ rõ. Sáng nay thuyền cọ đáy lên một bãi san hô trước một hòn đảo xanh um. Cánh buồm rách, nhưng cần câu và con dao cũ vẫn còn buộc trong khoang. Bạn khát đến mức lưỡi dính vào vòm miệng.',
    'You are a fisherman, and your little boat was driven by a storm for two nights you can barely remember. This morning its keel scraped onto a coral flat in front of a green island. The sail is torn, but your fishing line and old knife are still lashed in the hold. You are so thirsty your tongue sticks to the roof of your mouth.',
    'Bạn khát nhất, nên tìm nước ngay, rồi dùng cần câu và lưới ở vùng nước nông.',
    'Thirst comes first, so find water at once, then use your line and net in the shallows.',
    { fishline: 1, knife: 1, net: 1, cloth: 1 }, { hp: -8, en: -20, mo: 0 });
  sc('island_expedition', 'island', 'expedition', 0.85,
    'Trại thám hiểm bỏ hoang', 'Abandoned expedition camp',
    'Bạn thuộc một đoàn khảo sát chim biển, và chiếc thuyền tiếp tế đáng lẽ đón các bạn tuần trước đã không bao giờ tới. Trại vẫn còn đó với vài túi bạt, một ít đồ ăn và cuốn nhật ký ghi ngày cuối cùng bạn nhận được tin tức. Đồng đội đã đi dọc bờ đông để tìm sóng điện thoại và không ai quay lại, nên bạn ở lại giữ trại một mình. Gió đảo thổi qua những chiếc lều căng.',
    'You belong to a seabird survey team, and the supply boat meant to collect you last week never came. The camp is still here with a few canvas bags, some food, and a logbook that records the last day you heard any news. The others went along the east shore to find a phone signal and none of them came back, so you stayed to keep the camp alone. The island wind snaps at the taut tents.',
    'Trại đã có lều và nước, nên hãy dành ngày đầu để khám phá quanh trại và tìm thêm nước.',
    'The camp already has a tent and water, so spend the first day exploring around it and looking for more water.',
    { tent: 1, mre: 2, lantern: 1, map: 1, water: 3 }, { hp: 0, en: 0, mo: -5 });
  sc('island_captive', 'island', 'captive', 1.25,
    'Trốn khỏi giam giữ', 'Escaped captive',
    'Bạn đã bị nhốt trên một chiếc xuồng máy suốt nhiều ngày, đến khi tìm được cách tháo còng và nhảy xuống nước trong đêm. Bơi đến khi kiệt sức, bạn bò lên một bãi đá của hòn đảo chưa từng thấy. Không giày, không nước, chỉ có bộ quần áo ướt và cổ tay còn hằn vết. Phía sau, ánh đèn con xuồng mờ dần ra khơi.',
    'You were locked aboard a motor launch for days, until you found a way to slip the cuffs and drop into the water at night. You swam until you were empty and crawled onto the rocks of an island you have never seen. No shoes, no water, only wet clothes and the marks on your wrists. Behind you, the launch lights fade out to sea.',
    'Bạn không có gì cả: tìm nước, kiếm chỗ khuất gió để ngủ, và đừng nhóm lửa nhìn thấy được từ biển cho đến khi hiểu rõ mình đang ở đâu.',
    'You have nothing: find water, find a sheltered spot to sleep, and hold off on any fire visible from the sea until you know where you are.',
    { cloth: 1 }, { hp: -15, en: -25, mo: -15 });

  /* desert */
  sc('desert_convoy', 'desert', 'military', 1.1,
    'Đoàn xe chết máy', 'Stranded convoy',
    'Bạn là tài xế của một đoàn xe tải tiếp tế, và chiếc xe dẫn đầu vừa chết máy giữa vùng đất trắng. Hai xe sau bị lún cát, bộ đàm chỉ phát ra tiếng rít. Người lính đi cùng đoàn đã đi bộ về hướng con đường cũ từ sáng sớm và chưa thấy trở lại. Thùng xe còn ít hàng, nhưng sức nóng làm mọi thứ bên trong bốc mùi nhựa.',
    'You drive for a supply convoy, and the lead truck has just died in the middle of a white plain. The two trucks behind are bogged in sand and the radio only hisses. The soldier who travelled with you set off on foot toward the old road at dawn and has not come back. The cargo beds still hold a little, but the heat makes everything inside smell of melting plastic.',
    'Dùng bạt dựng bóng râm ngay, tiết kiệm nước, và cân nhắc đốt nhiên liệu làm tín hiệu khi trời tối.',
    'Rig the tarp for shade straight away, ration the water, and consider burning fuel as a signal after dark.',
    { waterjug: 1, mre: 2, tarp: 1, fuel: 1, radio: 1 }, { hp: 0, en: -5, mo: -5 });
  sc('desert_survey', 'desert', 'survey', 0.95,
    'Đội khảo sát lạc đường', 'Lost survey team',
    'Bạn là kỹ thuật viên đo đạc cho một công ty khai thác, và chiếc xe địa hình của bạn đã mắc kẹt trong một dòng sông khô. Đồng nghiệp đi bộ về phía đường nhựa từ sáng hôm qua, bạn ở lại canh xe và thiết bị. Chiếc la bàn chỉ về một hướng, bản đồ chỉ về hướng khác. Những cồn cát quanh bạn nhìn đâu cũng giống nhau.',
    'You are a surveying technician for a mining firm, and your all-terrain vehicle is stuck in a dry riverbed. Your colleague set off on foot toward the paved road yesterday morning while you stayed with the vehicle and instruments. The compass points one way and the map another. The dunes around you all look alike.',
    'Ở gần chiếc xe, tìm bóng râm và nước, và đừng đi xa khi chưa đánh dấu lối về.',
    'Stay near the vehicle, find shade and water, and do not wander far without marking the way back.',
    { waterjug: 1, water: 2, compass: 1, map: 1, binoculars: 1 }, { hp: 0, en: 0, mo: -5 });
  sc('desert_refugee', 'desert', 'refugee', 1.15,
    'Vượt biên bằng đường bộ', 'Border crossing on foot',
    'Bạn rời thành phố đi theo con đường người dẫn đường chỉ rồi bỏ lại bạn giữa đêm. Người đi cùng bạn đã tụt lại từ chặng trước vì kiệt sức, nên giờ bạn đi một mình với một chiếc ba lô, vài chai nước và giấy tờ gói trong túi nhựa. Mặt trời lên, cát bắt đầu bỏng chân qua đế dép. Chẳng có dấu hiệu nào của biên giới ở phía trước.',
    'You left the city following a route a guide pointed out before leaving you in the middle of the night. The person who set out with you fell behind on an earlier leg, spent, so now you walk alone with one backpack, a few bottles of water, and papers wrapped in a plastic bag. The sun comes up and the sand begins to burn through the soles of your sandals. There is no sign of a border ahead.',
    'Đi vào lúc trời mát, dựng chỗ che nắng khi nóng nhất, và tìm nước trước khi chai cuối cùng cạn.',
    'Move in the cool hours, shelter from the worst of the heat, and find water before the last bottle runs dry.',
    { water: 3, food: 2, cloth: 1, photo: 1 }, { hp: -5, en: -15, mo: -5 });
  sc('desert_crash', 'desert', 'crash', 1.2,
    'Máy bay nhỏ hạ cánh khẩn cấp', 'Bush plane down',
    'Bạn là phi công của một chiếc máy bay chở hàng nhỏ, và động cơ đã tắt trên một vùng cát không có đường băng. Bạn hạ cánh được, rồi nhìn cánh phải gãy gập như cành khô. Khoang lái nóng tới mức không thể ngồi, vỏ máy bay ánh lên như một tấm gương. Đồng hồ nhiên liệu chỉ vạch không từ khi nào bạn không rõ.',
    'You were the pilot of a small cargo plane, and the engine quit over a stretch of sand with no airstrip. You got it down, then watched the right wing fold like a dry twig. The cockpit is too hot to sit in and the fuselage glints like a mirror. The fuel gauge has read zero since you cannot say when.',
    'Thân máy bay là chỗ trú sẵn có: lấy bóng râm, rồi dùng gương và mảnh kim loại làm tín hiệu ban ngày.',
    'The fuselage is ready-made cover: take the shade, then use the mirror and metal scraps to signal by day.',
    { water: 2, engine: 1, wire: 2, tarp: 1, signalmirror: 1 }, { hp: -20, en: -10, mo: -10 });
  sc('desert_smuggler', 'desert', 'exile', 1.2,
    'Bị bỏ lại bởi bọn buôn lậu', 'Left by smugglers',
    'Bạn từng đi cùng một nhóm buôn lậu qua vùng sa mạc, đến khi họ nghi bạn báo tin và thả bạn xuống ở một khe núi vắng. Họ lấy xe, nước và súng, chỉ để lại cho bạn vài thứ đáng giá mà họ không cần. Tiếng động cơ nhỏ dần, rồi chỉ còn tiếng gió. Bạn đứng yên một lúc lâu, tự hỏi họ có quay lại không.',
    'You travelled with a band of smugglers across the desert, until they suspected you of informing and dropped you in a bare gully. They took the truck, the water and the guns, and left you a few things of value they had no use for. The engine noise shrank, then there was only the wind. You stood still for a long time, wondering whether they would turn back.',
    'Nước là việc cấp bách nhất. Đồ quý của bạn chưa giúp gì được lúc này, nên tìm nước và bóng râm trước.',
    'Water is the most urgent matter. Your valuables will not help yet, so find water and shade first.',
    { jewelry: 2, liquor: 1, tobacco: 1, water: 1 }, { hp: -10, en: -10, mo: -15 });

  /* jungle */
  sc('jungle_heli', 'jungle', 'military', 1.15,
    'Trực thăng bị bắn rơi', 'Helicopter downed',
    'Bạn là lính cứu hộ trên chiếc trực thăng đi đón người bị thương, và nó đã quay vòng xuống tán cây sau một tiếng nổ khô khốc. Phi công và người phụ tá không qua khỏi, chỉ có bạn trèo ra được qua cửa hông. Mưa rừng gõ xuống những mảnh kim loại còn nóng. Quanh bạn, hơi nước bốc lên từ lá, dày đến mức không nhìn quá hai mươi bước.',
    'You are a medic on a helicopter sent to pick up the wounded, and it spun down into the canopy after a dry bang. The pilot and your crewmate did not make it, and only you climbed out through the side door. Rain drums on the still-hot metal. Steam rises off the leaves around you, so thick you cannot see twenty paces.',
    'Lấy đồ từ xác máy bay trước khi mưa làm hỏng, rồi tìm nước và một chỗ khô để ngả lưng.',
    'Salvage the wreck before the rain spoils it, then find water and a dry place to lie down.',
    { firstaid: 1, pistol: 1, mre: 2, water: 2, radio: 1 }, { hp: -15, en: -10, mo: -10 });
  sc('jungle_research', 'jungle', 'research', 0.85,
    'Nhà thực vật bị bỏ lại', 'Botanists left behind',
    'Bạn là nhà thực vật học, và chiếc thuyền chở cả đoàn xuôi sông đã đi mà không đếm lại người. Có lẽ ai đó nghĩ bạn đã lên trước. Bạn đang ở trạm thu mẫu cũ bên bờ sông, một mình, vì người phụ tá đã đi theo thuyền từ hôm trước. Trên bàn là những tờ ghi chép ẩm và hũ mẫu cây xếp thẳng hàng.',
    'You are a botanist, and the boat that carried the whole team downriver left without a second headcount. Perhaps someone assumed you were already aboard. You are at the old sampling station on the riverbank alone, since your assistant went downriver on the boat the day before. On the table lie damp notes and jars of plant samples set out in a neat row.',
    'Bạn biết cây nào ăn được, nên tìm thức ăn, nước và dựng chỗ trú cạnh trạm.',
    'You know which plants are safe, so find food and water and build a shelter next to the station.',
    { herbs: 3, book: 1, machete: 1, bottle: 1, water: 2 }, { hp: 0, en: 0, mo: -5 });
  sc('jungle_river', 'jungle', 'shipwreck', 1.05,
    'Thuyền chìm trên sông', 'River boat sunk',
    'Bạn là hành khách trên một chiếc thuyền máy đi ngược dòng, cho đến khi thân thuyền va vào gốc cây chìm và nước tràn lên sàn. Mọi người nhảy xuống, rồi dòng chảy kéo mỗi người đi một ngả. Bạn tự mình lên được bờ bùn, một chiếc áo phao và một cuộn dây vẫn còn trong tay. Bờ bên kia chỉ toàn rễ cây và bóng tối.',
    'You were a passenger on a motor launch heading upriver, until the hull struck a sunken log and water came over the deck. Everyone jumped, then the current pulled each person a different way. You made it onto the mud bank alone, a life jacket and a coil of line still in your hands. The far bank is all roots and shadow.',
    'Bạn ở trên bờ bùn: hãy tìm chỗ cao ráo, nước sạch, rồi chỗ trú. Dòng sông cũng là lối ra.',
    'You are on a mud bank: find higher ground, clean water, then shelter. The river is also a way out.',
    { lifejacket: 1, rope: 2, tarp: 1, cloth: 1 }, { hp: -8, en: -15, mo: -5 });
  sc('jungle_trek', 'jungle', 'expedition', 0.9,
    'Lạc khỏi đoàn leo núi', 'Separated hiker',
    'Bạn đi tụt lại sau để buộc dây giày, và khi ngẩng lên, đoàn đi bộ không còn ở đó nữa. Gọi mãi chỉ có tiếng chim đáp lại. Bạn mang một ba lô nhỏ, một chai nước và chiếc la bàn của hướng dẫn viên tặng. Đường mòn đã chia thành ba nhánh, và nhánh nào cũng ẩm và vắng.',
    'You fell behind to tie your boot, and when you looked up the trekking group was gone. You shouted until only birds answered. You carry a small pack, a bottle of water and the compass your guide lent you. The trail has split into three branches, and every one of them is damp and empty.',
    'Đừng đi tiếp khi chưa có nước và chỗ trú, và hãy ở gần đường mòn để người tìm bạn còn thấy.',
    'Do not keep moving before you have water and shelter, and stay near the trail where searchers can find you.',
    { bottle: 1, water: 1, compass: 1, binoculars: 1, food: 1 }, { hp: 0, en: -5, mo: -10 });
  sc('jungle_prospector', 'jungle', 'exile', 1.2,
    'Người đãi vàng bị phản bội', 'Betrayed prospector',
    'Bạn đã ba tháng đãi vàng trong rừng cùng hai đối tác, và hôm qua họ lấy hết số vàng rồi chèo thuyền đi mất. Họ bỏ lại bạn bên dòng suối với vết thương trên đầu. Căn lều còn vài thứ, nhưng hầu hết đồ dùng tốt đã biến mất. Bạn ngồi nhìn dòng nước đục, tay vẫn còn cầm cái xẻng quen thuộc.',
    'You spent three months panning for gold in the forest with two partners, and yesterday they took the whole haul and paddled away. They left you by the creek with a gash on your head. The hut still holds a few things, but most of the good gear is gone. You sit watching the muddy water, the old shovel still in your hand.',
    'Vết thương cần được rửa sạch, nên tìm nước trước, rồi lục lại căn lều.',
    'The wound needs cleaning, so find water first, then search the hut again.',
    { shovel: 1, cloth: 1, water: 1, tobacco: 1 }, { hp: -12, en: -5, mo: -15 });

  /* snow */
  sc('snow_plane', 'snow', 'crash', 1.25,
    'Rơi giữa núi tuyết', 'Crash on the ridge',
    'Chiếc máy bay chở khách nhỏ đâm vào sườn núi, và bạn tỉnh dậy với tuyết rơi lên mặt qua một khe nứt trên thân máy. Bạn là người duy nhất còn sống, các hành khách khác đã không qua khỏi trong đêm. Gió gào ngoài kia, và nhiệt độ hạ nhanh hơn bạn kịp mặc thêm áo. Bầu trời trắng đến mức không phân biệt đâu là mặt đất.',
    'The small passenger plane struck the mountainside, and you woke with snow falling on your face through a split in the fuselage. You are the only one alive, and the other passengers did not survive the night. The wind howls outside and the temperature drops faster than you can add layers. The sky is so white you cannot tell where the ground begins.',
    'Giữ ấm trước tiên: dùng thân máy bay làm chỗ trú, gom chăn và vải từ hành lý, và nấu tuyết lấy nước.',
    'Warmth comes first: use the fuselage as shelter, gather blankets and cloth from the luggage, and melt snow for water.',
    { cloth: [2, 4], blanket: 1, liquor: 1, bandage: 1 }, { hp: -20, en: -10, mo: -15 });
  sc('snow_hiker', 'snow', 'expedition', 1.1,
    'Lạc trong màn tuyết', 'Lost in the whiteout',
    'Bạn đang leo một sườn núi cùng nhóm bạn thì tuyết rơi dày như bức tường và ba người kia biến mất sau một đỉnh dốc. Bạn dừng lại, sợ đi tiếp sẽ càng lạc, và nhận ra chân đã tê. Trong túi còn một chai nước đóng băng, một chiếc bật lửa và tấm bản đồ ướt. Không có tiếng gì ngoài tiếng tim bạn.',
    'You were climbing a ridge with friends when snow came down like a wall and the other three vanished behind a rise. You stopped, afraid that moving would only get you more lost, and realised your feet had gone numb. Your pockets hold a frozen bottle of water, a lighter and a damp map. There is no sound but your own pulse.',
    'Tìm chỗ khuất gió, đừng để chân tê thêm, và nhóm lửa bằng bật lửa nếu tìm được gỗ.',
    'Get out of the wind, do not let your feet go numb, and light a fire with the lighter if you can find wood.',
    { bottle: 1, flint: 1, map: 1, cloth: 1 }, { hp: -5, en: -15, mo: -10 });
  sc('snow_station', 'snow', 'research', 0.85,
    'Trạm nghiên cứu bị bỏ lại', 'Emptied research station',
    'Bạn là kỹ thuật viên của một trạm khí tượng trên núi, và cả đội đã sơ tán bằng trực thăng khi bạn đang sửa máy phát ở sau nhà. Họ tưởng bạn đã ở trên chuyến trước. Trạm vẫn còn điện từ bảng pin mặt trời và còn kho khẩu phần đóng hộp. Trên bảng, lịch làm việc vẫn ghi tên bạn cạnh dấu gạch chéo.',
    'You are a technician at a mountain weather station, and the whole team was evacuated by helicopter while you were fixing the generator behind the hut. They thought you were on the earlier flight. The station still has power from its solar panels and a store of packaged rations. On the board, the duty roster still lists your name beside a crossed-out line.',
    'Trạm có điện và khẩu phần, nên dành ngày đầu kiểm tra trạm, tìm nước và giữ chỗ ngủ ấm.',
    'The station has power and rations, so spend the first day checking it over, finding water and keeping a warm place to sleep.',
    { mre: 3, battery: 2, solar: 1, radio: 1, blanket: 1 }, { hp: 0, en: 0, mo: -10 });
  sc('snow_refugee', 'snow', 'refugee', 1.2,
    'Băng qua đèo ban đêm', 'Night pass crossing',
    'Bạn đang vượt đèo vì con đường chính đã bị đóng, người dẫn đường bỏ đi khi trời bắt đầu có tuyết. Người hàng xóm đi cùng đã quay xuống làng từ chiều vì bàn chân bị phồng rộp, để lại cho bạn chăn, ít thức ăn và một ngọn đèn gần hết dầu. Giày ngấm ướt từ chiều. Con đèo phía trước chìm trong sương và bạn không biết mình đã qua điểm cao nhất chưa.',
    'You are crossing a high pass because the main road is closed, and the guide turned back when snow began to fall. The neighbour who set out with you went back down to the village in the afternoon with blistered feet, leaving you blankets, a little food and a lamp nearly out of oil. Your boots have been soaked since the afternoon. The pass ahead is lost in mist and you cannot tell whether you have crossed the highest point.',
    'Bạn có chăn và nhiên liệu: dựng chỗ trú khuất gió, giữ lửa nhỏ, và đừng ngủ ngoài trời.',
    'You have blankets and fuel: build a sheltered spot out of the wind, keep a small fire, and do not sleep in the open.',
    { blanket: 1, cloth: 1, food: 2, fuel: 1, water: 1 }, { hp: -5, en: -15, mo: -10 });
  sc('snow_patrol', 'snow', 'military', 1.0,
    'Chòi gác bị tuyết vùi', 'Buried outpost',
    'Bạn là lính tuần tra trên một chòi gác biên giới, và trận tuyết lở đêm qua chôn một nửa căn nhà. Điện thoại nội bộ không còn tín hiệu, cửa chính bị tuyết chặn nên bạn phải đào ra từ cửa sổ. Còn lại một ít nhiên liệu, ống nhòm và pháo sáng. Từ trên cao nhìn xuống, các thung lũng nằm im một màu trắng.',
    'You are a patrolman at a border outpost, and last night an avalanche buried half the building. The field phone has no signal and the main door is blocked, so you dug out through a window. Some fuel, binoculars and a flare remain. From up here the valleys lie silent and white.',
    'Chòi gác còn nửa nhà dùng được: dọn chỗ ngủ ấm, và giữ pháo sáng cho lúc có máy bay.',
    'Half the outpost is still usable: clear a warm place to sleep, and keep the flare for when an aircraft passes.',
    { binoculars: 1, flare: 1, fuel: 2, mre: 2, flint: 1 }, { hp: -5, en: -10, mo: -5 });

  /* ruins */
  sc('ruins_scavenger', 'ruins', 'exile', 1.1,
    'Người nhặt đồ bị đuổi', 'Banished scavenger',
    'Bạn từng nhặt đồ cho khu định cư bên kia sông, và hôm kia hội đồng quyết định rằng bạn đã lấy phần của người khác. Không ai giơ tay bênh vực, và họ đưa bạn qua cầu cùng một túi đồ nhỏ. Thành phố đổ nát trải ra phía trước, những tòa nhà trống nhìn bạn bằng hàng trăm khung cửa. Bạn biết rõ các con phố này hơn bất kỳ ai, chỉ chưa bao giờ ngủ lại đây.',
    'You used to scavenge for the settlement across the river, and the day before yesterday the council decided you had taken another person\'s share. No one raised a hand for you, and they walked you over the bridge with one small bag. The ruined city spreads out ahead, empty buildings watching you through hundreds of windows. You know these streets better than anyone, you have just never slept here.',
    'Bạn biết các con phố này: tìm nước và một tầng nhà chắc chắn để ngủ, rồi lục các tòa nhà gần đó.',
    'You know these streets: find water and a sound upper floor to sleep in, then search the nearby buildings.',
    { cloth: 2, knife: 1, cannedfood: 1, crowbar: 1 }, { hp: 0, en: 0, mo: -15 });
  sc('ruins_survey', 'ruins', 'survey', 0.95,
    'Kỹ sư kiểm tra khu phố cấm', 'Inspector in the sealed district',
    'Bạn là kỹ sư kết cấu, được thuê để đánh giá những tòa nhà trước khi một khu phố bị phá bỏ. Bạn bước vào một cầu thang để đo vết nứt, và khi ra, cổng đã bị khóa và xe của đội biến mất. Điện thoại chỉ báo không có mạng. Trên tường những dấu sơn đỏ ghi ngày dự định phá dỡ, cách bạn rất ít ngày.',
    'You are a structural engineer hired to assess buildings before a district is demolished. You went into a stairwell to measure a crack, and when you came out the gate was locked and the team vehicle gone. Your phone shows no network. Red spray marks on the walls give the scheduled demolition dates, not many days away.',
    'Tìm nước trong các tòa nhà, chọn một căn phòng khô, và nhớ rằng khu này sắp bị phá dỡ.',
    'Look for water inside the buildings, pick a dry room, and remember this district is due for demolition.',
    { bottle: 1, water: 1, map: 1, lantern: 1, book: 1 }, { hp: 0, en: 0, mo: -5 });
  sc('ruins_bunker', 'ruins', 'research', 1.0,
    'Bị bỏ lại trong phòng thí nghiệm', 'Left in the laboratory',
    'Bạn ngủ gục trong phòng thí nghiệm sau ca làm đêm, và khi tỉnh dậy, tòa nhà đã im lặng. Cả khu đã được sơ tán vì một lý do nào đó chẳng ai đề cập với bạn, bảng thông báo vẫn còn dán trên cửa. Bên ngoài, thành phố bỏ trống, cỏ mọc qua các vết nứt vỉa hè. Phòng lưu trữ vẫn còn đồ, và hệ thống cấp điện phụ đang chạy.',
    'You dozed off in the laboratory after a night shift, and when you woke the building was silent. The whole district had been evacuated for a reason nobody mentioned to you, the notice still taped to the door. Outside, the city stands empty, grass growing through cracks in the pavement. The supply room still has things in it, and the backup power is running.',
    'Kho và điện phụ là lợi thế: kiểm kê phòng lưu trữ, tìm nước, và đặt chỗ ngủ gần đó.',
    'The supply room and backup power are your advantage: take stock, find water, and set your bed nearby.',
    { firstaid: 1, battery: 2, mre: 2, book: 1, key: 1, wire: 1 }, { hp: 0, en: 5, mo: -10 });
  sc('ruins_convoy', 'ruins', 'refugee', 1.15,
    'Xe sơ tán bị bỏ lại', 'Evacuation bus abandoned',
    'Chiếc xe buýt chở dân sơ tán dừng giữa thành phố vì hết dầu, và người lái xe bỏ đi tìm trợ giúp rồi không quay lại. Những hành khách còn lại tản ra từng nhóm nhỏ, chỉ còn bạn ngồi lại trong ghế sau. Cửa kính vỡ, xe nằm lệch trên một con phố đầy gạch vụn. Từ cửa sổ, bạn thấy bóng tối đang lên ở cuối đường.',
    'The bus carrying evacuees stopped in the middle of the city when it ran out of fuel, and the driver left to look for help and never returned. The other passengers drifted off in small groups, leaving only you in the back seats. The windows are broken and the bus sits slantwise on a street of loose brick. Through the glass you watch dusk rising at the end of the road.',
    'Chiếc xe là chỗ trú tạm: tìm nước trước khi tối, rồi gia cố chỗ ngủ trong xe.',
    'The bus is a stopgap shelter: find water before dark, then strengthen the sleeping spot inside it.',
    { food: 2, water: 2, cloth: 2, bandage: 1 }, { hp: -5, en: -10, mo: -10 });
  sc('ruins_captive', 'ruins', 'captive', 1.25,
    'Bị bỏ lại trong tầng hầm', 'Locked in the cellar',
    'Bạn tỉnh dậy trong một tầng hầm của tòa nhà bị bỏ hoang, tay còn dây buộc đã sờn. Những kẻ bắt bạn đã bỏ đi, có lẽ vì sợ ai đó đến gần. Bạn gặm đứt dây buộc rồi leo lên cầu thang, tìm thấy phố xá đổ nát và nắng chói qua khung cửa. Cơn đói khiến bạn choáng váng, và cổ họng khô rát.',
    'You wake in the cellar of an abandoned building, your hands still tied with frayed cord. The people who took you are gone, perhaps afraid someone was getting close. You work the cord loose and climb the stairs to find broken streets and sunlight glaring through the doorway. Hunger makes you dizzy and your throat is raw.',
    'Bạn yếu và khát: tìm nước trước, kiếm thứ gì ăn được, rồi chọn một căn phòng khuất để ngủ.',
    'You are weak and thirsty: find water first, scrape up something to eat, then pick a hidden room to sleep in.',
    { scrap: 1 }, { hp: -15, en: -20, mo: -15 });

  /* swamp */
  sc('swamp_airboat', 'swamp', 'crash', 1.0,
    'Thuyền cánh quạt lật', 'Airboat capsized',
    'Bạn là hướng dẫn viên trên chiếc thuyền cánh quạt chở một khách du lịch, cho đến khi mũi thuyền chúi xuống và hất cả hai vào bùn. Động cơ nằm sấp trong đám lau sậy, bốc khói. Vị khách đã chìm trước khi bạn kịp với tới, và bạn ngồi run rẩy một mình trên một gốc cây. Sương mù dày đặc phủ mặt đầm, và tiếng ếch bỗng ngưng bặt.',
    'You are a guide on an airboat with one tourist, until the bow dipped and threw you both into the mud. The engine lies on its side in the reeds, smoking. The tourist went under before you could reach him, and you sit shaking alone on a stump. Heavy fog covers the swamp, and the frogs suddenly go quiet.',
    'Lên chỗ khô, tìm nước sạch (nước đầm không uống được), và dựng chỗ trú trước khi sương xuống.',
    'Get onto dry ground, find clean water (swamp water is not safe to drink), and shelter before the fog settles.',
    { lifejacket: 1, knife: 1, bottle: 1, tarp: 1, water: 1 }, { hp: -5, en: -10, mo: -5 });
  sc('swamp_survey', 'swamp', 'survey', 0.9,
    'Đội vẽ bản đồ bị bỏ lại', 'Mapping team stranded',
    'Bạn là người vẽ bản đồ, và con thuyền nhỏ của đội đã trôi mất khi nước triều lên lúc bạn đang cắm cọc đo. Chỉ còn một chiếc xuồng cao su xẹp và máy đo cầm tay. Bạn đứng trên một đảo bùn rộng bằng căn phòng, nhìn nước đục lấp lánh khắp bốn phía. Bản đồ trên tay giờ cũng chẳng còn đúng, vì đầm đã đổi hình từ tuần trước.',
    'You are a cartographer, and the team\'s small boat drifted off with the rising tide while you were setting survey stakes. All you have left is a deflated raft and a handheld gauge. You stand on a mud island the size of a room, watching murky water glitter on every side. Even the map in your hand is wrong now, because the swamp changed shape last week.',
    'Đảo bùn nhỏ và thủy triều lên xuống: tìm nước, chỗ cao hơn, và một tín hiệu nhìn thấy được từ mặt nước.',
    'The mud island is small and the tide moves: find water, higher ground, and a signal visible from the water.',
    { map: 1, compass: 1, net: 1, bottle: 1, cloth: 1 }, { hp: 0, en: -5, mo: -10 });
  sc('swamp_smuggler', 'swamp', 'shipwreck', 1.15,
    'Thuyền buôn lậu đắm', 'Smuggler\'s wreck',
    'Bạn lái chiếc thuyền chở hàng không hóa đơn qua kênh nhỏ trong đầm, và nó mắc vào một gốc ngập rồi chìm chậm. Hàng hóa nổi lềnh bềnh quanh bạn, vài thứ còn dùng được. Bạn kéo được một túi đồ lên đảo bùn gần đó, tay run vì lạnh. Những kẻ chờ lô hàng đó ở đầu kia không phải người dễ tính.',
    'You were piloting a boat loaded with unreceipted cargo through a narrow channel in the swamp when it snagged on a drowned stump and sank slowly. Crates bob around you, a few still usable. You haul one bag onto a nearby mud island, hands shaking with cold. The people waiting for that cargo at the other end are not patient.',
    'Vớt thêm hàng còn dùng được trước khi chìm hết, rồi tìm nước và chỗ khô. Đừng nhóm lửa lớn quá sớm.',
    'Salvage more usable cargo before it sinks, then find water and dry ground. Avoid a big fire too early.',
    { jewelry: 1, tobacco: 2, pistol: 1, tarp: 1, liquor: 1 }, { hp: -10, en: -10, mo: -10 });
  sc('swamp_refugee', 'swamp', 'refugee', 1.1,
    'Lũ cuốn làng', 'Flooded village',
    'Con nước dâng suốt đêm và đến sáng thì cả ngôi làng chỉ còn mái nhà nhô lên. Bạn chèo chiếc bè tre đến khi nó vướng vào đám cây đước, giờ không còn biết đâu là bờ. Hàng xóm đi theo hướng khác, bạn gọi mãi không nghe tiếng ai. Chỉ còn bình nước, bộ quần áo và nỗi sợ chạy lẫn vào từng nhịp thở.',
    'The water rose all night and by morning only the roofs of the village stood above it. You poled your bamboo raft until it caught among the mangrove roots, and now you cannot tell where the shore is. The neighbours went the other way, and no matter how you call you hear no one. All you have is a water jug, a change of clothes, and a fear that comes with every breath.',
    'Tìm chỗ khô để đặt chân, giữ bình nước, và dựng chỗ trú trên rễ đước cao.',
    'Find dry footing, protect the water jug, and build a shelter up on the higher mangrove roots.',
    { waterjug: 1, cloth: 2, rope: 1, food: 1 }, { hp: -5, en: -15, mo: -15 });
  sc('swamp_research', 'swamp', 'research', 1.0,
    'Nhà sinh học bị sốt', 'Biologist with a fever',
    'Bạn là nhà sinh học theo dõi chim nước, và đã ở lại trạm quan sát cũ trên cọc gỗ thêm một tuần sau khi hết đợt thuê tàu. Đêm qua bạn lên cơn sốt, nên hôm nay đi lại rất khó, và chiếc xuồng của trạm đã biến mất. Người trợ lý đã lấy xuồng đi tìm giúp đỡ trước khi bạn sốt và không thấy quay lại, chỉ để lại cuốn sổ ghi chép. Giữa lau sậy, hàng trăm con cò đứng bất động.',
    'You are a biologist tracking wading birds, and you stayed on at the old observation station on stilts for another week after your boat hire ended. A fever came on last night, so moving is hard today, and the station\'s skiff is gone. Your assistant took it to look for help before the fever began and has not come back, leaving only the notebook. Among the reeds, hundreds of herons stand motionless.',
    'Cơn sốt cần nghỉ và thuốc: dùng kháng sinh khi cần, tìm nước sạch, và giữ chỗ ngủ khô ráo.',
    'The fever needs rest and medicine: use the antibiotics when needed, find clean water, and keep your bed dry.',
    { antibiotics: 1, binoculars: 1, book: 1, water: 2, herbs: 1 }, { hp: -12, en: -15, mo: -5 });

  /* canyon */
  sc('canyon_flash', 'canyon', 'expedition', 1.1,
    'Lũ quét hẻm núi', 'Flash flood',
    'Bạn đi bộ xuống hẻm núi cùng hai người bạn, và một dòng nước nâu từ đâu tràn xuống nhanh đến mức bạn chỉ kịp trèo lên một mỏm đá. Khi nước rút, hai người bạn và gần hết đồ đạc cũng biến mất. Bạn run lên trên vách đá ướt, hơi thở dồn dập. Ánh sáng chỉ lọt vào đáy hẻm một lúc rồi tắt.',
    'You walked down into the canyon with two friends, and a brown wall of water came from nowhere so fast you only just scrambled onto a ledge. When it drained, your friends and most of the gear were gone. You shake on the wet rock, breath ragged. Sunlight reaches the canyon floor for a short while, then fades.',
    'Ở trên cao khỏi lòng hẻm, tìm nước sạch, và tìm chỗ trú dưới vách đá trước khi tối.',
    'Stay above the canyon floor, find clean water, and shelter under an overhang before dark.',
    { rope: 1, lifejacket: 1, bottle: 1, cloth: 1 }, { hp: -12, en: -20, mo: -10 });
  sc('canyon_heli', 'canyon', 'crash', 1.15,
    'Trực thăng cứu hộ rơi', 'Rescue helicopter down',
    'Bạn là nhân viên y tế trên chiếc trực thăng đang đi tìm một người leo núi mất tích, và gió thốc bất ngờ ép nó xuống đáy hẻm. Phi công đã chết ngay lúc va chạm, và cần đuôi thì gãy. Bây giờ chính bạn là người cần được tìm thấy. Vách đá cao hai bên, và đoạn trời phía trên hẹp như một sợi chỉ.',
    'You are a medic on a helicopter searching for a missing climber, and a sudden gust forced it down to the canyon floor. The pilot died on impact, and the tail boom is broken. Now it is you who need finding. The walls rise high on both sides, and the strip of sky above is as narrow as a thread.',
    'Băng vết thương của chính bạn trước, lấy đồ từ trực thăng, và để pháo sáng cho khi có máy bay.',
    'Dress your own wounds first, salvage the helicopter, and save the flare for when an aircraft is overhead.',
    { firstaid: 1, flare: 1, radio: 1, water: 2, mre: 1 }, { hp: -15, en: -10, mo: -5 });
  sc('canyon_prospector', 'canyon', 'exile', 1.1,
    'Mất xe giữa bãi đá', 'Claim jumped',
    'Bạn đào một mỏ nhỏ ở cuối hẻm và hôm nay trở về trại thì chiếc xe tải đã biến mất, kèm theo thùng nước và máy phát. Bánh xe vẫn để lại hai vệt dài trong cát. Người nào đó cần mảnh đất của bạn hơn bạn cần. Phía bờ vực, con đường ra khỏi hẻm dài cả một ngày đi bộ.',
    'You worked a small claim at the far end of the canyon, and today you returned to camp to find the truck gone, the water tank and the generator with it. The tyres left two long tracks in the sand. Someone wanted your ground more than you did. Past the rim, the road out of the canyon is a full day\'s walk.',
    'Tìm nước trước, vì bạn mất cả thùng nước lẫn xe. Tìm dọc chân vách, rồi dựng chỗ trú.',
    'Find water first, since you lost the tank and the truck. Search along the cliff base, then build a shelter.',
    { pickaxe: 1, shovel: 1, tobacco: 1, water: 1, cloth: 1 }, { hp: -5, en: -5, mo: -15 });
  sc('canyon_survey', 'canyon', 'survey', 0.95,
    'Nhà địa chất mắc kẹt', 'Geologists cut off',
    'Bạn là nhà địa chất, và đội khảo sát của bạn đã xuống một nhánh hẻm để lấy mẫu đá. Một tảng đá đổ chắn đường lên, và chiếc dây thang cũng đã bị đè gãy. Đồ lấy mẫu vẫn nguyên, đủ để bạn đập đá cả tuần, nhưng nước thì không. Đồng nghiệp ở phía trên đang quát vọng xuống, giọng nhỏ dần.',
    'You are a geologist, and your survey party went down a side branch of the canyon to take rock samples. A fallen boulder blocks the way up and has crushed the rope ladder. The sampling gear is intact, enough to chip rock for a week, but the water is not. Your colleagues shout down from above, their voices thinning.',
    'Nước là vấn đề: tìm nước dưới đáy hẻm, dựng chỗ trú dưới vách đá, và để người trên kia biết bạn ổn.',
    'Water is the problem: look for it on the canyon floor, build shelter under the wall, and let the people above know you are all right.',
    { pickaxe: 1, map: 1, waterjug: 1, rope: 1, binoculars: 1 }, { hp: 0, en: -5, mo: -5 });
  sc('canyon_transport', 'canyon', 'captive', 1.2,
    'Xe áp giải bị lật', 'Prisoner transport overturned',
    'Chiếc xe áp giải đổ nghiêng trên đường mòn trên cao, và bạn là người duy nhất tỉnh dậy trong khoang phía sau. Người lái xe nằm bất động, bạn không dám kiểm tra. Chiếc chìa khóa còng nằm cách bạn một sải tay, và cửa đã bật ra nhờ cú xóc. Bạn bước ra giữa đá đỏ và bầu trời xanh gắt, không chắc nên đi hướng nào.',
    'The transport van lies tipped on the high trail, and you are the only one conscious in the rear compartment. The driver is still, and you do not dare check. The handcuff key lies an arm\'s length away and the door has sprung open from the impact. You step out between red rock and a hard blue sky, unsure which way to walk.',
    'Tìm bóng râm và nước, và tránh đường mòn nơi chiếc xe áp giải có thể sớm bị phát hiện.',
    'Find shade and water, and keep away from the trail where the wrecked van may soon be found.',
    { key: 1, scrap: 1, cloth: 1 }, { hp: -10, en: -10, mo: -10 });

  /* cave */
  sc('cave_spelunk', 'cave', 'expedition', 1.1,
    'Đá lở chặn đường thoát', 'Rockfall behind you',
    'Bạn là người đi hang kỳ cựu, nhưng hôm nay đá phía sau đổ xuống chặn kín lối vào, và người bạn đi cùng đã bị chôn lại bên kia đống đá. Đèn của bạn vẫn sáng, cuộn dây dài vẫn nằm trong ba lô. Tiếng nước nhỏ giọt vọng lại từ rất xa, và không khí mát hơn bạn nhớ, như thể hang này còn một lối thoát khác.',
    'You are a seasoned caver, but today the rock behind you came down and sealed the entrance, and the partner who came in with you was buried on the far side of the pile. Your lamp still burns and the long coil of rope is in the pack. Dripping water echoes from very far off, and the air is cooler than you remember, as if this cave might have another way out.',
    'Giữ đèn và dây: khám phá hang gần cửa, tìm nước, và tìm chỗ khô để ngủ trước khi tìm lối khác.',
    'Keep the lamp and rope: explore the cave near the entrance, find water, and find a dry spot to sleep before looking for another way out.',
    { lantern: 1, rope: 2, torch: 1, water: 2, bottle: 1 }, { hp: -5, en: -10, mo: -10 });
  sc('cave_mine', 'cave', 'survey', 1.1,
    'Hầm mỏ sập', 'Mine collapse',
    'Bạn là thanh tra an toàn lao động, và đang đo khí độc dưới một mỏ cũ thì trần hầm sụp xuống phía sau. Bụi vẫn còn bay trong ánh đèn, và bạn nghe đá tiếp tục nhỏ giọt xuống. Chiếc máy đo khí kêu bíp đều đặn. Lối vào đã biến mất, chỉ còn các đường hầm tối kéo xa hơn trong núi.',
    'You are a safety inspector measuring gas in an old mine when the roof comes down behind you. Dust still drifts in the lamplight and you hear stone trickling down. The gas meter beeps steadily. The entrance is gone, leaving only dark tunnels that run deeper into the mountain.',
    'Kiểm tra không khí bằng máy đo, tìm nước, và chỉ ngủ ở nơi không khí lưu thông.',
    'Check the air with the gas meter, find water, and sleep only where the air moves.',
    { lantern: 1, crowbar: 1, battery: 1, water: 1 }, { hp: -10, en: -5, mo: -10 });
  sc('cave_research', 'cave', 'research', 0.9,
    'Trạm nghiên cứu hố sụt', 'Sinkhole research station',
    'Bạn là nhà nghiên cứu vi sinh, và trạm thí nghiệm nhỏ của bạn nằm trong một hố sụt rộng bên dưới ngọn đồi. Chiếc thang cuốn đã kẹt và dây cáp thì đứt vì một lý do bạn chưa kiểm tra được. Máy phát điện vẫn chạy, trong phòng có kho mẫu và vài thùng thức ăn. Mặt trời chỉ chạm tới đáy hố vào giữa trưa.',
    'You are a microbiologist, and your small lab station sits in a large sinkhole beneath a hill. The winch has jammed and the cable has snapped for a reason you have not yet checked. The generator still runs, and the room holds sample stores and a few crates of food. Sunlight reaches the bottom of the pit only around midday.',
    'Trạm có điện và đồ ăn, nên tìm nước, dọn chỗ ngủ, và nghĩ cách báo tín hiệu lên miệng hố.',
    'The station has power and food, so find water, set up a bed, and work out how to signal up through the opening.',
    { mre: 2, battery: 3, lantern: 1, book: 1, water: 2, wire: 1 }, { hp: 0, en: 0, mo: -5 });
  sc('cave_boat', 'cave', 'shipwreck', 1.2,
    'Vào hang biển bằng thuyền', 'Sea cave swallowed the boat',
    'Bạn chèo thuyền nhỏ vào một hang biển để tránh sóng, và khi thủy triều lên, vòm hang chìm xuống thấp hơn cột buồm. Con thuyền va vào đá rồi vỡ tan, bạn bơi tới một dải đá khô trong bóng tối. Áo phao còn trên người, nhưng lối ra phía biển giờ đã ngập hoàn toàn. Ánh sáng ngoài kia chỉ còn là một quầng xanh mờ.',
    'You rowed a small boat into a sea cave to get out of the swell, and as the tide rose the roof dropped lower than the mast. The boat struck the rock and broke up, and you swam to a dry ledge in the dark. The life jacket is still on you, but the way out to sea is now fully flooded. The daylight out there is only a faint green glow.',
    'Bạn đang ở trên dải đá khô: tìm nước ngọt, đừng đi xa khỏi dải này, và chú ý thủy triều.',
    'You are on a dry ledge: find fresh water, do not stray far from it, and watch the tide.',
    { lifejacket: 1, rope: 1, flare: 1, cloth: 1 }, { hp: -10, en: -20, mo: -10 });
  sc('cave_sinkhole', 'cave', 'castaway', 1.2,
    'Rơi xuống hố sụt', 'Fell through the ground',
    'Bạn đang đi bộ băng qua cánh đồng thì mặt đất sụp dưới chân, và bạn rơi xuống một khoảng tối ẩm mùi đá. Chân trái đau nhói mỗi khi cử động. Phía trên là một vòng trời nhỏ, quá cao để với tới. Quanh bạn, những hành lang đá chạy đi theo mọi hướng, mát và yên tĩnh đến lạ.',
    'You were walking across a field when the ground gave way under you, and you dropped into a damp dark that smelt of stone. Your left leg stabs with every movement. Above is a small ring of sky, too high to reach. Around you, rock corridors run off in every direction, cool and strangely quiet.',
    'Chân đau nên đừng đi xa: tìm nước, nghỉ chân, rồi mới khám phá hang từng bước một.',
    'With a bad leg, do not go far: find water, rest it, and only then explore the cave step by step.',
    { bottle: 1, cloth: 1, knife: 1 }, { hp: -25, en: -10, mo: -10 });

  /* ---------- rescues ---------- */
  function rs(when, vi, en) { D.rescues.push({ when: when, w: 1, vi: vi, en: en }); }

  /* island */
  rs({ loc: ['island'], signal: 2 },
    'Ngày {day}: Một chiếc thuyền đánh cá nhìn thấy khói của bạn từ xa và đổi hướng. Họ thả xuồng nhỏ vào bờ, người đàn ông trong xuồng chỉ hỏi bạn có đi được không. Bạn gật đầu và thấy tay mình đang run.',
    'Day {day}: A fishing boat spots your smoke from far off and changes course. They drop a skiff to the shore, and the man in it asks only whether you can walk. You nod and notice your hands are shaking.');
  rs({ loc: ['island'], signal: 3 },
    'Ngày {day}: Một chiếc máy bay tuần tra bay thấp qua đảo, nghiêng cánh hai lần rồi vòng lại. Bạn đứng giữa bãi cát vẫy tấm vải cho đến khi cánh tay mỏi nhừ. Hai tiếng sau, một tàu cứu hộ neo ngoài rạn san hô.',
    'Day {day}: A patrol plane flies low over the island, dips its wings twice and circles back. You stand in the middle of the beach waving a strip of cloth until your arm gives out. Two hours later a rescue vessel anchors beyond the reef.');
  rs({ loc: ['island'], maxSignal: 0 },
    'Ngày {day}: Bạn đang nhặt vỏ sò ở mép nước thì nghe tiếng động cơ. Một chiếc thuyền buồm chậm rãi đi qua eo biển, và người cầm lái vô tình nhìn sang đảo. Bạn chưa kịp đứng dậy thì thuyền đã đổi hướng.',
    'Day {day}: You are picking through shells at the waterline when you hear an engine. A sailboat is slowly crossing the strait, and the helmsman happens to glance toward the island. You have barely stood up before the boat turns.');
  rs({ loc: ['island'], crewMin: 1 },
    'Ngày {day}: Một chiếc phà nhỏ cập vào bãi phía nam, thủy thủ đoàn bước xuống với nước và chăn. Họ đếm từng người một, kể cả bạn, rồi giúp cả nhóm lên boong. Bạn ngoái lại nhìn trại lần cuối, rồi không muốn nhìn nữa.',
    'Day {day}: A small ferry noses into the southern beach and the crew step down carrying water and blankets. They count everyone one by one, you included, and help the whole group aboard. You look back at the camp once, then no longer want to.');
  rs({ loc: ['island'], signal: 1 },
    'Ngày {day}: Một tàu chở hàng đi ngoài khơi bật còi dài ba lần. Bạn không tin vào tai mình cho đến khi thấy một chiếc xuồng rời khỏi mạn tàu. Người dẫn đầu kể rằng họ thấy ánh phản chiếu từ đảo ba hôm nay.',
    'Day {day}: A freighter passing offshore sounds its horn three times. You do not trust your ears until you see a launch leave its side. The man in front says they have been seeing a glint from the island for three days now.');
  rs({ loc: ['island'] },
    'Ngày {day}: Sáng sớm, bạn thấy một đội khảo sát hải dương cập bờ để lấy mẫu cát. Họ ngạc nhiên đến mức đánh rơi một chiếc thùng. Người trưởng đội mang đến cho bạn một ly cà phê nóng, và bạn khóc vì mùi của nó.',
    'Day {day}: Early in the morning you see an oceanographic team land to take sand samples. They are so startled one of them drops a crate. The team leader brings you a cup of hot coffee, and you cry at the smell of it.');

  /* desert */
  rs({ loc: ['desert'], signal: 2 },
    'Ngày {day}: Một chiếc xe địa hình dừng bên cồn cát khi người lái nhìn thấy ánh phản chiếu từ chiếc gương nhỏ của bạn. Hai người đàn ông nhảy xuống và đưa nước cho bạn trước khi nói bất cứ điều gì. Bạn uống chậm, từng ngụm, theo lời họ dặn.',
    'Day {day}: An off-road truck stops beside a dune when the driver catches the glint from your little mirror. Two men jump down and hand you water before saying anything at all. You drink slowly, a mouthful at a time, as they tell you to.');
  rs({ loc: ['desert'], signal: 3 },
    'Ngày {day}: Một chiếc máy bay quân sự bay vòng trên đầu và thả xuống một thùng nước có gắn dù nhỏ. Mười lăm phút sau, một trực thăng đáp xuống, cuốn tung cát. Bạn nhắm mắt lại và để người phi công dắt đi.',
    'Day {day}: A military aircraft circles overhead and drops a crate of water with a small parachute. Fifteen minutes later a helicopter lands and whips the sand up. You close your eyes and let the pilot lead you.');
  rs({ loc: ['desert'], maxSignal: 0 },
    'Ngày {day}: Bạn đang đi theo bóng của một vách đá thì nghe tiếng chuông lạc đà. Một đoàn lái buôn băng qua con đường cổ, và bà đi đầu đưa cho bạn một mảnh bánh mà không hỏi gì. Họ để bạn ngồi sau con lạc đà cuối cùng đến khi thấy mái nhà đầu tiên.',
    'Day {day}: You are walking in the shadow of a rock face when you hear camel bells. A trading caravan is crossing the old route, and the woman at the front hands you a piece of flatbread without asking anything. They let you ride behind the last camel until the first roof appears.');
  rs({ loc: ['desert'], crewMin: 1 },
    'Ngày {day}: Một đoàn xe chở khoáng sản đi qua và dừng lại khi thấy cả nhóm đứng cạnh nhau bên đường. Tài xế mở thùng sau, trải vài tấm chăn và đưa mọi người lên. Chẳng ai nói nhiều trong suốt đoạn đường dài, chỉ có tiếng bánh xe nghiến sỏi.',
    'Day {day}: A mineral-hauling convoy comes through and pulls up when it sees the whole group standing together by the road. The driver opens the rear bed, spreads a few blankets and lifts everyone in. Nobody says much during the long ride, only gravel grinding under the wheels.');
  rs({ loc: ['desert'], signal: 1 },
    'Ngày {day}: Một chiếc xe tuần tra biên giới dừng lại cách bạn một quãng. Người lính cầm ống nhòm nhìn lâu, rồi ra hiệu cho bạn đừng cử động. Bạn đứng yên như đá cho đến khi họ đến đủ gần.',
    'Day {day}: A border patrol vehicle stops some distance off. The soldier with the binoculars looks for a long time, then signals you not to move. You stand as still as a rock until they are close enough.');
  rs({ loc: ['desert'] },
    'Ngày {day}: Bạn tỉnh lại thấy một đứa trẻ chăn dê đang nhìn mình chằm chằm. Nó chạy đi, và một giờ sau cha nó quay lại với chiếc xe ba bánh. Bạn nhớ mãi cái mùi sữa dê ấm trong chiếc bình nhôm họ đưa cho.',
    'Day {day}: You wake to find a young goatherd staring at you. The child runs off, and an hour later the father returns with a three-wheeled cart. You will remember the smell of warm goat milk in the aluminium flask they handed you.');

  /* jungle */
  rs({ loc: ['jungle'], signal: 2 },
    'Ngày {day}: Tiếng động cơ thuyền vọng xuống từ dòng sông, và bạn chạy ra bờ với đống lửa còn cháy phía sau. Một người lái thuyền gỗ nhìn thấy khói qua tán cây và cho thuyền cập bến. Anh ta chỉ nói, tôi tưởng đó là đốt rẫy.',
    'Day {day}: The sound of a boat motor comes up from the river, and you run to the bank with your fire still burning behind you. A wooden-boat pilot saw the smoke through the canopy and brings his craft in. All he says is, I thought it was farmers burning a field.');
  rs({ loc: ['jungle'], signal: 3 },
    'Ngày {day}: Một chiếc trực thăng bay chậm theo con sông, và bạn bắn pháo sáng khi thấy bóng của nó. Dây thang rơi xuống qua khoảng trống giữa các tán cây. Một người trong khoang nắm cổ tay bạn thật chặt và kéo lên.',
    'Day {day}: A helicopter follows the river slowly, and you fire a flare when you see its shadow. A ladder drops through a gap in the canopy. A man in the cabin takes hold of your wrist very firmly and pulls you up.');
  rs({ loc: ['jungle'], maxSignal: 0 },
    'Ngày {day}: Bạn đang lội qua một con suối thì gặp một nhóm thợ săn bản địa mang cung. Họ nhìn bạn từ đầu đến chân, rồi người lớn tuổi nhất ra hiệu đi theo. Sau hai ngày đi qua những lối mòn bạn không bao giờ thấy được, họ đưa bạn đến một con đường đất.',
    'Day {day}: You are wading a stream when you meet a group of local hunters carrying bows. They look you up and down, and the eldest gestures for you to follow. After two days through trails you would never have found, they bring you out to a dirt road.');
  rs({ loc: ['jungle'], crewMin: 1 },
    'Ngày {day}: Một đội tuần tra kiểm lâm bước ra từ hàng cây, và người dẫn đầu gỡ chiếc mũ xuống. Họ chia nhau mang những người yếu nhất trên lưng suốt đoạn đường ra đến sông. Bạn đi sau cùng, chân trần, và không muốn ai nhìn thấy mặt mình.',
    'Day {day}: A ranger patrol steps out of the treeline and the one in front takes off his hat. They take turns carrying the weakest on their backs all the way to the river. You walk last, barefoot, not wanting anyone to see your face.');
  rs({ loc: ['jungle'], signal: 1 },
    'Ngày {day}: Một đội địa chất đi dọc con suối và nghe thấy tiếng búa bạn đập vào thân cây. Họ nghĩ đó là tiếng chim gõ kiến cho đến khi nghe bạn gọi. Trưởng đội đưa cho bạn chiếc bộ đàm, và giọng ở đầu kia nói rất bình tĩnh.',
    'Day {day}: A geological team walking up the stream hears you hammering on a tree trunk. They take it for a woodpecker until they hear you call. The team leader hands you a radio, and the voice at the other end is very calm.');
  rs({ loc: ['jungle'] },
    'Ngày {day}: Một chiếc thuyền chở hàng của người buôn nông sản trôi chậm trên sông, và người trên mui hét to hỏi có phải bạn không. Bạn không rõ ai đã nhắn tin cho họ. Họ chỉ đưa bạn một chiếc võng và nói đi ngủ đi.',
    'Day {day}: A produce trader\'s cargo boat drifts slowly down the river, and a man on the roof shouts to ask whether you are the one. You never learn who sent word to them. They simply hand you a hammock and tell you to go to sleep.');

  /* snow */
  rs({ loc: ['snow'], signal: 2 },
    'Ngày {day}: Màu cam của tấm bạt nổi bật trên nền tuyết, và một đội cứu hộ trượt tuyết nhận ra nó từ xa. Hai người trượt đến, rồi đắp chăn nhiệt lên người bạn trước khi hỏi tên. Giọng họ nhỏ và chậm, như thể sợ bạn vỡ ra.',
    'Day {day}: The orange of your tarp stands out against the snow, and a ski rescue team spots it from far away. Two of them glide up and wrap a thermal blanket around you before asking your name. Their voices are low and slow, as if afraid you might break.');
  rs({ loc: ['snow'], signal: 3 },
    'Ngày {day}: Cơn bão tan vào buổi sáng, và một trực thăng cứu hộ nhìn thấy khói giữa hai sườn núi. Phi công thả một người xuống bằng dây, người đó nhìn bạn rồi cười không thành tiếng. Bạn nhớ cánh quạt thổi tuyết bay như sương.',
    'Day {day}: The storm clears in the morning, and a rescue helicopter picks out your smoke between two ridges. The pilot lowers a man on a line, who looks at you and laughs without sound. You remember the rotor blowing the snow into mist.');
  rs({ loc: ['snow'], maxSignal: 0 },
    'Ngày {day}: Bạn đi theo một con suối đóng băng và gặp một người chăn cừu già với chó và xe trượt. Ông không hỏi gì, chỉ buộc bạn vào xe và hát nho nhỏ cả đoạn đường. Bạn ngủ thiếp đi trước khi tới trạm đầu tiên.',
    'Day {day}: You follow a frozen stream and meet an old shepherd with dogs and a sled. He asks nothing, just straps you onto the sled and hums quietly the whole way. You fall asleep before the first station.');
  rs({ loc: ['snow'], crewMin: 1 },
    'Ngày {day}: Một đoàn xe tuyết đi lên từ thung lũng, đèn pha quét qua những người đang đứng co ro. Người điều khiển phải gọi tên từng người để chắc ai cũng đi được. Đến sát nửa đêm, cả nhóm ngồi trong căn nhà gỗ nóng ran mà không nói câu nào.',
    'Day {day}: A convoy of snowmobiles climbs up from the valley, headlamps sweeping over the huddled group. The lead driver has to call each name to be sure everyone can walk. Near midnight the whole group sits in a hot log cabin without a word.');
  rs({ loc: ['snow'], signal: 1 },
    'Ngày {day}: Một chiếc máy bay nhỏ của lực lượng kiểm lâm bay qua thung lũng và lắc cánh khi thấy vệt khói. Họ báo vị trí về cơ sở, rồi bay vòng quanh bạn suốt hai giờ để giữ cho bạn khỏi ngủ. Bạn nhìn nó như nhìn một con chim trên cao.',
    'Day {day}: A small ranger plane crosses the valley and rocks its wings when it sees the thread of smoke. They radio your position in, then circle above you for two hours to keep you awake. You watch it like a bird in the sky.');
  rs({ loc: ['snow'] },
    'Ngày {day}: Một đội leo núi xuống từ đỉnh sau khi bỏ cuộc vì thời tiết, và họ gần như đi qua bạn. Chỉ một người ngoái lại. Họ chia cho bạn nước ấm và cùng đi xuống, nhưng bạn nhớ rõ nhất đôi găng tay len màu xanh người ấy cho mượn.',
    'Day {day}: A climbing party descends from the summit after giving up in the weather, and they very nearly walk past you. Only one of them looks back. They share warm water and take you down with them, but what you remember best are the blue wool gloves one of them lent you.');

  /* ruins */
  rs({ loc: ['ruins'], signal: 2 },
    'Ngày {day}: Tiếng còi xe vọng lên từ con phố bên dưới sau khi bạn bật chiếc đèn pin lên nóc nhà ba đêm liền. Một chiếc xe thùng chạy chậm qua đống gạch, rồi phanh lại. Người lái nhìn lên cửa sổ bạn và vẫy tay chậm rãi.',
    'Day {day}: A car horn sounds from the street below after you flash a torch from the rooftop three nights running. A box truck crawls through the rubble and stops. The driver looks up at your window and waves slowly.');
  rs({ loc: ['ruins'], signal: 3 },
    'Ngày {day}: Một chiếc máy bay không người lái bay qua tòa nhà, dừng lại trước cửa sổ bạn như đang nhìn. Một giờ sau, một đội cứu hộ mặc áo vàng đi vào từ phía cổng. Bạn nghe tiếng giày họ dội dọc cầu thang trước khi thấy mặt.',
    'Day {day}: A small drone passes the building and hangs in front of your window as if looking. An hour later a rescue team in yellow vests comes in through the gate. You hear their boots echo up the stairwell before you see any faces.');
  rs({ loc: ['ruins'], maxSignal: 0 },
    'Ngày {day}: Bạn đang bới đống tủ sách thì nghe tiếng xe tải ngoài kia, và một nhóm công nhân phá dỡ bước vào với mũ bảo hộ. Họ đứng sững khi thấy bạn ngồi giữa đống giấy. Người trưởng nhóm gỡ mũ xuống và lúng túng hỏi liệu bạn có muốn uống nước.',
    'Day {day}: You are rummaging through a collapsed bookcase when a truck sounds outside, and a demolition crew walks in wearing hard hats. They freeze at the sight of you sitting among the papers. The foreman takes off his helmet and awkwardly asks if you would like some water.');
  rs({ loc: ['ruins'], crewMin: 1 },
    'Ngày {day}: Một chiếc xe buýt cũ đến chậm rãi qua đống gạch, phát thông báo bằng loa. Cả nhóm ra khỏi những căn nhà, mỗi người mang một túi nhỏ. Người tài xế đếm đầu từng người, rồi mở cửa xe đúng lúc mưa bắt đầu rơi.',
    'Day {day}: An old bus makes its way slowly through the rubble, broadcasting an announcement over a loudspeaker. The group files out of the buildings, each person carrying one small bag. The driver counts every head, then opens the doors just as the rain starts.');
  rs({ loc: ['ruins'], signal: 1 },
    'Ngày {day}: Một đội thám hiểm đô thị đi qua khu phố, và một người phát hiện vết khói từ ống khói nhà bên cạnh. Họ bước vào cẩn thận, tay giơ cao để bạn thấy. Bạn đã quen với sự im lặng đến nỗi giọng người lạ nghe như tiếng chim lạ.',
    'Day {day}: An urban survey crew moves through the district, and one of them spots smoke from the neighbouring chimney. They come in carefully, hands raised so you can see them. You have grown so used to silence that a stranger\'s voice sounds like an unfamiliar bird.');
  rs({ loc: ['ruins'] },
    'Ngày {day}: Bạn nghe tiếng xích sắt kéo lê xa xa, rồi thấy một đoàn thu gom phế liệu với ba chiếc xe đẩy. Họ bàn nhau bằng tiếng thì thầm, rồi một phụ nữ bước ra đưa cho bạn chiếc mũ. Họ đưa bạn ra khỏi khu phố trước khi trời tối.',
    'Day {day}: You hear iron chain dragging somewhere in the distance, then see a scrap-collecting party with three handcarts. They confer in whispers, and a woman steps forward and hands you a cap. They take you out of the district before dark.');

  /* swamp */
  rs({ loc: ['swamp'], signal: 2 },
    'Ngày {day}: Một chiếc xuồng nhôm trượt qua lau sậy, và người lái chỉ tắt máy khi thấy bạn vẫy. Anh ta là kiểm lâm, đã theo dõi vệt khói trong sương suốt cả sáng. Anh đưa bạn một chiếc áo mưa còn nóng hổi vì khói động cơ.',
    'Day {day}: An aluminium skiff slides through the reeds, and the pilot only cuts the motor when he sees you wave. He is a ranger who has been following a thread of smoke in the fog all morning. He hands you a raincoat still warm from the engine.');
  rs({ loc: ['swamp'], signal: 3 },
    'Ngày {day}: Một chiếc thuyền cánh quạt của đội cứu hộ vòng qua bụi lau, kéo theo một vệt nước dài. Họ nhận ra tín hiệu ánh sáng của bạn từ xa nhờ bạn lặp đi lặp lại cùng một nhịp. Người ngồi sau dùng cả hai tay kéo bạn lên.',
    'Day {day}: A rescue airboat rounds a stand of reeds, trailing a long wake. They noticed your light signal from far away because you repeated the same rhythm over and over. The man in the back uses both hands to pull you aboard.');
  rs({ loc: ['swamp'], maxSignal: 0 },
    'Ngày {day}: Bạn đang cạy một con ốc khỏi gốc cây thì nghe tiếng mái chèo khua nước. Một bà lão đi xuồng đang kiểm tra bẫy tôm, và bà giật mình rồi lẩm bẩm vài câu. Bà chở bạn về căn nhà sàn của bà, nơi bạn ngủ thiếp đi trên sàn gỗ.',
    'Day {day}: You are prying a snail from a stump when you hear a paddle slap the water. An old woman in a dugout is checking her shrimp traps, and she startles, then mutters a few words. She takes you to her stilt house, where you fall asleep on the wooden floor.');
  rs({ loc: ['swamp'], crewMin: 1 },
    'Ngày {day}: Hai chiếc thuyền chở người dân địa phương đi chầm chậm theo kênh, mỗi người cầm một ngọn đèn. Họ tìm những người mất tích sau cơn lũ, và đã đi suốt đêm. Bạn lên thuyền cùng những người đi chung, không ai còn đủ sức để cảm ơn.',
    'Day {day}: Two boats of local people move slowly along the channel, each holding a lantern. They are searching for those missing after the flood, and have been out all night. You climb in with the others, none of you with enough strength left to say thanks.');
  rs({ loc: ['swamp'], signal: 1 },
    'Ngày {day}: Một chiếc thuyền đánh bắt cá sấu gần đó thấy cột khói thẳng đứng trong đêm không gió. Họ chèo vào rất chậm, đèn pin quét mặt nước. Một người ngạc nhiên hỏi vì sao bạn không tự đi ra.',
    'Day {day}: A boat out after gators sees a column of smoke standing straight in a windless night. They paddle in very slowly, torch beams sweeping the water. One of them asks, puzzled, why you did not walk out yourself.');
  rs({ loc: ['swamp'] },
    'Ngày {day}: Một chiếc phà nhỏ chở thư và hàng hóa dọc theo kênh, và người điều khiển thấy bạn ngồi trên gốc cây. Anh ta cho bạn lên giữa mấy bao gạo và kiện hàng. Bạn ngồi nhìn đầm lùi dần phía sau, mặt nước vẫn không động đậy.',
    'Day {day}: A small ferry carrying mail and goods works its way along the channel, and the pilot sees you sitting on a stump. He lets you up among the rice sacks and parcels. You watch the swamp slide away behind you, the water not stirring at all.');

  /* canyon */
  rs({ loc: ['canyon'], signal: 2 },
    'Ngày {day}: Tiếng cánh quạt vọng dọc hẻm, dội qua hai vách đá đến mức bạn không biết nó đến từ đâu. Rồi chiếc trực thăng hiện ra, thấp hơn đỉnh vách, và bạn vẫy gương mặt trời vào buồng lái. Người phi công hạ từ từ xuống bãi cát rộng hiếm hoi.',
    'Day {day}: Rotor noise rolls down the canyon, bouncing between the walls until you cannot tell where it comes from. Then the helicopter appears, lower than the rim, and you flash your mirror into the cockpit. The pilot sets down slowly on a rare wide patch of sand.');
  rs({ loc: ['canyon'], signal: 3 },
    'Ngày {day}: Một đội cứu hộ vách đá thả dây từ trên cao, và một người trượt xuống nhanh như hạt mưa. Anh ta kiểm tra mắt và mạch bạn trước khi buộc bạn vào dây an toàn. Bạn nhìn mặt đất rời xa mà không thấy sợ.',
    'Day {day}: A cliff rescue team drops ropes from above, and one of them slides down fast as a raindrop. He checks your eyes and pulse before clipping you into the harness. You watch the ground fall away and feel no fear.');
  rs({ loc: ['canyon'], maxSignal: 0 },
    'Ngày {day}: Một nhóm du khách đi bộ đang chụp ảnh ở khúc quanh, và một cô gái chỉ vào bạn như chỉ vào một tảng đá di chuyển. Họ chia nhau nước và bánh quy, rồi chia nhau gọi qua một chiếc điện thoại vệ tinh. Người hướng dẫn nói nhỏ rằng bạn may mắn lắm.',
    'Day {day}: A group of hikers is taking photographs at a bend, and a young woman points at you as if at a moving boulder. They share water and biscuits, then take turns on a satellite phone. Their guide says quietly that you are very lucky.');
  rs({ loc: ['canyon'], crewMin: 1 },
    'Ngày {day}: Một đội tuần tra kiểm lâm cưỡi lừa vào hẻm, và con lừa cuối cùng không mang hàng nào. Người dẫn đầu nói rằng nó dành cho người đi bộ yếu nhất. Cả nhóm lần lượt thay nhau cưỡi, và không ai nói về những ngày đã qua.',
    'Day {day}: A ranger patrol rides mules into the canyon, and the last mule carries no load. The leader says it is for the weakest walker. The group takes turns riding, and nobody speaks of the days that went before.');
  rs({ loc: ['canyon'], signal: 1 },
    'Ngày {day}: Một chiếc xe địa hình băng qua lòng sông khô, và người lái dừng lại khi thấy ánh sáng từ vách núi chớp ba lần. Anh ta nhấc ống nhòm, rồi nhấc điện đàm. Phải mất nửa giờ bạn mới tin rằng đó không phải ảo giác.',
    'Day {day}: A four-wheel-drive crosses the dry riverbed, and the driver stops when a light on the cliff flashes three times. He raises binoculars, then a radio. It takes half an hour before you believe it is not a mirage.');
  rs({ loc: ['canyon'] },
    'Ngày {day}: Bạn thấy một con ngựa không yên đứng bên dòng suối, rồi một người cưỡi ngựa khác băng qua đá đến tìm nó. Ông ta chăn bò trong vùng này suốt ba mươi năm. Ông chỉ nhìn bạn một lúc rồi nói, lên đây, đường ra nằm bên kia mỏm đá.',
    'Day {day}: You see a riderless horse standing at a creek, then another rider crossing the rocks to find it. He has run cattle in this country for thirty years. He studies you a moment and says only, climb up, the way out is past that outcrop.');

  /* cave */
  rs({ loc: ['cave'], signal: 2 },
    'Ngày {day}: Bạn nghe tiếng gõ đều từ phía trên, kim loại đập vào đá, ba nhịp ngắn rồi ba nhịp dài. Bạn gõ lại bằng viên đá, và tiếng đáp tiến gần dần cho đến khi bụi bắt đầu rơi từ trần. Một chiếc đèn xuyên qua khe hở và lia chậm qua mặt bạn.',
    'Day {day}: You hear a steady tapping from above, metal on rock, three short beats then three long. You tap back with a stone, and the answer comes closer until dust begins to fall from the ceiling. A lamp pushes through a gap and sweeps slowly across your face.');
  rs({ loc: ['cave'], signal: 3 },
    'Ngày {day}: Một đội cứu hộ hang động xuất hiện từ lối đi hẹp, bò từng người một với dây ở thắt lưng. Người đầu tiên mang cho bạn một chiếc mũ có đèn gắn sẵn. Bạn nhắm mắt trước ánh sáng, và nghe giọng ai đó nhẹ nhàng nói rằng cứ từ từ.',
    'Day {day}: A cave rescue team appears from the narrow passage, crawling one at a time with ropes at their waists. The first brings you a helmet with a lamp already fitted. You shut your eyes against the light, and hear someone say gently to take it slowly.');
  rs({ loc: ['cave'], maxSignal: 0 },
    'Ngày {day}: Bạn đang bò qua một khe hẹp thì thấy ánh sáng nhạt ở đầu bên kia, và một đàn dơi bay ra. Khe thông ra một sườn đồi với vài cây thông. Bạn nằm đó rất lâu, hít thở không khí có mùi nhựa cây, trước khi nhận ra có đường mòn ngay bên dưới.',
    'Day {day}: You are crawling through a tight crack when you see pale light at the far end, and a stream of bats pours out. The crack opens onto a hillside with a few pines. You lie there a long while breathing air that smells of resin before you notice a footpath just below.');
  rs({ loc: ['cave'], crewMin: 1 },
    'Ngày {day}: Một nhóm thợ mỏ bước vào theo đường hầm cũ, đèn trán rọi thành vệt. Họ đã nghe tiếng gọi vọng qua một giếng thông gió, và đã đào suốt hai đêm. Họ kéo từng người ra, bắt đầu với người yếu nhất.',
    'Day {day}: A party of miners comes in along an old tunnel, headlamps streaking the dark. They heard shouting echo through a ventilation shaft and have been digging for two nights. They bring everyone out one at a time, weakest first.');
  rs({ loc: ['cave'], signal: 1 },
    'Ngày {day}: Một con chó săn xuất hiện trước, mõm đầy bụi, rồi một người đàn ông đến sau với dây đèn. Họ đã đi theo vệt khói mỏng từ một khe đá trên đồi. Ông ta lắc đầu và hỏi bằng giọng khàn, bạn đã ở đây bao lâu rồi.',
    'Day {day}: A hound appears first, its muzzle full of dust, then a man behind it with a string of lights. They followed a thin thread of smoke from a crack in the hillside. He shakes his head and asks in a hoarse voice how long you have been down here.');
  rs({ loc: ['cave'] },
    'Ngày {day}: Một nhóm sinh viên địa chất đi vào tham quan hang, và người dẫn đầu đứng sững khi đèn rọi vào bạn. Họ tỏ ra rất lúng túng, rồi một cô gái đưa cho bạn chai nước và hỏi tên. Bạn nói tên mình chậm rãi, như thể nó thuộc về người khác.',
    'Day {day}: A group of geology students enters the cave on a field trip, and the leader stops short when the beam falls on you. They are very awkward about it, then a young woman hands you a bottle of water and asks your name. You say it slowly, as if it belonged to someone else.');

  /* generic */
  rs({ signal: 2 },
    'Ngày {day}: Có người nhìn thấy vệt khói của bạn và báo lên. Một chiếc xe với biển cứu hộ dừng lại bên ngoài, và hai người xuống kiểm tra. Họ nói chuyện nhẹ nhàng như với một người đang ngủ.',
    'Day {day}: Someone sees your smoke and reports it. A vehicle with rescue markings stops outside, and two people get out to check. They speak softly, as to someone asleep.');
  rs({ signal: 3 },
    'Ngày {day}: Bạn đã bật đèn tín hiệu mỗi đêm theo một nhịp cố định, và đêm nay có ánh đèn khác đáp lại. Chiếc đèn nhấp nháy rồi tiến lại gần, chậm rãi nhưng không dừng. Bạn không nhớ sau đó đã khóc hay cười.',
    'Day {day}: You have been showing a signal light every night in the same rhythm, and tonight another light answers. It blinks, then comes closer, slow but not stopping. You do not remember afterwards whether you cried or laughed.');
  rs({ signal: 4 },
    'Ngày {day}: Hai chiếc trực thăng bay song song qua bạn, một chiếc hạ thấp, chiếc kia giữ vòng trên cao. Người cứu hộ nhảy xuống, nhìn bạn rồi quay lại ra hiệu ngón cái. Bạn nhận ra tay mình vẫn nắm chặt pháo sáng đã tắt.',
    'Day {day}: Two helicopters fly past in formation, one descending while the other holds a circle overhead. A rescuer jumps down, looks you over, and turns to give a thumbs-up. You realise your hand is still gripping the spent flare.');
  rs({ maxSignal: 0 },
    'Ngày {day}: Chẳng có tín hiệu nào của bạn, vậy mà một người vẫn đi lạc đến chỗ bạn. Cô ấy là nhân viên khảo sát địa hình, đi đo đạc quanh khu vực. Cô gọi qua bộ đàm bằng giọng khó tin nổi.',
    'Day {day}: You sent no signal at all, yet a stranger wanders into your camp anyway. She is a land surveyor, out measuring the area. She calls it in over her radio in a voice that cannot quite believe it.');
  rs({ crewMin: 1 },
    'Ngày {day}: Một đội cứu hộ đến đúng lúc bạn chia nốt phần nước cuối cùng. Người dẫn đầu đếm từng người trong nhóm và ghi lại vào sổ. Bạn nhìn bút của anh ta chạy trên giấy và thấy lạ lùng vì mình còn đứng được.',
    'Day {day}: A rescue team arrives just as you split the last of the water. The leader counts each member of the group and writes it down in a notebook. You watch his pen move across the paper and find it strange that you are still standing.');
  rs({},
    'Ngày {day}: Bạn nghe một tiếng động cơ lạ ở xa, và lần này nó không biến mất. Một chiếc xe, một chiếc thuyền hoặc một cánh quạt, bạn đã không còn phân biệt được nữa. Khi ai đó gọi tên bạn từ xa, bạn mới nhận ra mình chưa bao giờ ngừng chờ.',
    'Day {day}: You hear an unfamiliar engine in the distance, and this time it does not fade. A car, a boat or a rotor, you can no longer tell. When someone calls your name from far off, you realise you never stopped waiting.');

  /* ---------- names: 13 regions of 80 names, Latin letters. A run uses the names of one region only ---------- */
  var nameSets = [
    { id: 'vietnam', vi: 'Việt Nam', en: 'Vietnam', names: 'Minh,Linh,Hùng,Lan,Tuấn,Mai,Quang,Thảo,Khoa,Nga,An,Bình,Châu,Dũng,Giang,Hà,Hải,Hạnh,Hiếu,Hoa,Hoàng,Huy,Hương,Khánh,Kiên,Lâm,Liên,Long,Mạnh,My,Nam,Ngân,Ngọc,Nhung,Phong,Phúc,Phương,Quân,Quỳnh,Sơn,Tâm,Thanh,Thành,Thịnh,Thu,Thủy,Trang,Trung,Tú,Tùng,Uyên,Vân,Việt,Vinh,Vy,Yến,Bảo,Cường,Đạt,Đức,Hân,Hiền,Khôi,Loan,Nhân,Oanh,Phát,Sang,Tài,Thái,Thuận,Trâm,Trí,Tuyết,Vũ,Xuân,Diệp,Duyên,Hòa,Lộc'.split(',') },
    { id: 'english', vi: 'Anh, Mỹ', en: 'UK and USA', names: 'James,Emily,Oliver,Grace,Henry,Rachel,Tom,Hannah,Daniel,Claire,Jack,Sophie,Harry,Lucy,George,Chloe,Ben,Ella,Sam,Megan,Luke,Anna,Ryan,Laura,Adam,Kate,Ethan,Zoe,Noah,Amelia,Liam,Alice,Owen,Holly,Nathan,Ruby,Jacob,Eleanor,Max,Isla,Leo,Molly,Finn,Hazel,Caleb,Freya,Dylan,Nora,Connor,Violet,Elliot,Piper,Mason,Paige,Wyatt,Quinn,Jonah,Tessa,Scott,Wendy,Peter,Diane,Frank,Helen,Walter,Marion,Ray,June,Carl,Ivy,Neil,Joan,Gavin,Maeve,Hugh,Rosie,Toby,Beth,Dean,Faye'.split(',') },
    { id: 'spanish', vi: 'Tây Ban Nha, Mỹ Latinh', en: 'Spain and Latin America', names: 'Carlos,Lucía,Mateo,Sofía,Diego,Marisol,Andrés,Camila,Rafael,Inés,Javier,Carmen,Pablo,Elena,Sergio,Marta,Alejandro,Paula,Miguel,Lola,Álvaro,Rosa,Hugo,Julia,Raúl,Pilar,Iván,Nuria,Óscar,Silvia,Adrián,Teresa,Rubén,Alba,Jorge,Ana,Luis,Isabel,Fernando,Valeria,Emilio,Gabriela,Tomás,Daniela,Nicolás,Mariana,Santiago,Catalina,Joaquín,Renata,Ricardo,Esperanza,Gonzalo,Abril,Cristian,Lourdes,Felipe,Ximena,Mauricio,Dolores,Ignacio,Paloma,Enrique,Soledad,Manuel,Victoria,Bruno,Fabiola,Ramón,Leticia,Héctor,Guadalupe,Armando,Clara,Salvador,Irene,Leandro,Noelia,Esteban,Milagros'.split(',') },
    { id: 'portuguese', vi: 'Brazil, Bồ Đào Nha', en: 'Brazil and Portugal', names: 'João,Beatriz,Pedro,Ana,Tiago,Mariana,Rui,Catarina,Gabriel,Larissa,Lucas,Fernanda,Rafaela,Gustavo,Isadora,Thiago,Juliana,Matheus,Bianca,Henrique,Letícia,Vinícius,Camila,Bruno,Amanda,Leonardo,Patrícia,Caio,Aline,Diogo,Sónia,Fábio,Raquel,Márcio,Helena,Rodrigo,Vanessa,Paulo,Débora,Eduardo,Luana,André,Teresa,Ricardo,Cláudia,Nuno,Joana,Marcelo,Renata,Felipe,Sílvia,Gonçalo,Natália,Alexandre,Marta,Sérgio,Eliane,Otávio,Clarice,Jorge,Lívia,Miguel,Ágata,Rogério,Marina,Davi,Tatiana,Artur,Simone,Heitor,Flávia,Samuel,Vera,Caetano,Luísa,Duarte,Iara,Wagner,Nair,Elias'.split(',') },
    { id: 'french', vi: 'Pháp', en: 'France', names: 'Pierre,Camille,Luc,Julie,Antoine,Chloé,Hugo,Manon,Louis,Léa,Mathieu,Sarah,Thomas,Inès,Nicolas,Margaux,Julien,Océane,Maxime,Élise,Baptiste,Clémence,Quentin,Pauline,Alexandre,Marion,Romain,Aurélie,Étienne,Juliette,Benoît,Anaïs,Théo,Mathilde,Guillaume,Noémie,Arnaud,Capucine,Rémi,Solène,Sébastien,Delphine,Vincent,Lucie,Jérôme,Amélie,Olivier,Bérénice,Gaspard,Colette,Fabrice,Odile,Mathis,Agathe,Damien,Eugénie,Yann,Madeleine,Clément,Sabine,Lucas,Rosalie,Florent,Apolline,Gérard,Hélène,Raphaël,Violette,Xavier,Josette,Didier,Nadège,Armand,Blanche,Loïc,Ghislaine,Marcel,Yvonne,Bastien,Lorraine'.split(',') },
    { id: 'german', vi: 'Đức', en: 'Germany', names: 'Lars,Ingrid,Mikael,Astrid,Hans,Greta,Klaus,Heidi,Jonas,Lena,Felix,Anja,Lukas,Katrin,Stefan,Sabine,Tobias,Nadine,Matthias,Birgit,Jan,Marlene,Dieter,Ute,Florian,Hanna,Markus,Petra,Niklas,Svenja,Jürgen,Gisela,Moritz,Elke,Sven,Franziska,Rainer,Annika,Kai,Johanna,Bernd,Renate,Leon,Sophie,Wolfgang,Monika,Timo,Silke,Fabian,Brigitte,Heinrich,Charlotte,Ulrich,Helga,Philipp,Mara,Ralf,Ilse,Konrad,Theresa,Emil,Waltraud,Axel,Luise,Gustav,Frieda,Henning,Vera,Otto,Karin,Max,Emma,Erik,Clara,Anselm,Lotte,Dirk,Bettina,Hartmut,Tilda'.split(',') },
    { id: 'russian', vi: 'Nga', en: 'Russia', names: 'Dmitri,Katya,Pavel,Irina,Marek,Zofia,Nikola,Milena,Anton,Olga,Alexei,Natasha,Boris,Svetlana,Sergei,Tatiana,Ivan,Anastasia,Mikhail,Elena,Vladimir,Marina,Andrei,Oksana,Yuri,Galina,Viktor,Nadia,Oleg,Vera,Igor,Lyudmila,Maxim,Daria,Roman,Polina,Konstantin,Yulia,Kirill,Alina,Nikita,Larisa,Gleb,Zoya,Stepan,Valentina,Arkady,Lidia,Fyodor,Tamara,Leonid,Ksenia,Denis,Raisa,Timur,Vasilisa,Artem,Inna,Egor,Alyona,Ilya,Sasha,Vadim,Yelena,Grigory,Klara,Matvey,Nina,Rostislav,Sonya,Bogdan,Agnia,Taras,Lada,Zhenya,Mila,Veronika,Radomir,Yaroslav,Evgenia'.split(',') },
    { id: 'turkish', vi: 'Thổ Nhĩ Kỳ', en: 'Turkey', names: 'Emre,Elif,Mehmet,Ayşe,Mustafa,Zeynep,Ahmet,Fatma,Burak,Selin,Can,Deniz,Cem,Esra,Kerem,Gül,Onur,Merve,Murat,Büşra,Serkan,Aylin,Tolga,Derya,Barış,Ebru,Ozan,Yasemin,Kaan,Pınar,Hakan,Sevgi,Volkan,Nur,Emir,Ceren,Furkan,İpek,Umut,Melek,Arda,Tuba,Yiğit,Defne,Eren,Hülya,Berk,Ece,Oğuz,Sibel,Tarık,Naz,Selim,Aslı,Kemal,Leyla,Orhan,Damla,Levent,Sema,Cengiz,Özge,Mert,Gamze,Tuncay,Nazlı,Erdem,Banu,Alp,Sinem,Doruk,Beren,Taner,Canan,Rüzgar,Ilgaz,Efe,Duygu,Bora,Nehir'.split(',') },
    { id: 'arabic', vi: 'Ả Rập', en: 'Arab world', names: 'Omar,Layla,Yusuf,Samira,Tariq,Noor,Karim,Dalia,Reza,Soraya,Ahmed,Fatima,Hassan,Aisha,Khalid,Mariam,Ali,Zainab,Hamza,Hana,Ibrahim,Salma,Mahmoud,Nadia,Mustafa,Rania,Faisal,Huda,Walid,Amal,Sami,Leila,Nabil,Yasmin,Rashid,Dina,Jamal,Lina,Adel,Maha,Bilal,Sara,Zayd,Rim,Imran,Jana,Marwan,Farah,Saeed,Nour,Idris,Basma,Anwar,Ghada,Fadi,Sawsan,Malik,Hind,Qasim,Widad,Hadi,Suha,Majid,Amira,Ziad,Lubna,Tamer,Reem,Nasser,Safiya,Ayman,Iman,Rami,Mona,Jaber,Zahra,Habib,Shams,Tahir,Samar'.split(',') },
    { id: 'indian', vi: 'Ấn Độ', en: 'India', names: 'Arjun,Priya,Ravi,Anjali,Rahul,Neha,Vikram,Pooja,Amit,Sunita,Rohan,Kavya,Sanjay,Divya,Aditya,Meera,Karan,Ananya,Deepak,Shreya,Manish,Lakshmi,Nikhil,Radha,Suresh,Isha,Vivek,Anita,Rajesh,Tara,Ashok,Sneha,Gopal,Nisha,Harish,Swati,Kunal,Rekha,Mohan,Aarti,Pranav,Geeta,Sunil,Madhavi,Tarun,Usha,Varun,Bhavna,Yash,Chitra,Dev,Padma,Ishaan,Rashmi,Naveen,Sarita,Omkar,Vidya,Sachin,Jyoti,Ritesh,Kiran,Dhruv,Savita,Gaurav,Leela,Hemant,Mala,Lalit,Nalini,Prakash,Poonam,Siddharth,Uma,Tushar,Zoya,Imtiaz,Farida,Aman,Bina'.split(',') },
    { id: 'chinese', vi: 'Trung Quốc', en: 'China', names: 'Wei,Mei,Li,Jing,Chen,Xiu,Hao,Yan,Jun,Lan,Ming,Fang,Tao,Hua,Lei,Ying,Bo,Xia,Peng,Ling,Kai,Qing,Yong,Rui,Feng,Shu,Gang,Yue,Hui,Dan,Jian,Na,Liang,Zhen,Bin,Xue,Cheng,Hong,Dong,Ping,Xin,Yu,Zhi,Mingyu,Haoran,Ziyi,Yuxuan,Jiayi,Xiaoyu,Chenyu,Ruoxi,Boyu,Siyu,Zihan,Yichen,Meilin,Shuang,Wenjun,Yifan,Xinyi,Zhiwei,Qiang,Lihua,Weiming,Jiahui,Tianyu,Yuting,Jinhai,Xiaoling,Guang,Yanling,Zhong,Mulan,Shan,Lijun,Hongwei,Anqi,Yunfei,Linlin,Haiyan'.split(',') },
    { id: 'japanese', vi: 'Nhật Bản', en: 'Japan', names: 'Hiro,Yuki,Haruto,Sakura,Ren,Aoi,Sota,Hana,Yuto,Rin,Kenji,Akiko,Takeshi,Emi,Daiki,Mio,Shin,Yui,Kaito,Nanami,Ryo,Haruka,Taro,Misaki,Kenta,Ayaka,Naoki,Kaori,Satoshi,Chiyo,Hideo,Noriko,Masaru,Reiko,Tomoya,Saki,Shota,Natsumi,Itsuki,Mika,Yamato,Tomoko,Koji,Yoko,Makoto,Sayuri,Riku,Hinata,Isamu,Fumiko,Daichi,Asuka,Hayato,Midori,Jun,Keiko,Akira,Michiko,Eiji,Setsuko,Goro,Mai,Tsubasa,Izumi,Ryota,Nao,Shigeru,Yumi,Takumi,Ayumi,Osamu,Kasumi,Kazuki,Rei,Minato,Sumire,Haru,Toshiro,Kenzo,Yuna'.split(',') },
    { id: 'korean', vi: 'Hàn Quốc', en: 'Korea', names: 'Min-jun,Seo-yeon,Ji-ho,Ha-eun,Do-yun,Soo-ah,Joon-woo,Ji-woo,Hyun-woo,Yu-na,Seung-min,Eun-ji,Tae-yang,Min-seo,Jin-woo,Da-eun,Sung-ho,Hye-jin,Dong-hyun,Soo-jin,Ye-jun,Chae-won,Kyung-soo,Bo-ram,Young-ho,Mi-rae,Jae-won,Na-yeon,Sang-woo,Yeon-woo,Woo-jin,Ji-min,Chul-soo,Hee-young,Kwang-ho,Sun-hee,Byung-hun,Eun-bi,Gun-woo,Ara,Tae-hyun,Ji-yeon,Han-gyeol,Sol,Seok-jin,Hae-won,Jung-min,Nari,Ki-tae,Bit-na,Dae-ho,Yoo-jin,Jun-seo,Hyo-jin,Si-woo,Boram,Yong-gi,Mi-na,Sung-min,Eun-woo,Hyeon-seok,So-yeon,Beom-su,Ga-eul,Jae-hyun,Hae-in,Myung-soo,Yeong-ja,Tae-woo,Ju-won,Seung-hyun,Dahye,Kang-dae,Sae-rom,Il-woo,Haneul,Cheol-min,Areum,Hyun-ji,Joo-hyuk'.split(',') }
  ];
  D.nameSets = nameSets;
  nameSets.forEach(function (s) { s.names.forEach(function (n) { D.names.vi.push(n); D.names.en.push(n); }); });

  /* ---------- backstories ---------- */
  function bs(vi, en) { D.backstories.push({ vi: vi, en: en }); }
  bs('Từng là thợ máy trên tàu hàng.', 'Used to be a mechanic on a cargo ship.');
  bs('Lớn lên ở một trang trại ven sông.', 'Grew up on a farm by a river.');
  bs('Hai năm làm y tá ở một phòng khám nhỏ.', 'Spent two years as a nurse at a small clinic.');
  bs('Từng đi lính nghĩa vụ ở vùng núi.', 'Did national service in the mountains.');
  bs('Làm đầu bếp cho một nhà ăn công trường.', 'Cooked for a construction-site canteen.');
  bs('Có một đứa em gái đang chờ ở quê.', 'Has a younger sister waiting at home.');
  bs('Bỏ dở năm cuối đại học vì chuyện gia đình.', 'Left university in the last year over a family matter.');
  bs('Từng lái xe tải đường dài suốt mười năm.', 'Drove long-haul trucks for ten years.');
  bs('Thợ điện chuyên sửa đèn đường.', 'An electrician who repaired streetlights.');
  bs('Lớn lên trong một làng chài nhỏ.', 'Grew up in a small fishing village.');
  bs('Từng dạy tiếng Anh cho trẻ em ở vùng cao.', 'Once taught English to children in the highlands.');
  bs('Làm việc ở kho hàng cảng suốt thời trẻ.', 'Worked at a harbour warehouse in youth.');
  bs('Đã đi qua ba quốc gia chỉ với một ba lô.', 'Crossed three countries with nothing but a backpack.');
  bs('Từng là thợ mộc làm đồ gia dụng.', 'Was a carpenter making household furniture.');
  bs('Thích đọc sách và luôn mang theo một cuốn.', 'Loves reading and always carries a book.');
  bs('Từng là cứu hộ viên ở một bãi biển đông người.', 'Worked as a lifeguard on a crowded beach.');
  bs('Lớn lên cùng ông bà trong một thị trấn mỏ.', 'Grew up with grandparents in a mining town.');
  bs('Người ít nói, nhưng không bao giờ bỏ việc dở.', 'A quiet person who never leaves a job half done.');
  bs('Từng bán hàng rong ở chợ đêm nhiều năm.', 'Sold goods at a night market for years.');
  bs('Từng làm bảo vệ ca đêm cho một tòa nhà văn phòng.', 'Worked the night watch at an office building.');
  bs('Học nghề sửa đồng hồ từ cha mình.', 'Learned watch repair from his father.');
  bs('Chơi trống trong một ban nhạc nhỏ ở quán cà phê.', 'Played drums in a small café band.');
  bs('Từng lạc trong rừng một đêm hồi còn nhỏ.', 'Once spent a night lost in the woods as a child.');
  bs('Nuôi một con chó mà bây giờ vẫn còn nhớ.', 'Raised a dog and still misses it.');
})(typeof window !== 'undefined' ? window : globalThis);
