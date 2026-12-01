(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];

  /* helpers: out(p, vi, en, fx), opt(vi, en, outs, extra) */
  function out(p, vi, en, fx, cause) {
    var o = { p: p, vi: vi, en: en, fx: fx || {} };
    if (cause) o.cause = { vi: cause[0], en: cause[1] };
    return o;
  }
  function opt(vi, en, outs, extra) {
    var o = { vi: vi, en: en, outs: outs };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function hint(vi, en) { return { vi: vi, en: en }; }
  function ev(o) { D.events.push(o); }
  var LEAVE = function (vi, en, ovi, oen) {
    return opt(vi, en, [out(1,
      ovi || '{Who} bỏ đi và không nghĩ đến nó nữa.',
      oen || '{Who} walked away and put it out of mind.', {})]);
  };

  /* ================= PART 1: CHAINS ================= */

  /* 1. Locked hatch (classic + endless) */
  ev({
    id: 'c_hatch_1', w: 1, when: { minDay: 2 },
    title: { vi: 'Cửa hầm khóa', en: 'The locked hatch' },
    vi: "Dưới lớp đất và dây leo, {who} lộ ra một nắp thép tròn có ổ khóa to bằng nắm tay. Bên dưới có tiếng nước nhỏ giọt, nghĩa là bên trong có thể còn khô ráo.",
    en: "Under the soil and vines {who} uncovered a round steel hatch with a padlock the size of a fist. Something dripped below, so the inside might still be dry.",
    opts: [
      opt("Cạy khóa bằng xà beng", "Force it with a crowbar", [
        out(3, "Ổ khóa gãy sau nhiều lần nạy. {Who} đánh dấu nắp hầm rồi nghỉ lấy sức.", "The lock snapped after many tries. {Who} marked the hatch and rested.", { stats: { en: -10 }, chain: [{ id: 'c_hatch_3', days: [2, 3] }] }),
        out(1, "Xà beng trượt, đập vào tay {whose}. Khóa vẫn nguyên.", "The bar slipped and struck {whose} hand. The lock held.", { stats: { hp: -10 }, chain: [{ id: 'c_hatch_2', days: [2, 4] }] })
      ], { need: { items: { crowbar: 1 } }, risk: true }),
      opt("Đi tìm chìa khóa quanh đây", "Search the area for a key", [
        out(1, "{Who} lục quanh nhiều giờ, chỉ thấy một mảnh giấy ghi chú ướt nát.", "{Who} combed the area for hours and found only a sodden scrap of paper with writing on it.", { stats: { en: -8 }, chain: [{ id: 'c_hatch_2', days: [2, 5] }] })
      ]),
      LEAVE("Để nắp hầm yên", "Leave the hatch alone", "{Who} phủ đất lại lên nắp hầm và đi chỗ khác.", "{Who} covered the hatch with soil again and moved on.")
    ]
  });
  ev({
    id: 'c_hatch_2', chainOnly: true,
    title: { vi: 'Mảnh giấy ghi chú', en: 'The paper scrap' },
    vi: "{Who} đọc được mảnh giấy đã khô: người giữ hầm giấu chìa dưới một tảng đá có khắc dấu thập, gần chỗ nước đọng.",
    en: "{Who} made out the dried paper: the keeper of the hatch had hidden the key beneath a stone marked with a cross, near the standing water.",
    opts: [
      opt("Lật từng tảng đá tìm dấu thập", "Turn stones until you find the cross", [
        out(3, "{Who} thấy tảng đá khắc dấu, bên dưới là một chiếc chìa gỉ sét.", "{Who} found the marked stone and a rusted key beneath it.", { stats: { en: -12 }, items: { key: 1 }, chain: [{ id: 'c_hatch_3', days: [2, 4] }] }),
        out(1, "{Who} lật đá nhiều giờ liền, chỉ bị rắn cắn nhẹ vào cổ tay.", "{Who} turned stones for hours and got only a mild snake bite on the wrist.", { stats: { hp: -10, en: -12 }, chain: [{ id: 'c_hatch_3', days: [3, 5] }] })
      ], { risk: true, hint: hint('có thể bị thương', 'you may get hurt') }),
      LEAVE("Quên chuyện cái hầm", "Forget about the hatch", "{Who} vo viên mảnh giấy và quên chuyện cái hầm.", "{Who} crumpled the paper and forgot about the hatch.")
    ]
  });
  ev({
    id: 'c_hatch_3', chainOnly: true,
    title: { vi: 'Bên dưới nắp hầm', en: 'Below the hatch' },
    vi: "{Who} quay lại nắp hầm. Hơi lạnh và mùi kim loại bốc lên khi nắp được mở ra.",
    en: "{Who} returned to the hatch. Cold air and a smell of metal rose when it finally opened.",
    opts: [
      opt("Xuống thang bằng đuốc", "Climb down with a torch", [
        out(3, "Căn hầm nhỏ vẫn còn nguyên các thùng đồ khô và một hộp thuốc.", "The small bunker still held dry crates and a medical box.", { items: { cannedfood: [2, 3], medicine: 1, water: 2 }, stats: { mo: 8 } }),
        out(1, "Một bậc thang gỉ gãy dưới chân. {Who} ngã nhưng vẫn kịp mang được vài hộp lên.", "A rusted rung gave way. {Who} fell, but still carried a few cans out.", { items: { cannedfood: 2 }, stats: { hp: -15 } })
      ], { need: { items: { torch: 1 } } }),
      opt("Thả dây xuống kéo đồ lên", "Lower a rope and haul things up", [
        out(1, "{Who} móc được vài hộp trong bóng tối. Không nhiều, nhưng an toàn.", "{Who} hooked a few containers in the dark. Not much, but safe.", { items: { cannedfood: 1, water: 1 } })
      ], { need: { items: { rope: 1 } } }),
      opt("Đóng lại và rời đi", "Close it and leave", [out(1, "{Who} không dám xuống nơi tối đen đó.", "{Who} did not dare go down into the dark.", {})])
    ]
  });

  /* 2. Sick stranger and the herbs (classic + endless) */
  ev({
    id: 'c_fever_1', w: 1, when: { minDay: 3 },
    title: { vi: 'Người lạ đang sốt', en: 'A stranger with fever' },
    vi: "Một người đàn ông gầy gò gục bên rìa chỗ ở của nhóm, người nóng hầm hập. Anh thều thào rằng chỉ cần vài loại lá đắng mọc ở nơi xa là hạ được cơn sốt.",
    en: "A thin man slumped at the edge of the camp, burning with fever. He whispered that a few bitter leaves from a far place would break it.",
    opts: [
      opt("Cho anh nước và chỗ nằm nghỉ", "Give him water and a place to lie", [
        out(1, "Anh uống vài ngụm nước rồi ngủ thiếp đi. {Who} biết anh cần nhiều hơn thế.", "He drank and fell asleep. {Who} knew he needed more than this.", { items: { water: -1 }, chain: [{ id: 'c_fever_2', days: [2, 3] }] })
      ], { need: { items: { water: 1 } } }),
      opt("Đưa thuốc cho anh", "Give him medicine", [
        out(1, "Cơn sốt dịu đi. Anh cảm ơn {who} rồi lên đường, để lại một nắm đồ đổi chác.", "The fever eased. He thanked {who} and moved on, leaving a handful of trade goods.", { items: { medicine: -1, trinket: 2 }, stats: { mo: 5 } })
      ], { need: { items: { medicine: 1 } } }),
      LEAVE("Bảo anh đi chỗ khác", "Send him elsewhere", "{Who} bảo anh đi chỗ khác. Anh gượng đứng dậy và đi.", "{Who} told him to go elsewhere. He struggled to his feet and went.")
    ]
  });
  ev({
    id: 'c_fever_2', chainOnly: true,
    title: { vi: 'Lá đắng', en: 'The bitter leaves' },
    vi: "Cơn sốt của anh không lui. Anh tả cây đó mọc ở khe suối cách chừng nửa ngày đường, dưới những tảng đá ẩm.",
    en: "His fever did not break. He described the plant: it grew in a stream cleft about half a day away, under wet rocks.",
    opts: [
      opt("Đi hái lá", "Go and gather the leaves", [
        out(3, "{Who} tìm thấy bụi lá đắng đúng chỗ anh tả và hái đầy một túi.", "{Who} found the bitter plant where he had said and filled a pouch.", { items: { herbs: [2, 3] }, stats: { en: -20 }, chain: [{ id: 'c_fever_3', days: [1, 2] }] }),
        out(1, "Đá ẩm trơn khiến {who} trượt ngã, nhưng vẫn hái được ít lá.", "The wet rocks made {who} slip, but {who} still gathered some leaves.", { items: { herbs: 1 }, stats: { hp: -12, en: -20 }, chain: [{ id: 'c_fever_3', days: [1, 3] }] })
      ], { risk: true, hint: hint('đường xa và trơn trượt', 'a long and slippery way') }),
      opt("Nhờ một thành viên nhóm đi hái", "Send a crew member", [
        out(2, "Người được cử đi mang về một nắm lá, mệt nhưng không sao.", "The one sent returned with a handful of leaves, tired but unharmed.", { items: { herbs: 2 }, crew: { hurt: 5 }, chain: [{ id: 'c_fever_3', days: [1, 2] }] })
      ], { need: { crewMin: 1 } }),
      opt("Để anh tự lo", "Leave him to it", [out(1, "Sáng hôm sau chỗ nằm của anh trống không.", "The next morning his bedding was empty.", {})])
    ],
    when: {}
  });
  ev({
    id: 'c_fever_3', chainOnly: true,
    title: { vi: 'Người bệnh hồi sức', en: 'The patient turns' },
    vi: "{Who} đã có chỗ lá đắng trong tay và người đàn ông vẫn còn thở. Việc còn lại là chăm anh qua những giờ khó nhất.",
    en: "{Who} held the leaves and the man was still breathing. What remained was to nurse him through the worst hours.",
    opts: [
      opt("Nấu lá và túc trực bên anh", "Brew the leaves and sit beside him", [
        out(3, "Đến sáng cơn sốt lui. Anh tên {newcomer}, {trait}, xin một chỗ nằm và ở lại làm việc với nhóm.", "By morning the fever was gone. He gave his name as {newcomer}, {trait}, and asked for a place to sleep and work with the group.", { items: { herbs: -1 }, crew: { add: 1 }, stats: { mo: 10, en: -10 } }),
        out(1, "Anh khỏe lại nhưng ra đi lúc rạng sáng, để lại đôi bao tay làm quà.", "He recovered but left at dawn, a pair of gloves left as thanks.", { items: { herbs: -1, cloth: 1 }, stats: { mo: 5 } })
      ], { need: { items: { herbs: 1 } } }),
      opt("Cho uống nước rồi để anh nghỉ", "Give water and let him rest", [
        out(1, "Không có thuốc, anh không qua nổi đêm. {Who} chôn anh ở rìa chỗ ở.", "Without medicine he did not last the night. {Who} buried him at the edge of the camp.", { stats: { mo: -10 } })
      ])
    ]
  });

  /* 3. Night light (classic only) */
  ev({
    id: 'c_light_1', w: 1, when: { mode: 'classic', minDay: 4, time: 'night' },
    title: { vi: 'Ánh sáng ban đêm', en: 'A light at night' },
    vi: "Giữa đêm, một đốm sáng trắng lóe lên ở phía xa rồi tắt. Mười phút sau nó lại sáng, đều đặn như có người bật tắt.",
    en: "Deep in the night a white spark flashed far off, then went dark. Ten minutes later it flashed again, evenly, as if someone were working it.",
    opts: [
      opt("Ghi hướng và đếm nhịp sáng", "Take a bearing and count the flashes", [
        out(1, "{Who} ghi lại hướng và nhịp sáng. Nó không giống thứ của thiên nhiên.", "{Who} recorded the bearing and rhythm. It did not look natural.", { stats: { en: -5 }, chain: [{ id: 'c_light_2', days: [2, 4] }] })
      ]),
      opt("Đốt lửa đáp lại", "Answer with a fire", [
        out(2, "{Who} đốt một đống lửa lớn. Đốm sáng ngừng một lúc lâu rồi tắt hẳn.", "{Who} lit a big fire. The spark stopped for a long while, then was gone.", { items: { wood: -2 }, signal: 1, chain: [{ id: 'c_light_2', days: [2, 4] }] })
      ], { need: { items: { wood: 2 } } }),
      LEAVE("Bỏ qua", "Ignore it", "{Who} quay đi. Đốm sáng vẫn nhấp nháy ở xa một lúc nữa.", "{Who} turned away. The spark kept flashing in the distance a while longer.")
    ]
  });
  ev({
    id: 'c_light_2', chainOnly: true, when: { mode: 'classic', time: 'day' },
    title: { vi: 'Đi theo ánh sáng', en: 'Toward the light' },
    vi: "Dưới ánh sáng ban ngày, {who} đi theo hướng đã ghi. Quãng đường dài hơn dự tính, và dọc đường có dấu bánh xe cũ trên nền đất.",
    en: "In daylight {who} followed the recorded bearing. It was farther than expected, and old wheel tracks showed in the dirt.",
    opts: [
      opt("Đi tiếp tới cùng", "Follow it to the end", [
        out(3, "{Who} đến một trạm gác hoang. Một tấm gương kim loại gắn trên cột đang quay theo gió: đó là thứ đã tạo ra đốm sáng.", "{Who} reached an abandoned post. A metal mirror on a pole turned in the wind: that was the light.", { stats: { en: -20 }, chain: [{ id: 'c_light_3', days: [2, 3] }] }),
        out(1, "{Who} đi lạc nhiều giờ dưới nắng mới tìm lại được hướng.", "{Who} lost hours in the sun before finding the bearing again.", { stats: { en: -25, hp: -5 }, chain: [{ id: 'c_light_3', days: [3, 4] }] })
      ], { risk: true, hint: hint('đường xa, tốn sức', 'long and tiring') }),
      opt("Quay lại, quá xa", "Turn back, too far", [out(1, "{Who} về lại trại cuối ngày, tay không.", "{Who} returned to camp late in the day, empty-handed.", { stats: { en: -10 } })])
    ]
  });
  ev({
    id: 'c_light_3', chainOnly: true, when: { mode: 'classic' },
    title: { vi: 'Trạm gác hoang', en: 'The empty post' },
    vi: "Trạm gác có giường sắt, một tủ khóa và chiếc gương tín hiệu gắn trên cột. Dấu giày trong bụi cho thấy có người ở đây cách đây vài tuần.",
    en: "The post had iron cots, a locked cabinet and the signal mirror on its pole. Boot prints in the dust showed that someone had been here a few weeks before.",
    opts: [
      opt("Mở tủ và chỉnh gương hướng ra xa", "Open the cabinet and aim the mirror outward", [
        out(3, "Trong tủ có pháo sáng và một cuộn dây. {Who} xoay gương ra hướng biển, ai đi qua cũng sẽ thấy.", "The cabinet held flares and a coil of rope. {Who} turned the mirror outward, where anyone passing would see it.", { items: { flare: 2, rope: 1 }, signal: 3, stats: { mo: 8 } }),
        out(1, "Tủ trống. {Who} vẫn xoay gương về hướng có thể có tàu bè đi qua.", "The cabinet was empty. {Who} still turned the mirror toward where ships might pass.", { signal: 2 })
      ], { need: { anyOf: ['crowbar', 'machete', 'axe', 'knife'] } }),
      opt("Nhặt vài thứ rồi quay về", "Take what you can and go back", [
        out(1, "{Who} nhặt một tấm chăn và vài hộp thiếc rồi quay về.", "{Who} took a blanket and a few tins and headed back.", { items: { cannedfood: 1, blanket: 1 } })
      ])
    ]
  });

  /* 4. Trail of footprints (endless) */
  ev({
    id: 'c_trail_1', w: 1, when: { mode: 'endless', minDay: 6, time: 'day' },
    title: { vi: 'Dấu chân lạ', en: 'Strange footprints' },
    vi: "Lúc trời vừa sáng, {who} thấy dấu chân người trên bùn, nhiều đôi, vòng quanh trại rồi mất hút về phía đồi. Không ai trong nhóm đã đi hướng đó.",
    en: "At first light {who} found human footprints in the mud, several pairs, circling the camp before vanishing toward the hills. Nobody in the group had gone that way.",
    opts: [
      opt("Lần theo dấu chân", "Follow the tracks", [
        out(2, "Dấu chân dẫn tới một khe núi khuất gió. {Who} thấy khói của một nhóm nhỏ.", "The tracks led to a sheltered gully. {Who} saw the smoke of a small group.", { stats: { en: -8 }, chain: [{ id: 'c_trail_2', days: [2, 3] }] }),
        out(1, "Mưa xóa dấu giữa chừng, {who} mất nhiều giờ vô ích.", "Rain wiped the tracks halfway and {who} lost hours for nothing.", { stats: { en: -8 } })
      ]),
      opt("Cắt người gác cho đêm tới", "Set a watch for the coming night", [
        out(1, "Đêm đó không có gì xảy ra, nhưng đến rạng sáng thấy một bóng người trên sườn đồi.", "Nothing happened that night, but at dawn a figure stood on the hillside.", { stats: { en: -6 }, chain: [{ id: 'c_trail_2', days: [2, 4] }] })
      ]),
      LEAVE("Xóa dấu và coi như chưa có gì", "Brush them out and say nothing", "{Who} xóa các dấu chân và không nhắc chuyện này với ai.", "{Who} brushed out the prints and told no one.")
    ]
  });
  ev({
    id: 'c_trail_2', chainOnly: true, when: { mode: 'endless' },
    title: { vi: 'Nhóm người trong khe núi', en: 'The group in the gully' },
    vi: "{Who} quan sát từ xa: bốn năm người, một đứa trẻ và một đống hàng ít ỏi. Họ cũng đã theo dõi từ nãy giờ.",
    en: "{Who} watched from a distance: four or five people, a child, and a meagre pile of goods. They had been watching too.",
    opts: [
      opt("Bước ra, tay không, nói chuyện", "Step out empty-handed and talk", [
        out(3, "Họ là dân lạc đường. Họ muốn đổi công lấy chỗ ngủ và chút thức ăn.", "They were drifters. They offered work in exchange for a place to sleep and some food.", { chain: [{ id: 'c_trail_3', days: [2, 3] }] }),
        out(1, "Họ lặng lẽ rút lui, nhưng một người chịu đổi vài thứ với {who}.", "They withdrew in silence, but one agreed to swap a few things with {who}.", { items: { food: -1, trinket: 1 }, chain: [{ id: 'c_trail_3', days: [3, 5] }] })
      ]),
      opt("Cầm vũ khí tiến lại", "Approach armed", [
        out(2, "Họ hoảng sợ, bỏ lại ít đồ rồi chạy mất. {Who} thấy mình đã làm sai.", "They panicked, left some gear and ran. {Who} felt it had been wrong.", { items: { scrap: 2, cloth: 1 }, stats: { mo: -8 } }),
        out(1, "Họ ném đá, {who} phải lùi lại với vết bầm.", "They threw stones and {who} fell back bruised.", { stats: { hp: -10 }, attack: true })
      ], { need: { anyOf: ['spear', 'bow', 'machete', 'pistol'] }, risk: true }),
      LEAVE("Rút về trại", "Return to camp", "{Who} lặng lẽ rút về trại.", "{Who} withdrew quietly to camp.")
    ]
  });
  ev({
    id: 'c_trail_3', chainOnly: true, when: { mode: 'endless', time: 'day' },
    title: { vi: 'Họ đến cổng', en: 'At the gate' },
    vi: "Cuối buổi chiều, nhóm người lạ đứng trước cổng trại, hai tay giơ lên cho thấy không mang gì.",
    en: "In the late afternoon the strangers stood outside the camp, hands raised to show they carried nothing.",
    opts: [
      opt("Cho họ vào, chia chỗ nằm", "Let them in and share the shelter", [
        out(3, "{newcomer} ở lại, {trait}, những người khác đi tiếp.", "{newcomer} stayed, {trait}; the others moved on.", { crew: { add: 1 }, items: { food: -2 }, stats: { mo: 6 } }),
        out(1, "Họ ngủ lại một đêm rồi để lại ít cá khô trước khi đi.", "They slept one night and left some dried fish before going.", { items: { food: 2 } })
      ], { need: { camp: { shelter: 1 } } }),
      opt("Đổi thức ăn lấy vật liệu", "Trade food for materials", [
        out(1, "Họ đổi gỗ và dây lấy đồ ăn rồi cảm ơn.", "They swapped wood and rope for food and thanked {who}.", { items: { food: -2, wood: 3, rope: 1 } })
      ], { need: { items: { food: 2 } } }),
      opt("Từ chối, đóng cổng", "Refuse and close the gate", [
        out(2, "Họ nhìn một lúc rồi quay đi.", "They looked on a while and turned away.", { stats: { mo: -4 } }),
        out(1, "Đêm đó có người thử phá hàng rào, rồi bỏ cuộc.", "That night someone tested the fence, then gave up.", { stats: { en: -8 } })
      ])
    ]
  });

  /* 5. Half-buried vehicle (both) */
  ev({
    id: 'c_truck_1', w: 1, when: { minDay: 4, tag: ['desert', 'dry', 'snow', 'cold', 'canyon', 'mountain', 'city', 'ruins'] },
    title: { vi: 'Chiếc xe bị vùi', en: 'The buried truck' },
    vi: "Mái một chiếc xe tải lòi lên khỏi lớp cát và đá vụn. Cửa buồng lái bị kẹt, thùng sau thì bị vùi kín.",
    en: "The roof of a truck stuck out of a bank of sand and rubble. The cab door was jammed and the rear was buried.",
    opts: [
      opt("Đào quanh buồng lái", "Dig around the cab", [
        out(2, "{Who} cạy được cửa. Bên trong có vài chai nước cũ và một chùm chìa; bình xăng nghe vẫn còn sóng sánh.", "{Who} pried the door open. Inside were old bottles of water and a ring of keys; the tank still sloshed.", { items: { water: 1, key: 1 }, stats: { en: -15 }, chain: [{ id: 'c_truck_2', days: [2, 4] }] }),
        out(1, "Đá lở xuống tay {who}. {Who} rút lại kịp nhưng bị bầm tím.", "Rubble slid onto {whose} hand. {Who} pulled back in time, but got bruised.", { stats: { hp: -10, en: -10 }, chain: [{ id: 'c_truck_2', days: [3, 5] }] })
      ], { need: { anyOf: ['shovel', 'pickaxe', 'crowbar'] }, risk: true }),
      opt("Chỉ lấy đồ lộ ra ngoài, không đào", "Take only what shows", [
        out(1, "{Who} gỡ được mấy mảnh sắt và dây điện.", "{Who} pulled some scrap and wire from the edges.", { items: { scrap: 2, wire: 1 } })
      ]),
      LEAVE("Bỏ đi", "Move on", "{Who} để chiếc xe lại và đi tiếp.", "{Who} left the truck and moved on.")
    ]
  });
  ev({
    id: 'c_truck_2', chainOnly: true,
    title: { vi: 'Thùng sau của xe', en: 'The rear bed' },
    vi: "Quanh buồng lái đã được dọn sạch. Thùng sau vẫn bị đất vùi, nhưng hai thùng phuy sẫm màu lộ ra ở một góc.",
    en: "The area around the cab had been cleared. The bed was still buried, but two dark drums showed at one corner.",
    opts: [
      opt("Đào tiếp đến hai thùng phuy", "Keep digging to the drums", [
        out(3, "Một thùng còn nhiên liệu. {Who} gắng sức kéo được một phần ra ngoài.", "One drum still held fuel. {Who} dragged part of it out with hard effort.", { items: { fuel: 2 }, stats: { en: -20 }, chain: [{ id: 'c_truck_3', days: [2, 4] }] }),
        out(1, "Cả hai thùng đã khô, nhưng {who} tìm thấy ít phụ tùng.", "Both drums were dry, but {who} found some spare parts.", { items: { scrap: 3 }, stats: { en: -20 }, chain: [{ id: 'c_truck_3', days: [3, 5] }] })
      ], { need: { anyOf: ['shovel', 'pickaxe', 'crowbar'] } }),
      opt("Dùng tay không, đào chậm", "Dig slowly by hand", [
        out(1, "Mất nhiều giờ, {who} chỉ lôi ra được một ít phế liệu.", "It took hours and {who} pulled out only some scrap.", { items: { scrap: 2 }, stats: { en: -25 } })
      ])
    ]
  });
  ev({
    id: 'c_truck_3', chainOnly: true,
    title: { vi: 'Động cơ cũ', en: 'The old engine' },
    vi: "Động cơ chiếc xe còn nguyên dưới nắp ca-pô. Có đồ nghề và chút kiên nhẫn thì có thể tháo nó ra dùng vào việc khác.",
    en: "The engine under the hood was intact. With tools and patience, it could be taken out and put to other use.",
    opts: [
      opt("Tháo động cơ ra", "Strip out the engine", [
        out(3, "Sau nhiều giờ nặng nhọc, {who} có một động cơ nguyên vẹn và vài mảnh kim loại.", "After hours of heavy work {who} had an intact engine and some metal.", { items: { engine: 1, scrap: 2 }, stats: { en: -25 } }),
        out(1, "Một bu lông gãy cứa vào tay {who}, nhưng động cơ vẫn được tháo ra.", "A bolt snapped and cut {whose} hand, but {who} freed the engine.", { items: { engine: 1 }, stats: { hp: -10, en: -25 } })
      ], { need: { anyOf: ['crowbar', 'machete', 'axe'] }, risk: true }),
      opt("Chỉ lấy nhiên liệu còn lại", "Take only the leftover fuel", [
        out(1, "{Who} rút nốt chỗ xăng ít ỏi còn lại rồi bỏ xe lại.", "{Who} siphoned the last of the fuel and left the truck.", { items: { fuel: 1 } })
      ])
    ]
  });

  /* 6. Sunken wreck (classic only) */
  ev({
    id: 'c_wreck_1', w: 1, when: { mode: 'classic', minDay: 3, tag: ['coast', 'island', 'swamp', 'wet'] },
    title: { vi: 'Xác tàu chìm', en: 'A sunken wreck' },
    vi: "Khi thủy triều xuống, {who} thấy sườn một chiếc thuyền nhỏ nằm trong vùng nước cạn, phủ đầy rong. Khoang hàng có thể còn nguyên.",
    en: "At low tide {who} saw the ribs of a small boat lying in the shallows, thick with weed. The hold might still be whole.",
    opts: [
      opt("Lội xuống xem khoang hàng", "Wade in to look at the hold", [
        out(2, "{Who} mò ra được một cuộn dây và một hộp dụng cụ. Triều đang lên nên {who} phải rút.", "{Who} felt out a coil of line and a toolbox. The tide was rising and {who} had to withdraw.", { items: { rope: 1, scrap: 1 }, stats: { en: -12 }, chain: [{ id: 'c_wreck_2', days: [2, 4] }] }),
        out(1, "Một mảnh ván sắc cứa vào chân {who} dưới nước.", "A sharp plank sliced {whose} leg underwater.", { stats: { hp: -14 }, chain: [{ id: 'c_wreck_2', days: [2, 4] }] })
      ], { risk: true, hint: hint('nước đục, vật sắc', 'murky water, sharp edges') }),
      opt("Buộc dây làm điểm đánh dấu", "Tie a line as a marker", [
        out(1, "{Who} buộc dây vào sườn thuyền để lần sau dễ tìm lại.", "{Who} tied a line to the hull so it would be easy to find again.", { items: { rope: -1 }, chain: [{ id: 'c_wreck_2', days: [2, 3] }] })
      ], { need: { items: { rope: 1 } } }),
      LEAVE("Mặc kệ nó", "Ignore it", "{Who} quay lưng với chiếc thuyền chìm và đi tiếp.", "{Who} turned from the sunken boat and moved on.")
    ]
  });
  ev({
    id: 'c_wreck_2', chainOnly: true, when: { mode: 'classic', time: 'day' },
    title: { vi: 'Chờ triều rút', en: 'Waiting for the low tide' },
    vi: "Lúc rạng sáng, triều rút xa hơn thường lệ. Có chừng một giờ để làm việc trước khi nước quay lại.",
    en: "At dawn the tide went out farther than usual. There was about an hour to work before the water returned.",
    opts: [
      opt("Cắt dây và lấy hết những gì khiêng được", "Cut loose and haul what you can", [
        out(3, "{Who} kéo ra được một hòm gỗ kín nước chứa đồ hộp và một chiếc áo phao.", "{Who} dragged out a sealed wooden chest of canned food and a lifejacket.", { items: { cannedfood: 2, lifejacket: 1 }, stats: { en: -18 }, chain: [{ id: 'c_wreck_3', days: [2, 3] }] }),
        out(1, "Nước lên quá nhanh, {who} chỉ vớt được ít gỗ mục.", "The water rose too fast and {who} salvaged only rotten wood.", { items: { wood: 2 }, stats: { en: -18 } })
      ], { need: { anyOf: ['crowbar', 'axe', 'machete', 'knife'] } }),
      opt("Lặn vài lần bằng tay không", "Dive a few times bare-handed", [
        out(2, "{Who} kéo lên được một tấm hải đồ ướt sũng.", "{Who} brought up a soaked nautical chart.", { items: { map: 1 }, stats: { en: -20 } }),
        out(1, "{Who} sặc nước và ho suốt cả buổi.", "{Who} swallowed water and coughed for hours.", { stats: { hp: -12, en: -20 } })
      ], { risk: true })
    ]
  });
  ev({
    id: 'c_wreck_3', chainOnly: true, when: { mode: 'classic' },
    title: { vi: 'Hộp liên lạc', en: 'The radio case' },
    vi: "Trong hòm còn một hộp nhựa kín. {Who} cạy ra, bên trong là một chiếc máy liên lạc nhỏ ướt sũng.",
    en: "Inside the chest was a sealed plastic case. {Who} pried it open and found a small radio, soaked through.",
    opts: [
      opt("Phơi khô và thử bật máy", "Dry it and try the switch", [
        out(2, "Sau một ngày phơi khô, máy phát được tín hiệu cầu cứu yếu.", "After a day of drying, the set sent out a weak distress call.", { signal: 3, rescue: -2, stats: { mo: 10 } }),
        out(1, "Máy chập điện và không sống lại, nhưng linh kiện còn dùng được.", "The set shorted and did not revive, but the parts were useful.", { items: { wire: 1, battery: 1 }, signal: 1 })
      ], { need: { items: { battery: 1 } } }),
      opt("Tháo lấy linh kiện", "Strip it for parts", [
        out(1, "{Who} gỡ được dây và một cục pin còn tốt.", "{Who} salvaged wire and a good cell.", { items: { wire: 2, battery: 1 } })
      ])
    ]
  });

  /* 7. Map to a cache (both) */
  ev({
    id: 'c_cache_1', w: 1, when: { minDay: 3 },
    title: { vi: 'Bản đồ kho giấu', en: 'Map to a cache' },
    vi: "Trong túi áo một xác chết đã lâu, {who} tìm thấy tờ giấy vẽ tay: một cây khô, một vòng tròn đỏ và dòng chữ nguệch ngoạc \"kho của chúng tôi\".",
    en: "In the pocket of an old corpse {who} found a hand-drawn sheet: a dead tree, a red circle and a scrawled line reading \"our stash\".",
    opts: [
      opt("Đi theo bản vẽ", "Follow the drawing", [
        out(2, "{Who} tới cây khô và thấy đất mới đào gần đây. Có người đã đến trước, hoặc đang canh.", "{Who} reached the dead tree and saw recently turned earth. Someone had come first, or was watching.", { stats: { en: -12 }, chain: [{ id: 'c_cache_2', days: [2, 3] }] }),
        out(1, "{Who} lạc hướng và quay về muộn.", "{Who} lost the bearing and returned late.", { stats: { en: -12 } })
      ]),
      opt("Hỏi nhóm xem họ nghĩ gì", "Ask the crew what they think", [
        out(1, "Mọi người cho rằng đây có thể là bẫy, nhưng đáng thử nếu cẩn thận.", "They thought it could be a trap, but worth a careful try.", { chain: [{ id: 'c_cache_2', days: [2, 4] }] })
      ], { need: { crewMin: 1 } }),
      LEAVE("Xé tờ giấy", "Tear up the sheet", "{Who} xé tờ giấy và vứt đi.", "{Who} tore up the sheet and threw it away.")
    ]
  });
  ev({
    id: 'c_cache_2', chainOnly: true,
    title: { vi: 'Cây khô', en: 'The dead tree' },
    vi: "Quanh gốc cây có vết đào mới, vài dấu giày và một sợi dây căng mảnh sát mặt đất. Chỗ này có người sắp đặt.",
    en: "Around the trunk were fresh diggings, boot marks and a thin wire stretched near the ground. Someone had arranged this place.",
    opts: [
      opt("Cắt dây rồi đào từ phía sau", "Cut the wire and dig from behind", [
        out(3, "Dây nối với một chuông báo. {Who} gỡ nó trước rồi đào tiếp mà không ai hay.", "The wire ran to a warning rattle. {Who} disarmed it first and dug on unnoticed.", { stats: { en: -10 }, chain: [{ id: 'c_cache_3', days: [1, 2] }] }),
        out(1, "Chuông kêu lanh canh trước khi {who} kịp gỡ. Có tiếng chân chạy tới.", "The rattle clanged before {who} could disarm it. Running feet approached.", { stats: { hp: -12 }, attack: true, chain: [{ id: 'c_cache_3', days: [1, 2] }] })
      ], { need: { anyOf: ['knife', 'machete'] }, risk: true }),
      opt("Đào thẳng, bỏ qua dây", "Dig straight in, ignoring the wire", [
        out(1, "{Who} vướng dây, một cọc nhọn bật lên đâm vào đùi.", "{Who} caught the wire and a sharpened stake whipped up into {whose} thigh.", { stats: { hp: -20 }, chain: [{ id: 'c_cache_3', days: [1, 2] }] })
      ], { risk: true, hint: hint('có bẫy', 'trapped') }),
      LEAVE("Rút lui, đây là bẫy", "Withdraw, this is a trap", "{Who} lùi ra khỏi gốc cây, không chạm vào thứ gì.", "{Who} backed away from the tree without touching anything.")
    ]
  });
  ev({
    id: 'c_cache_3', chainOnly: true,
    title: { vi: 'Hố giấu hàng', en: 'The cache pit' },
    vi: "Dưới lớp đất là một thùng thiếc dán kín, đủ lớn để chứa ít đồ, hoặc một cái bẫy cuối cùng.",
    en: "Under the earth lay a sealed tin box, big enough for some goods, or for one last trap.",
    opts: [
      opt("Mở nắp từ xa bằng dây", "Open the lid from a distance with rope", [
        out(3, "Nắp bật mở an toàn. Bên trong có đồ ăn, thuốc và một khẩu súng ngắn đã han gỉ.", "The lid opened safely. Inside were food, medicine and a rusted pistol.", { items: { cannedfood: 2, medicine: 1, pistol: 1 }, stats: { mo: 8 } }),
        out(1, "Chỉ có vài thứ lặt vặt người khác bỏ lại.", "Only a few odds and ends someone had left behind.", { items: { scrap: 2, cloth: 1 } })
      ], { need: { items: { rope: 1 } } }),
      opt("Mở bằng tay", "Open it by hand", [
        out(2, "Thùng chỉ chứa đồ ăn và một ít thuốc, {who} mang về hết.", "The box held only food and some medicine, and {who} took it all.", { items: { cannedfood: 2, medicine: 1 } }),
        out(1, "Nắp có gài một khối nổ nhỏ, {who} bị hất ngã và ù tai cả ngày.", "The lid was rigged with a small charge. {Who} was thrown back and deafened for a day.", { stats: { hp: -25 } }, ['Chết vì cái bẫy ở kho giấu.', 'Killed by the trap at the cache.'])
      ], { risk: true, hint: hint('nguy hiểm nếu có bẫy', 'dangerous if rigged') }),
      LEAVE("Lấp lại và đi", "Fill it in and go", "{Who} lấp hố lại như cũ rồi đi.", "{Who} filled the pit back in and left.")
    ]
  });

  /* 8. Food thief (both) */
  ev({
    id: 'c_thief_1', w: 1, when: { minDay: 3 },
    title: { vi: 'Kẻ trộm đồ ăn', en: 'The food thief' },
    vi: "Hai sáng liền, một phần lương thực bị lôi ra khỏi chỗ cất, vỏ bọc bị xé toạc. Dấu chân nhỏ, có móng, dẫn vào bụi rậm.",
    en: "Two mornings running, part of the food had been dragged from its store, the wrappings torn open. Small clawed prints led into the brush.",
    opts: [
      opt("Treo đồ ăn lên cao", "Hang the food up high", [
        out(2, "{Who} buộc túi thức ăn lên cành. Sáng hôm sau nó vẫn nguyên, chỉ có dấu vuốt dưới gốc.", "{Who} tied the food bag to a branch. By morning it was untouched, with claw marks at the base.", { items: { rope: -1 }, chain: [{ id: 'c_thief_2', days: [2, 3] }] }),
        out(1, "Nó nhảy lên xé bao và mang đi một nửa.", "It leaped up, tore the bag and took half.", { items: { food: -2 }, chain: [{ id: 'c_thief_2', days: [2, 3] }] })
      ], { need: { items: { rope: 1 } } }),
      opt("Đặt bẫy bên cạnh", "Set a trap beside the store", [
        out(1, "Bẫy sập trong đêm nhưng chỉ để lại vài sợi lông.", "The trap sprang in the night but left only a few tufts of fur.", { items: { fiber: -2 }, chain: [{ id: 'c_thief_2', days: [2, 4] }] })
      ], { need: { items: { fiber: 2 } } }),
      opt("Thức canh đêm", "Stay up and watch", [
        out(1, "{Who} thức và thấy một con vật xám, gầy trườn tới. Nó biến mất khi {who} nhúc nhích.", "{Who} stayed awake and saw a lean grey animal creep in. It vanished when {who} moved.", { stats: { en: -15 }, chain: [{ id: 'c_thief_2', days: [2, 3] }] })
      ])
    ]
  });
  ev({
    id: 'c_thief_2', chainOnly: true, when: { time: 'night' },
    title: { vi: 'Hang của kẻ trộm', en: 'The thief den' },
    vi: "Trong bóng tối, {who} lần theo dấu và tìm ra hang của nó dưới gốc cây đổ. Bên trong có tiếng kêu nhỏ, cùng phần đồ ăn bị lôi đi.",
    en: "In the dark {who} followed the trail and found its den under a fallen tree. Small cries came from inside, along with the food that had been taken.",
    opts: [
      opt("Chặn cửa hang và lấy đồ lại", "Block the den and take the food back", [
        out(3, "{Who} lấy lại phần lớn đồ ăn trong lúc con mẹ đi vắng.", "{Who} recovered most of the food while the mother was away.", { items: { food: 3 }, stats: { mo: 4 }, chain: [{ id: 'c_thief_3', days: [2, 4] }] }),
        out(1, "Con mẹ quay về sớm và cắn vào tay {who}.", "The mother returned early and bit {whose} hand.", { items: { food: 1 }, stats: { hp: -10 }, chain: [{ id: 'c_thief_3', days: [2, 4] }] })
      ], { need: { anyOf: ['knife', 'spear', 'machete', 'torch'] }, risk: true }),
      opt("Để lại một ít đồ ăn trước hang", "Leave a little food at the den", [
        out(1, "{Who} để lại ít cá. Sáng hôm sau cá biến mất và kho đồ ăn không bị đụng đến.", "{Who} left some fish. By morning it was gone and the food store was not touched.", { items: { food: -1 }, chain: [{ id: 'c_thief_3', days: [3, 5] }] })
      ], { need: { items: { food: 1 } } }),
      LEAVE("Không làm gì, chấp nhận mất mát", "Do nothing and accept the loss", "{Who} bỏ mặc cái hang và chấp nhận phần đã mất.", "{Who} left the den alone and accepted the loss.")
    ]
  });
  ev({
    id: 'c_thief_3', chainOnly: true, when: { time: 'night' },
    title: { vi: 'Con thú hoang trở lại', en: 'The animal returns' },
    vi: "Con vật quay lại gần chỗ nghỉ, ngồi cách vài bước, đôi mắt sáng trong ánh lửa. Nó không bỏ chạy.",
    en: "The animal came back to the resting place and sat a few steps away, eyes bright in the firelight. It did not run.",
    opts: [
      opt("Ném cho nó ít thức ăn", "Toss it some food", [
        out(3, "Từ đó nó quanh quẩn gần trại và gầm lên mỗi khi có người lạ tới.", "From then on it lingered near and growled when strangers came.", { items: { food: -1 }, stats: { mo: 8 } }),
        out(1, "Nó ăn xong rồi bỏ đi và không quay lại.", "It ate, left, and did not return.", { items: { food: -1 }, stats: { mo: 3 } })
      ], { need: { items: { food: 1 } } }),
      opt("Bắt nó", "Catch it", [
        out(2, "{Who} bắt được nó bằng một cú ném lưới và có một bữa thịt.", "{Who} caught it with a net throw and had a meal of meat.", { items: { meat: 2 } }),
        out(1, "Nó thoát và cào xước tay {who}.", "It escaped and raked {whose} arm.", { stats: { hp: -8 } })
      ], { need: { items: { net: 1 } } }),
      opt("Đuổi nó đi", "Drive it off", [out(1, "Nó biến vào bụi rậm và không quay lại nữa.", "It vanished into the brush and never returned.", {})])
    ]
  });

  /* 9. Buried radio (classic) */
  ev({
    id: 'c_radio_1', w: 1, when: { mode: 'classic', minDay: 3 },
    title: { vi: 'Chiếc radio vùi', en: 'A buried radio' },
    vi: "Một góc ăng-ten kim loại thò ra khỏi đất sét. {Who} bới ra một chiếc radio dã chiến vỏ xanh lục, nặng như đá.",
    en: "A bent antenna stuck up from the clay. {Who} dug out a field radio with a green case, heavy as a stone.",
    opts: [
      opt("Mang về và kiểm tra", "Carry it back and check it", [
        out(2, "Các núm vặn vẫn quay, màn hình báo thiếu nguồn. Nó cần pin.", "The dials still turned and the display flashed a power fault. It needed a battery.", { stats: { en: -12 }, chain: [{ id: 'c_radio_2', days: [2, 4] }] }),
        out(1, "Radio bị ướt bên trong. {Who} lau khô cẩn thận, có thể vẫn cứu được.", "The radio was wet inside. {Who} dried it carefully; it might yet be saved.", { stats: { en: -12 }, chain: [{ id: 'c_radio_2', days: [3, 5] }] })
      ]),
      opt("Đào tìm thêm quanh đó", "Dig around for more", [
        out(1, "{Who} thấy thêm vài hộp đạn rỗng và một cuộn dây điện.", "{Who} found empty ammo boxes and a coil of wire.", { items: { wire: 1, scrap: 1 }, stats: { en: -10 }, chain: [{ id: 'c_radio_2', days: [2, 4] }] })
      ]),
      LEAVE("Quá nặng, bỏ lại", "Too heavy, leave it", "{Who} để chiếc radio lại trong hố.", "{Who} left the radio in the hole.")
    ]
  });
  ev({
    id: 'c_radio_2', chainOnly: true, when: { mode: 'classic' },
    title: { vi: 'Cần một cục pin', en: 'Needing a battery' },
    vi: "Radio đã sạch, chỉ còn thiếu nguồn. Pin có thể đã nằm sẵn trong đồ mang theo, hoặc trong một chiếc xe hỏng nào đó.",
    en: "The radio was cleaned and only lacked power. A cell might already be in the bag, or in some wrecked vehicle.",
    opts: [
      opt("Lắp pin có sẵn vào", "Fit a battery from the bag", [
        out(3, "Pin khớp. Một tiếng rè dài vang lên, đủ để biết máy còn sống.", "The cell fitted. A long hiss came through, enough to know the set lived.", { items: { battery: -1 }, chain: [{ id: 'c_radio_3', days: [1, 2] }] })
      ], { need: { items: { battery: 1 } } }),
      opt("Đi tìm pin trong đống xác xe", "Search for a cell in old wrecks", [
        out(2, "Sau nhiều giờ lục lạo, {who} mang về một cục pin chưa chảy nước.", "After hours of rummaging {who} brought back a cell that had not leaked.", { items: { battery: 1 }, stats: { en: -20 }, chain: [{ id: 'c_radio_3', days: [1, 3] }] }),
        out(1, "{Who} chỉ thấy pin chảy nước. Mùi hóa chất làm {who} choáng váng.", "{Who} found only leaking cells. The fumes left {who} dizzy.", { stats: { hp: -10, en: -20 } })
      ], { risk: true }),
      LEAVE("Bỏ radio", "Give up on the radio", "{Who} bỏ chiếc radio vào góc lán.", "{Who} put the radio away in a corner of the shelter.")
    ]
  });
  ev({
    id: 'c_radio_3', chainOnly: true, when: { mode: 'classic' },
    title: { vi: 'Phát tín hiệu', en: 'Sending the call' },
    vi: "Radio chạy. Có thể dò tần số cứu hộ, nhưng pin yếu và chỉ đủ cho vài lần thử.",
    en: "The radio ran. A rescue frequency could be tried, but the battery was weak and allowed only a few attempts.",
    opts: [
      opt("Phát lời kêu cứu ngắn trên tần số khẩn cấp", "Send a short call on the emergency frequency", [
        out(3, "Ai đó đáp lại, rất nhỏ, và hỏi vị trí. {Who} đọc tọa độ gần đúng.", "Someone answered, very faint, and asked for the position. {Who} read out a rough fix.", { signal: 3, rescue: -3, stats: { mo: 15 } }),
        out(1, "Chỉ có tiếng nhiễu, nhưng {who} tin tín hiệu đã đi ra.", "Only static returned, but {who} trusted the signal had gone out.", { signal: 2, rescue: -1, stats: { mo: 4 } })
      ]),
      opt("Nghe trước, tiết kiệm pin", "Listen first and save power", [
        out(2, "{Who} bắt được bản tin bão và hướng di chuyển của nó. Ít nhất nhóm biết trước điều sắp tới.", "{Who} caught a storm bulletin and its track. At least the group knew what was coming.", { stats: { mo: 5 } }),
        out(1, "Chỉ có tiếng rè. Pin cạn dần.", "Only hiss. The cell faded.", { stats: { mo: -4 } })
      ])
    ]
  });

  /* 10. Collapsed section (endless) */
  ev({
    id: 'c_collapse_1', w: 1, when: { mode: 'endless', minDay: 8 },
    title: { vi: 'Đoạn hầm sập', en: 'The collapsed passage' },
    vi: "Sau cơn mưa lớn, một mảng đất sụt lộ ra cửa một đường hầm cũ. Một nửa cửa bị bùn đá lấp kín, nhưng bên trong có ánh kim loại.",
    en: "After heavy rain a patch of ground slumped and exposed an old tunnel mouth. Half of it was choked with mud and rock, but metal glinted inside.",
    opts: [
      opt("Dọn bùn đá để mở lối", "Clear the mud and rock", [
        out(2, "Sau nhiều giờ, {who} mở được một lối đủ cho người chui qua.", "After hours of work {who} opened a gap wide enough to crawl through.", { stats: { en: -20 }, chain: [{ id: 'c_collapse_2', days: [2, 3] }] }),
        out(1, "Một mảng đá lở xuống chân {who}, nhưng lối vẫn mở được.", "A slab of rock slid onto {whose} foot, but the way opened.", { stats: { hp: -12, en: -20 }, chain: [{ id: 'c_collapse_2', days: [2, 3] }] })
      ], { risk: true, need: { anyOf: ['shovel', 'pickaxe', 'axe', 'crowbar'] } }),
      opt("Chống vách rồi mới đào", "Prop the walls before digging", [
        out(1, "Gỗ chống tốn kém, nhưng sau nhiều giờ cửa hầm đã vững.", "The props cost wood, but after hours the entry was firm.", { items: { wood: -3 }, stats: { en: -15 }, chain: [{ id: 'c_collapse_2', days: [2, 4] }] })
      ], { need: { items: { wood: 3 } } }),
      LEAVE("Lấp lại chỗ sụt", "Fill in the hollow", "{Who} lấp chỗ sụt lại và đi tiếp.", "{Who} filled in the hollow and moved on.")
    ]
  });
  ev({
    id: 'c_collapse_2', chainOnly: true, when: { mode: 'endless' },
    title: { vi: 'Trong đường hầm', en: 'Inside the tunnel' },
    vi: "Trong hầm, không khí đặc và lạnh. Có các giá kệ gỉ, dây cáp đứt và hai cánh cửa thép ở cuối hành lang.",
    en: "Inside, the air was thick and cold. There were rusted shelves, snapped cable and two steel doors at the end of the hall.",
    opts: [
      opt("Mở cánh cửa bên trái bằng xà beng", "Pry the left door with a crowbar", [
        out(3, "Sau cánh cửa là một kho dụng cụ còn nguyên. {Who} lấy những gì mang nổi.", "Behind the door was an intact tool store. {Who} carried what could be carried.", { items: { scrap: 4, wire: 2, crowbar: 1 }, stats: { en: -15 }, chain: [{ id: 'c_collapse_3', days: [2, 4] }] })
      ], { need: { items: { crowbar: 1 } } }),
      opt("Chỉ lục các giá kệ ngoài hành lang", "Search only the shelving in the hall", [
        out(2, "{Who} gom được vài hộp và ít dây cáp.", "{Who} gathered a few tins and some cable.", { items: { cannedfood: 1, wire: 1, scrap: 2 }, chain: [{ id: 'c_collapse_3', days: [3, 5] }] }),
        out(1, "Một giá kệ đổ khi {who} chạm vào, đập trúng vai.", "A shelf collapsed at {whose} touch and struck {whose} shoulder.", { stats: { hp: -10 }, chain: [{ id: 'c_collapse_3', days: [3, 5] }] })
      ]),
      LEAVE("Ra ngoài, không khí quá tệ", "Go out, the air is too bad", "{Who} quay ra ngoài vì không khí quá nặng.", "{Who} went back out because the air was too bad.")
    ]
  });
  ev({
    id: 'c_collapse_3', chainOnly: true, when: { mode: 'endless' },
    title: { vi: 'Cánh cửa cuối hành lang', en: 'The far door' },
    vi: "Cánh cửa còn lại bị hàn kín từ bên trong. Có ai đó đã tự nhốt mình, hoặc đã nhốt thứ gì đó lại.",
    en: "The remaining door was welded shut from the inside. Someone had locked themselves in, or locked something away.",
    opts: [
      opt("Cắt mối hàn bằng đồ nghề", "Cut the weld with tools", [
        out(3, "Sau cánh cửa là một phòng máy nhỏ: bình sạc, đèn và một tấm pin mặt trời.", "Behind it was a small machine room: chargers, lamps and a solar panel.", { items: { solar: 1, lantern: 1, battery: 2 }, stats: { mo: 10, en: -15 } }),
        out(1, "Cánh cửa mở nhưng căn phòng đã mục nát. Chỉ còn vài mảnh kim loại.", "The door opened but the room had rotted away. Only some scrap remained.", { items: { scrap: 3 } })
      ], { need: { anyOf: ['crowbar', 'pickaxe'] } }),
      opt("Đánh dấu và để lại", "Mark it and leave it", [out(1, "{Who} đánh dấu cánh cửa để quay lại vào dịp khác, nhưng chưa phải lúc này.", "{Who} marked the door for another day, but not now.", { stats: { mo: 2 } })])
    ]
  });

  /* ================= PART 2: ENDLESS ================= */

  var E = function (extra) { return extra; };

  /* migrants */
  ev({
    id: 'e_migrants_pair', w: 1, when: { mode: 'endless', minDay: 5, maxDay: 25 },
    title: { vi: 'Hai người tìm chỗ ở', en: 'Two seeking shelter' },
    vi: "Hai người đi bộ tới rìa trại, quần áo rách, hỏi xin một chỗ nghỉ qua đêm. Một người mang gánh, người kia ho khan.",
    en: "Two travellers walked up to the edge of the camp in torn clothes and asked for a place to rest for the night. One carried a bundle, the other coughed.",
    opts: [
      opt("Cho họ ở nhờ một đêm", "Shelter them for a night", [
        out(3, "{newcomer} xin ở lại, {trait}, còn người kia đi tiếp vào sáng hôm sau.", "{newcomer} asked to stay, {trait}, while the other moved on in the morning.", { crew: { add: 1 }, items: { food: -2 }, stats: { mo: 5 } }),
        out(1, "Họ ngủ một đêm, ăn hết phần đồ ăn rồi đi.", "They slept a night, ate their fill and left.", { items: { food: -3 } })
      ], { need: { items: { food: 2 } } }),
      opt("Đổi đồ lấy đồ", "Barter", [
        out(1, "Họ đổi một cuộn dây lấy ít nước, rồi đi tiếp.", "They swapped a coil of rope for some water and moved on.", { items: { rope: 1, water: -1 } })
      ], { need: { items: { water: 1 } } }),
      opt("Không nhận ai", "Turn them away", [out(1, "Họ lặng lẽ quay đi, không nói thêm gì.", "They turned away in silence.", { stats: { mo: -3 } })])
    ]
  });
  ev({
    id: 'e_migrants_family', w: 1, when: { mode: 'endless', minDay: 18, crewMin: 2 },
    title: { vi: 'Một gia đình đến', en: 'A family arrives' },
    vi: "Một người cha, hai đứa nhỏ và một con la gầy đến trước cổng. Họ nghe nói ở đây có chỗ trú đáng tin và nguồn nước ổn định.",
    en: "A father, two small children and a thin mule reached the gate. They had heard there was a dependable shelter and steady water here.",
    opts: [
      opt("Đón họ vào và dọn chỗ nằm", "Let them in and make room", [
        out(3, "{newcomer} nhận làm việc nặng để trả công, {trait}. Bọn trẻ dần quen với trại.", "{newcomer} took on heavy work in return, {trait}. The children slowly settled in.", { crew: { add: 1 }, items: { food: -3, water: -2 }, stats: { mo: 8 } }),
        out(1, "Người cha ở lại nhưng một đứa nhỏ ốm, phải dùng bớt thuốc.", "The father stayed, but a child fell ill and medicine was used.", { crew: { add: 1 }, items: { medicine: -1, food: -2 } })
      ], { need: { camp: { shelter: 1 }, items: { food: 3 } } }),
      opt("Cho nước và đồ ăn rồi tiễn họ", "Give food and water and send them on", [
        out(1, "Họ cảm ơn và đi về phía con sông.", "They thanked {who} and headed toward the river.", { items: { food: -2, water: -2 }, stats: { mo: 4 } })
      ], { need: { items: { food: 2, water: 2 } } }),
      opt("Từ chối", "Refuse them", [out(1, "Cổng đóng lại. Tiếng đứa nhỏ khóc còn vang đến khi họ đi khuất.", "The gate closed. A child's crying carried until they were out of sight.", { stats: { mo: -8 } })])
    ]
  });
  ev({
    id: 'e_refugee_column', w: 1, when: { mode: 'endless', minDay: 40, crewMin: 3, camp: { shelter: 2 } },
    title: { vi: 'Đoàn người tị nạn', en: 'A column of refugees' },
    vi: "Một đoàn người dài kéo ngang qua thung lũng, vài chục người cùng xe đẩy và gia súc. Người dẫn đầu xin nước và một chỗ nghỉ chân cho mọi người.",
    en: "A long column crossed the valley, several dozen people with handcarts and livestock. Their leader asked for water and a rest for his people.",
    opts: [
      opt("Cho nghỉ chân, đổi nước lấy công", "Let them rest, water for labour", [
        out(3, "Nhiều người giúp dọn dẹp và sửa hàng rào. Một người thợ xin ở lại lâu dài: {newcomer}, {trait}.", "Many helped clean and mend the fence. One craftsman asked to stay: {newcomer}, {trait}.", { crew: { add: 1 }, items: { water: -4, wood: 3, rope: 1 }, stats: { mo: 8 } }),
        out(1, "Vài người lấy trộm đồ trong đêm trước khi đoàn đi.", "Some people stole from the stores the night before the column left.", { items: { food: -3, water: -3 } })
      ], { need: { items: { water: 4 } } }),
      opt("Chỉ đường cho họ đi tiếp", "Only point them onward", [
        out(1, "Người dẫn đầu gật đầu và dẫn đoàn đi tiếp.", "The leader nodded and moved the column on.", {})
      ]),
      opt("Đóng cổng, tăng gác", "Shut the gate and double the watch", [
        out(2, "Đoàn đi qua, vài người nhìn trại rất lâu.", "The column passed, some staring long at the camp.", { stats: { en: -10, mo: -4 } }),
        out(1, "Một nhóm nhỏ quay lại trong đêm để thử cổng. Hàng rào chịu được.", "A small group returned at night to test the gate. The fence held.", { stats: { en: -10 }, attack: true })
      ], { need: { camp: { palisade: 1 } } })
    ]
  });

  /* raids */
  ev({
    id: 'e_raid_scavs', w: 1, when: { mode: 'endless', minDay: 8, maxDay: 24, time: 'night' },
    slots: { band: [{ vi: 'ba người đói rách', en: 'three ragged men' }, { vi: 'một nhóm đàn ông mặt bịt khăn', en: 'a band of masked men' }, { vi: 'bốn kẻ lang thang', en: 'four drifters' }] },
    title: { vi: 'Kẻ cướp nhỏ', en: 'Petty raiders' },
    vi: "Lúc chạng vạng, {band} tới gần trại, nhìn kho đồ rồi rút dao.",
    en: "At dusk {band} approached the camp, eyed the stores, and drew knives.",
    opts: [
      opt("Chặn họ ở cổng", "Hold them at the gate", [
        out(2, "Họ thấy trại đã sẵn sàng nên rút lui, bỏ lại một túi đồ.", "They saw the camp was ready and withdrew, leaving a bag behind.", { items: { scrap: 2, cloth: 1 } }),
        out(1, "Có một trận xô xát. {Who} bị thương nhẹ nhưng giữ được đồ.", "There was a scuffle. {Who} took a light wound but kept the goods.", { stats: { hp: -12 }, attack: true })
      ], { need: { anyOf: ['spear', 'bow', 'machete', 'pistol', 'knife'] }, risk: true }),
      opt("Đưa bớt thức ăn để họ đi", "Pay them off with food", [
        out(1, "Họ cầm đồ ăn rồi biến vào bóng tối.", "They took the food and melted into the dark.", { items: { food: -3 } })
      ], { need: { items: { food: 3 } } }),
      opt("Trốn và để họ lục", "Hide and let them search", [
        out(2, "Họ lục tung kho, lấy đi một nửa số thức ăn.", "They tore through the stores and took half the food.", { items: { food: -4, water: -2 } }),
        out(1, "Họ lấy nước và phá bể chứa trước khi đi.", "They took water and wrecked the barrel before going.", { items: { water: -4 }, camp: { catcher: -1 } })
      ])
    ]
  });
  ev({
    id: 'e_raid_band', w: 1, when: { mode: 'endless', minDay: 20, maxDay: 45 },
    title: { vi: 'Toán cướp có tổ chức', en: 'An organised band' },
    vi: "Một nhóm mười người có vũ khí vây trại từ ba phía. Một người bước ra đòi một nửa số đồ trong kho.",
    en: "A band of ten armed people circled the camp from three sides. One stepped forward and demanded half of the stores.",
    opts: [
      opt("Đứng sau hàng rào và chống cự", "Fight from behind the fence", [
        out(3, "Hàng rào cầm chân họ đủ lâu. Họ lùi lại, bỏ lại vũ khí.", "The fence held them long enough. They fell back, leaving weapons.", { items: { scrap: 3, knife: 1 }, stats: { hp: -8, mo: 6 }, attack: true }),
        out(1, "Họ đốt một góc rào trước khi bị đẩy lùi.", "They burned a corner of the fence before being driven off.", { stats: { hp: -14 }, camp: { palisade: -1 }, attack: true })
      ], { need: { camp: { palisade: 2 } }, risk: true }),
      opt("Chống cự giữa trời trống", "Fight in the open", [
        out(2, "{Who} bị đẩy lùi vào trong lán, mất nhiều đồ và máu.", "{Who} was driven back into the shelter, losing goods and blood.", { stats: { hp: -30 }, items: { food: -4, water: -3 }, attack: true }),
        out(1, "{Who} bị đánh ngã và họ lấy sạch một kho nhỏ.", "{Who} was struck down and they stripped a small store.", { stats: { hp: -35 }, items: { food: -6, scrap: -2 }, attack: true }, ['Bị toán cướp đánh chết.', 'Killed by the raiders.'])
      ], { risk: true, hint: hint('rất nguy hiểm khi không có hàng rào', 'very dangerous without a palisade') }),
      opt("Đưa đồ để họ đi", "Hand over goods", [
        out(1, "Họ lấy một nửa kho rồi rút. Không ai bị thương.", "They took half the stores and left. Nobody was hurt.", { items: { food: -5, water: -3, scrap: -2 }, stats: { mo: -8 } })
      ], { need: { items: { food: 5 } } })
    ]
  });
  ev({
    id: 'e_raid_warband', w: 1, when: { mode: 'endless', minDay: 42, crewMin: 2 },
    title: { vi: 'Đội cướp vũ trang', en: 'A warband' },
    vi: "Tiếng ngựa và tiếng còi vang trên đỉnh dốc. Hơn hai chục kẻ vũ trang đang tiến về phía trại, mang theo thang và dây móc.",
    en: "Horses and horns sounded on the ridge. More than twenty armed men were advancing on the camp, carrying ladders and hooks.",
    opts: [
      opt("Chốt người lên tháp và hàng rào", "Man the tower and the fence", [
        out(3, "Cung thủ trên tháp bắn rát. Cuộc tấn công tan rã khi họ mất người chỉ huy.", "Archers on the tower kept up fire. The attack collapsed when they lost their leader.", { items: { scrap: 4, rope: 2, pistol: 1 }, stats: { hp: -10, mo: 12 }, attack: true }),
        out(2, "Cổng bị phá nhưng trại vẫn giữ được, với thương vong nhẹ.", "The gate was broken but the camp held, with light losses.", { stats: { hp: -20 }, camp: { palisade: -1 }, attack: true })
      ], { need: { camp: { palisade: 3, tower: 2 }, crewMin: 2 }, risk: true }),
      opt("Mở đường rút lui vào rừng", "Retreat into the wild", [
        out(2, "{Who} kịp đưa mọi người chạy với chút đồ cứu được. Trại bị cướp sạch.", "{Who} got everyone out with what little could be saved. The camp was stripped.", { items: { food: -8, water: -6, wood: -4 }, stats: { mo: -15 }, crew: { hurt: 15 } }),
        out(1, "Có người bị tụt lại và không quay về.", "Someone fell behind and did not return.", { items: { food: -8, water: -6 }, crew: { lose: 1 }, stats: { mo: -20 } })
      ]),
      opt("Thương lượng với chỉ huy", "Parley with their captain", [
        out(2, "Chỉ huy nhận một nửa kho và để trại nguyên vẹn.", "The captain accepted half the stores and left the camp whole.", { items: { food: -8, water: -5, scrap: -3 }, stats: { mo: -10 } }),
        out(1, "Hắn cười và ra lệnh tấn công.", "He laughed and ordered the assault.", { stats: { hp: -25 }, items: { food: -8, water: -6 }, attack: true })
      ], { need: { items: { trinket: 2 } } })
    ]
  });
  ev({
    id: 'e_ambush_scouts', w: 1, when: { mode: 'endless', minDay: 24, camp: { tower: 1, palisade: 1 } },
    title: { vi: 'Phát hiện toán trinh sát', en: 'Scouts spotted' },
    vi: "Người gác tháp báo có kẻ lạ nằm phục trên sườn đồi, đang vẽ lại sơ đồ trại. Họ chưa biết đã bị phát hiện.",
    en: "The lookout reported strangers lying on the slope, sketching the camp. They did not know they had been seen.",
    opts: [
      opt("Phục kích và bắt họ", "Ambush and capture them", [
        out(3, "{Who} bắt sống hai người, thu được vũ khí và bản đồ của họ. Trại không bị quấy nhiễu nữa.", "{Who} captured two, taking weapons and their map. The camp was not bothered again.", { items: { map: 1, knife: 1, scrap: 2 }, stats: { mo: 6 } }),
        out(1, "Họ chạy thoát, còn {who} bị trầy nhẹ.", "They got away, and {who} took minor scrapes.", { stats: { hp: -8 }, attack: true })
      ], { need: { anyOf: ['spear', 'bow', 'pistol', 'machete'] } }),
      opt("Đánh động để họ biết trại có phòng bị", "Make noise so they know the camp is ready", [
        out(1, "Họ rút lui ngay sau đó.", "They withdrew soon after.", { stats: { mo: 3 } })
      ]),
      opt("Mặc kệ", "Ignore them", [out(1, "Sau đó họ biến mất, và không ai biết họ đã báo tin cho ai.", "Later they were gone, and nobody knew whom they had told.", {})])
    ]
  });

  /* disease */
  ev({
    id: 'e_fever_camp', w: 1, when: { mode: 'endless', minDay: 6, maxDay: 30, crewMin: 1 },
    title: { vi: 'Cơn sốt trong trại', en: 'Fever in camp' },
    vi: "{crew} bắt đầu run, mồ hôi lạnh toát ra. Chẳng bao lâu sốt cao, không đứng dậy nổi.",
    en: "{crew} started shivering in a cold sweat. Soon the fever ran high and standing was impossible.",
    opts: [
      opt("Dùng thuốc ngay", "Use medicine now", [
        out(1, "Cơn sốt lui sau một đêm. {crew} yếu nhưng ổn.", "The fever broke after a night. {crew} was weak but fine.", { items: { medicine: -1 }, crew: { heal: 25 } })
      ], { need: { items: { medicine: 1 } } }),
      opt("Chăm bằng nước và khăn ướt", "Nurse with water and wet cloth", [
        out(2, "Sau hai ngày, {crew} dần khá lên.", "After two days {crew} slowly improved.", { items: { water: -2, cloth: -1 }, crew: { heal: 10 } }),
        out(1, "{crew} không qua khỏi đêm thứ hai.", "{crew} did not survive the second night.", { items: { water: -2 }, crew: { lose: 1 }, stats: { mo: -12 } })
      ], { need: { items: { water: 2, cloth: 1 } }, risk: true }),
      opt("Cách ly người bệnh", "Isolate the sick one", [
        out(2, "{Who} dựng một chỗ riêng. Bệnh không lan, nhưng {crew} yếu đi nhiều.", "{Who} set up a separate spot. The sickness did not spread, but {crew} weakened much.", { crew: { hurt: 15 } }),
        out(1, "Bệnh lan sang {who}.", "The sickness reached {who}.", { stats: { hp: -15, en: -15 } })
      ])
    ]
  });
  ev({
    id: 'e_outbreak', w: 1, when: { mode: 'endless', minDay: 26, crewMin: 3 },
    title: { vi: 'Dịch lan trong trại', en: 'Outbreak in the camp' },
    vi: "Ba người cùng đổ bệnh trong một đêm: sốt, nôn, mắt trũng. Nước dùng chung có thể đã bị nhiễm.",
    en: "Three people fell ill in a single night: fever, vomiting, sunken eyes. The shared water might be tainted.",
    opts: [
      opt("Đun sôi nước, dùng thuốc cho người nặng nhất", "Boil water and medicate the worst case", [
        out(3, "Dịch dừng sau năm ngày. Mọi người sống sót nhưng kiệt sức.", "The outbreak ended after five days. Everyone lived, though drained.", { items: { medicine: -1, wood: -2 }, crew: { heal: 15 }, stats: { en: -15 } }),
        out(1, "Người yếu nhất không qua khỏi.", "The weakest did not make it.", { items: { medicine: -1, wood: -2 }, crew: { lose: 1 }, stats: { mo: -12 } })
      ], { need: { items: { medicine: 1, wood: 2 } } }),
      opt("Chuyển sang dùng nguồn nước khác", "Switch to another water source", [
        out(2, "Mất nhiều ngày đi lại, nhưng dịch giảm dần.", "It cost days of walking, but the outbreak faded.", { stats: { en: -20 }, crew: { hurt: 10 } }),
        out(1, "Nguồn mới cũng không sạch hơn. Có thêm người ốm.", "The new source was no cleaner. More fell ill.", { stats: { hp: -15, en: -20 }, crew: { hurt: 20 } })
      ]),
      opt("Chỉ nghỉ ngơi và hy vọng", "Rest and hope", [
        out(2, "Bệnh kéo dài cả tuần. Mọi người suy yếu.", "It dragged on for a week. Everyone weakened.", { crew: { hurt: 25 }, stats: { hp: -15 } }),
        out(1, "Có người chết trước khi dịch lui.", "Someone died before it faded.", { crew: { lose: 1 }, stats: { hp: -20, mo: -20 } })
      ])
    ]
  });
  ev({
    id: 'e_lung_cough', w: 1, when: { mode: 'endless', minDay: 35, weather: ['cold', 'fog', 'rain'], crewMin: 2, time: 'night' },
    title: { vi: 'Họ ho suốt đêm', en: 'Coughing through the night' },
    vi: "Ẩm lạnh kéo dài khiến cả trại ho khan. Người lớn tuổi nhất thở khò khè và không ngủ nổi.",
    en: "The long damp had the whole camp coughing. The oldest wheezed and could not sleep.",
    opts: [
      opt("Nhóm lửa to và nấu thảo dược", "Build a large fire and brew herbs", [
        out(3, "Hơi ấm và nước ấm làm cơn ho dịu lại sau vài đêm.", "Heat and warm drink eased the cough within a few nights.", { items: { wood: -3, herbs: -1 }, crew: { heal: 15 }, stats: { mo: 4 } })
      ], { need: { items: { wood: 3, herbs: 1 }, camp: { fire: 1 } } }),
      opt("Cho mọi người nằm sát nhau trong lán", "Bunch everyone in the shelter", [
        out(2, "Nhờ hơi ấm chung, mọi người qua được đêm.", "Shared warmth got everyone through the night.", { stats: { en: -5 } }),
        out(1, "Người lớn tuổi sốt nặng thêm.", "The elder worsened with fever.", { crew: { hurt: 20 } })
      ], { need: { camp: { shelter: 1 } } }),
      LEAVE("Chịu đựng", "Endure it", "Cả trại cố chịu cho đến khi cơn ho dịu bớt.", "The whole camp endured it until the coughing eased.")
    ]
  });

  /* drought, flood */
  ev({
    id: 'e_drought', w: 1, when: { mode: 'endless', minDay: 10, weather: ['clear', 'heat'] },
    title: { vi: 'Hạn kéo dài', en: 'The dry spell' },
    vi: "Đã hơn hai tuần không có giọt mưa. Mực nước ở suối thấp xuống thấy rõ, bùn nứt thành từng mảng.",
    en: "More than two weeks without rain. The stream had sunk visibly and the mud cracked in plates.",
    opts: [
      opt("Đào sâu lòng suối tìm nước ngầm", "Dig deeper into the streambed", [
        out(2, "{Who} đào ra một mạch nước nhỏ, dùng được vài ngày.", "{Who} uncovered a small seep that lasted a few days.", { items: { water: 4 }, stats: { en: -20 } }),
        out(1, "Đào mãi chỉ thấy bùn đặc. {Who} kiệt sức.", "{Who} dug and found only thick mud. {Who} was exhausted.", { stats: { en: -25 } })
      ], { need: { anyOf: ['shovel', 'pickaxe'] } }),
      opt("Giảm khẩu phần nước", "Cut the water ration", [
        out(1, "Mọi người chịu khát và dành dụm được ít nước.", "Everyone went thirsty and a little water was saved.", { items: { water: 2 }, stats: { hp: -8, mo: -5 } })
      ]),
      opt("Dựa vào máng hứng đã có", "Rely on the rain catchers", [
        out(2, "Máng hứng bắt được ít sương, giúp qua cơn hạn.", "The catchers gathered some dew and carried the camp through.", { items: { water: 3 } })
      ], { need: { camp: { catcher: 1 } } })
    ]
  });
  ev({
    id: 'e_flood', w: 1, when: { mode: 'endless', minDay: 15, weather: ['rain', 'storm'] },
    title: { vi: 'Nước dâng', en: 'Rising water' },
    vi: "Sau nhiều ngày mưa, nước suối dâng tràn bờ và tiến sát chỗ cất lương thực. Chỉ còn chừng một giờ để quyết định.",
    en: "After days of rain the stream overran its banks and crept toward the food store. There was about an hour to decide.",
    opts: [
      opt("Chuyển kho lên cao", "Move the stores uphill", [
        out(3, "{Who} kịp chuyển phần lớn đồ lên chỗ khô, mệt nhưng không mất gì.", "{Who} got most of it to dry ground, tired but nothing lost.", { stats: { en: -15 } }),
        out(1, "Một thùng đồ ăn bị cuốn đi trước khi {who} kịp với tới.", "A crate of food was swept off before {who} could reach it.", { items: { food: -3 }, stats: { en: -15 } })
      ]),
      opt("Đắp đê bằng đá và bao cát", "Build a bank of stone and sacks", [
        out(2, "Đê chịu được, nước chỉ ngấm vào chân lán.", "The bank held, and water only seeped to the shelter foot.", { items: { stone: -3, cloth: -1 }, stats: { en: -20 } }),
        out(1, "Đê vỡ trong đêm. Lán bị ngập và hỏng một phần.", "The bank gave way. The shelter flooded and was partly damaged.", { items: { stone: -3 }, camp: { shelter: -1 } })
      ], { need: { items: { stone: 3, cloth: 1 } } }),
      LEAVE("Chỉ cứu vài thứ quan trọng", "Save only a few essentials", "{Who} cứu được vài thứ quan trọng nhất, phần còn lại đành phó mặc cho nước.", "{Who} saved a few essentials and left the rest to the water.")
    ]
  });

  /* harvest */
  ev({
    id: 'e_harvest', w: 1, when: { mode: 'endless', minDay: 12, camp: { garden: 1 } },
    title: { vi: 'Vụ thu nhỏ', en: 'A small harvest' },
    vi: "Cây trong vườn đã đến độ thu. Củ nặng trĩu và rau xanh phủ kín luống. Phải quyết định thu hết một lần hay chừa giống.",
    en: "The garden was ripe. Roots hung heavy and greens crowded the beds. The choice was to pick it all or save seed.",
    opts: [
      opt("Thu hết và ăn ngay", "Pick everything and eat", [
        out(1, "Một bữa no sau nhiều ngày thiếu thốn.", "A full meal after many lean days.", { items: { food: [4, 6] }, stats: { mo: 8 } })
      ]),
      opt("Thu một nửa, chừa hạt giống", "Pick half, save seed", [
        out(2, "Có đồ ăn và thêm hạt giống cho vụ sau.", "There was food and seed for the next crop.", { items: { food: [2, 3], seeds: 2 }, stats: { mo: 4 } }),
        out(1, "Chuột cắn nát một phần hạt trong đêm.", "Rats gnawed part of the seed that night.", { items: { food: [2, 3], seeds: 1 } })
      ])
    ]
  });
  ev({
    id: 'e_harvest_festival', w: 1, when: { mode: 'endless', minDay: 35, camp: { garden: 2 }, crewMin: 2 },
    title: { vi: 'Mùa gặt lớn', en: 'A great harvest' },
    vi: "Các luống vườn gây dựng nhiều tháng nay cho một vụ thu lớn, nhiều hơn mức có thể ăn hết trước khi hư.",
    en: "The beds built over months gave a large yield, more than could be eaten before it spoiled.",
    opts: [
      opt("Phơi khô và cất trữ", "Dry and store it", [
        out(3, "Kho đồ ăn đầy lên thấy rõ. Mùa lạnh bớt đáng lo.", "The store filled visibly. The cold season looked less fearful.", { items: { food: [6, 9] }, stats: { en: -15, mo: 6 } })
      ], { need: { crewMin: 1 } }),
      opt("Đem đổi với người qua đường", "Trade with passers-by", [
        out(2, "Đổi được dụng cụ và đồ có ích.", "The trade brought tools and useful things.", { items: { food: 3, scrap: 3, rope: 2, cloth: 2 } }),
        out(1, "Không có ai đi qua. Một phần bị hỏng.", "Nobody passed and part of it spoiled.", { items: { food: 4 } })
      ]),
      LEAVE("Ăn tới đâu hay tới đó", "Eat what you can and let the rest go", "Cả nhóm ăn được bao nhiêu thì ăn, phần còn lại để hỏng.", "The group ate what it could and let the rest spoil.")
    ]
  });

  /* caravan */
  ev({
    id: 'e_caravan', w: 1, when: { mode: 'endless', minDay: 14, maxDay: 50 },
    slots: { goods: [{ vi: 'muối và vải', en: 'salt and cloth' }, { vi: 'đồ sắt và thuốc', en: 'ironware and medicine' }, { vi: 'dây thừng và đạn', en: 'rope and shot' }] },
    title: { vi: 'Đoàn buôn dừng chân', en: 'A trading party' },
    vi: "Một đoàn buôn nhỏ dừng chân ngoài trại, bán {goods}. Người đứng đầu nói họ chỉ ở lại vài giờ.",
    en: "A small trading party halted outside the camp, selling {goods}. Their leader said they would stay only a few hours.",
    opts: [
      opt("Đổi đồ lấy thuốc", "Trade goods for medicine", [
        out(2, "{Who} đổi được thuốc và băng gạc.", "{Who} traded for medicine and bandages.", { items: { trinket: -2, medicine: 1, bandage: 2 } })
      ], { need: { items: { trinket: 2 } } }),
      opt("Đổi lương thực lấy vật liệu", "Trade food for materials", [
        out(2, "Họ đưa dây, vải và sắt, còn {who} đưa đồ ăn.", "They gave rope, cloth and iron; {who} gave food.", { items: { food: -3, rope: 2, cloth: 2, scrap: 2 } })
      ], { need: { items: { food: 3 } } }),
      opt("Chỉ xem và hỏi tin tức", "Only look and ask the news", [
        out(1, "Họ kể về một khu định cư ổn định ở phía bắc và một toán cướp ở phía nam.", "They spoke of a settled place to the north and a band of raiders to the south.", { stats: { mo: 2 } })
      ])
    ]
  });
  ev({
    id: 'e_caravan_large', w: 1, when: { mode: 'endless', minDay: 45, camp: { workshop: 1 } },
    title: { vi: 'Đoàn buôn tìm tới xưởng', en: 'The caravan seeks your workshop' },
    vi: "Một đoàn buôn lớn tìm đến vì nghe nói xưởng của trại sửa được đồ. Họ mang theo dụng cụ hỏng và sẵn sàng trả công.",
    en: "A large caravan arrived having heard the camp's workshop could mend things. They brought broken tools and would pay.",
    opts: [
      opt("Nhận sửa đồ nhiều giờ liền", "Take repairs for hours", [
        out(3, "Sau nhiều giờ sửa chữa, {who} nhận được đồ sắt, nước và vải.", "Hours of mending earned {who} iron, water and cloth.", { items: { scrap: 4, water: 3, cloth: 2, trinket: 2 }, stats: { en: -20 } }),
        out(1, "Một người trả công bằng hàng kém chất lượng.", "One paid with poor goods.", { items: { scrap: 2 }, stats: { en: -20, mo: -3 } })
      ], { need: { camp: { workshop: 1 }, items: { scrap: 1 } } }),
      opt("Đổi công sửa lấy một người thợ", "Trade repairs for a craftsman", [
        out(2, "Một thợ trẻ xin một chỗ ngủ và ở lại làm việc: {newcomer}, {trait}.", "A young craftsman asked for a place to sleep and to stay on: {newcomer}, {trait}.", { crew: { add: 1 }, stats: { en: -15, mo: 5 } }),
        out(1, "Không ai muốn ở lại. {Who} nhận ít hàng đổi.", "No one wanted to stay. {Who} took some goods instead.", { items: { trinket: 3 }, stats: { en: -15 } })
      ]),
      LEAVE("Từ chối vì bận việc", "Decline, too much to do", "{Who} từ chối, và đoàn buôn tìm chỗ khác.", "{Who} declined, and the caravan looked elsewhere.")
    ]
  });

  /* ruins and cave */
  ev({
    id: 'e_ruins_found', w: 1, when: { mode: 'endless', minDay: 10, maxDay: 45 },
    slots: { thing: [{ vi: 'một cụm nhà đổ nát', en: 'a cluster of collapsed houses' }, { vi: 'một trạm xăng hoang', en: 'a derelict fuel stop' }, { vi: 'một nhà kho mái sập', en: 'a warehouse with a fallen roof' }] },
    title: { vi: 'Khu đổ nát mới', en: 'Newly found ruins' },
    vi: "Khi đi lấy củi, {who} gặp {thing} cách trại chừng nửa ngày đường. Có thể còn đồ, nhưng cũng có thể đã có người chiếm.",
    en: "Gathering wood, {who} came across {thing} about half a day from camp. There might be goods left, or someone might already hold it.",
    opts: [
      opt("Lập đoàn thám hiểm có chuẩn bị", "Mount a prepared expedition", [
        out(3, "Đoàn mang về nhiều đồ hộp, dụng cụ và vải.", "The party returned with cans, tools and cloth.", { items: { cannedfood: [2, 4], scrap: [3, 5], cloth: 2 }, stats: { en: -20 } }),
        out(1, "Có người canh. Hai bên đụng độ ngắn ngủi.", "Someone was on watch. A brief clash followed.", { items: { scrap: 2 }, stats: { hp: -15, en: -20 }, attack: true })
      ], { need: { items: { torch: 1, rope: 1 } } }),
      opt("Vào xem nhanh một mình", "Go in alone for a quick look", [
        out(2, "{Who} nhặt được ít đồ hộp trong đống đổ nát.", "{Who} picked a few cans from the rubble.", { items: { cannedfood: 1, scrap: 2 }, stats: { en: -12 } }),
        out(1, "Sàn gỗ mục sập dưới chân {who}.", "A rotten floor gave way beneath {who}.", { stats: { hp: -15, en: -12 } })
      ], { risk: true }),
      LEAVE("Ghi nhớ rồi bỏ qua", "Note it and move on", "{Who} ghi nhớ chỗ này rồi đi tiếp.", "{Who} noted the place and moved on.")
    ]
  });
  ev({
    id: 'e_cave_expedition', w: 1, when: { mode: 'endless', minDay: 18 },
    title: { vi: 'Hang sâu sau thác', en: 'The cave behind the falls' },
    vi: "Có người kể về một lối vào hang sau thác nước. Trong hang có hơi ấm lạ và những thùng gỗ cũ còn nguyên.",
    en: "Someone mentioned a cave mouth behind the waterfall. Inside was an odd warmth and old wooden crates, still whole.",
    opts: [
      opt("Dẫn người xuống với đuốc và dây", "Lead a party down with torch and rope", [
        out(3, "Trong hang có thuốc, hộp thiếc và dụng cụ cũ. Cả nhóm quay về nguyên vẹn.", "The cave held medicine, tins and old tools. The party returned unscathed.", { items: { medicine: 1, cannedfood: 3, scrap: 3, lantern: 1 }, stats: { en: -20, mo: 6 } }),
        out(1, "Đá lở chặn lối, phải đào nhiều giờ mới thoát ra.", "A rockfall blocked the way and it took hours to dig out.", { items: { cannedfood: 1 }, stats: { hp: -12, en: -25 } })
      ], { need: { items: { torch: 1, rope: 1 } }, risk: true }),
      opt("Chỉ thăm dò cửa hang", "Probe only the entrance", [
        out(2, "{Who} thấy vài thùng ngay cửa hang và khiêng về được hai.", "{Who} saw crates at the entrance and carried two back.", { items: { cannedfood: 2, cloth: 1 }, stats: { en: -10 } }),
        out(1, "Có tiếng gầm sâu trong hang, {who} lùi nhanh ra ngoài.", "Something growled deep within and {who} backed out fast.", { stats: { en: -10, mo: -4 } })
      ]),
      LEAVE("Không ai dám vào", "No one dares enter", "Không ai dám vào hang, và chuyện đó bị gác lại.", "No one dared enter the cave, and the matter was dropped.")
    ]
  });

  /* storms */
  ev({
    id: 'e_storm_damage', w: 1, when: { mode: 'endless', minDay: 8, weather: ['storm'] },
    title: { vi: 'Bão quật trại', en: 'The storm hits camp' },
    vi: "Gió giật mạnh làm mái lán rung lên. Một cành lớn gãy rơi ngay sát bên lán.",
    en: "A hard gust made the shelter roof shudder. A large bough broke and fell right beside the shelter.",
    opts: [
      opt("Chạy ra giữ mái lán", "Run out and hold the roof", [
        out(2, "{Who} giữ được mái đến khi gió dịu, người ướt sũng.", "{Who} held the roof until the wind eased, soaked through.", { stats: { en: -15, hp: -5 } }),
        out(1, "Gió giật bung mái. Lán hỏng một phần.", "The wind peeled off the roof. The shelter was partly damaged.", { camp: { shelter: -1 }, stats: { hp: -10 } })
      ]),
      opt("Chui vào chỗ trú vững nhất và chờ", "Hunker down in the strongest spot", [
        out(2, "{Who} qua được cơn bão, lán mất vài mảnh.", "{Who} rode out the storm; the shelter lost a few panels.", { items: { cloth: -1 } }),
        out(1, "Một góc mái sập xuống khi {who} đang ở bên dưới.", "A corner of the roof collapsed while {who} sheltered below.", { camp: { shelter: -1 }, stats: { hp: -12 } })
      ], { need: { camp: { shelter: 1 } } }),
      LEAVE("Chạy vào rừng tìm nơi kín gió", "Run into the woods for cover", "{Who} chạy vào rừng, tìm được một chỗ kín gió và ngồi chờ bão qua.", "{Who} ran into the woods, found a sheltered spot and waited out the storm.")
    ]
  });
  ev({
    id: 'e_storm_big', w: 1, when: { mode: 'endless', minDay: 30, weather: ['storm', 'rain'] },
    title: { vi: 'Bão lớn nhất mùa', en: 'The worst storm of the season' },
    vi: "Gió mạnh hơn mọi lần từng thấy. Hàng rào kêu răng rắc, tháp quan sát nghiêng thấy rõ.",
    en: "The wind was stronger than any seen before. The fence cracked and the watchtower visibly leaned.",
    opts: [
      opt("Chằng chống thêm bằng gỗ và dây", "Brace everything with wood and rope", [
        out(3, "Mọi thứ chịu được. Sau cơn bão chỉ còn vài chỗ phải vá.", "Everything held. After the storm only a few patches were needed.", { items: { wood: -4, rope: -2 }, stats: { en: -20 } }),
        out(1, "{Who} bị thương khi leo lên chằng tháp, nhưng tháp vẫn đứng.", "{Who} got hurt climbing to brace the tower, but it stood.", { items: { wood: -4, rope: -2 }, stats: { hp: -15, en: -20 } })
      ], { need: { items: { wood: 4, rope: 2 } } }),
      opt("Cho tất cả vào chỗ trú vững nhất", "Gather everyone in the sturdiest spot", [
        out(2, "Mọi người an toàn nhưng mất một phần hàng rào.", "Everyone was kept safe but part of the fence was lost.", { camp: { palisade: -1 } }),
        out(1, "Tháp sập. Không ai bị thương, nhưng công sức dựng tháp mất hết.", "The tower fell. Nobody was hurt, but the work was lost.", { camp: { tower: -1 } })
      ]),
      LEAVE("Chịu trận", "Take what comes", "Cả nhóm ngồi chờ bão qua và nhận lấy hậu quả.", "The group sat out the storm and took what came.")
    ]
  });

  /* milestones */
  ev({
    id: 'e_milestone_shelter', w: 1, when: { mode: 'endless', minDay: 20, camp: { shelter: 2 }, time: 'night' },
    title: { vi: 'Nơi ở vững vàng', en: 'A sound home' },
    vi: "Lại một đêm mưa lớn, và lần đầu mọi người nằm khô ráo cùng nhau. Có người nói đây đã là một ngôi nhà.",
    en: "Another night of heavy rain, and for the first time everyone lay dry together. Someone said this was already a home.",
    opts: [
      opt("Nghỉ ngơi trọn đêm", "Rest the whole night through", [
        out(1, "{Who} ngủ ngon, sáng ra khỏe khoắn.", "{Who} slept well and woke restored.", { stats: { hp: 10, en: 20, mo: 8 } })
      ]),
      opt("Dùng thời gian rảnh làm vật dụng", "Use the quiet hours to craft", [
        out(2, "Cả nhóm ngồi bện dây và khâu vá đến khuya.", "The group sat braiding rope and mending until late.", { items: { rope: 2, cloth: 1 }, stats: { en: 5, mo: 5 } })
      ], { need: { items: { fiber: 3 } } })
    ]
  });
  ev({
    id: 'e_milestone_workshop', w: 1, when: { mode: 'endless', minDay: 28, camp: { workshop: 1 } },
    title: { vi: 'Xưởng làm việc', en: 'A working shop' },
    vi: "Bàn thợ, ê tô và đống phế liệu đã được sắp xếp có nề nếp. Một ý nảy ra: dùng xưởng để làm một thứ có ích lâu dài.",
    en: "The bench, vise and sorted scrap had order now. An idea formed: use the workshop to make something of lasting use.",
    opts: [
      opt("Rèn dao và đầu giáo cho cả nhóm", "Forge knives and spear heads for the group", [
        out(3, "Sau nhiều giờ bên bàn thợ, {who} có thêm vài món vũ khí tốt.", "After hours at the bench {who} had several good weapons.", { items: { knife: 1, spear: 1 }, stats: { en: -15 } })
      ], { need: { items: { scrap: 3, wood: 2 } } }),
      opt("Sửa lại công cụ cũ", "Repair old tools", [
        out(2, "Rìu, xẻng và thùng chứa nước đều được sửa lại.", "Axe, shovel and water vessels were all mended.", { items: { scrap: -1, axe: 1 }, stats: { en: -10 } })
      ], { need: { items: { scrap: 1 } } }),
      LEAVE("Để dành nguyên liệu", "Save the materials", "Vật liệu được cất lại để dùng sau.", "The materials were put aside for later.")
    ]
  });
  ev({
    id: 'e_milestone_tower', w: 1, when: { mode: 'endless', minDay: 35, camp: { tower: 2 } },
    title: { vi: 'Tầm nhìn từ tháp', en: 'View from the tower' },
    vi: "Từ đỉnh tháp, người gác thấy rõ một dòng suối chưa ai biết, cùng một vệt khói cách trại hai ngày đường.",
    en: "From the top of the tower, the lookout saw a stream nobody knew about and a column of smoke two days away.",
    opts: [
      opt("Đi tới dòng suối", "Go to the stream", [
        out(3, "Dòng suối sạch và gần. {Who} đánh dấu chỗ lấy nước mới.", "The stream was clean and near. {Who} marked a new place to draw water.", { items: { water: 5 }, stats: { en: -15, mo: 5 } })
      ]),
      opt("Đến chỗ có khói", "Go to the smoke", [
        out(2, "Đó là một trại nhỏ, họ sẵn lòng đổi đồ.", "It was a small camp, willing to trade.", { items: { trinket: 2, food: 2 }, stats: { en: -20 } }),
        out(1, "Chỉ là đống than của người đã bỏ đi.", "Just the embers of someone who had moved on.", { stats: { en: -20 } })
      ]),
      LEAVE("Ghi vào bản đồ để sau", "Note it for later", "{Who} ghi lại cả hai chỗ để dùng sau.", "{Who} noted both places for later.")
    ]
  });

  /* neighbours */
  ev({
    id: 'e_neighbours_ally', w: 1, when: { mode: 'endless', minDay: 22, maxDay: 55 },
    title: { vi: 'Hàng xóm đề nghị liên minh', en: 'Neighbours offer an alliance' },
    vi: "Một nhóm ở thung lũng bên cạnh cử người sang. Họ đề nghị chia sẻ tin về kẻ cướp và đổi vật tư khi cần.",
    en: "A group from the next valley sent a messenger. They proposed sharing news of raiders and trading supplies when needed.",
    opts: [
      opt("Chấp nhận, tặng ít thức ăn làm quà", "Accept and offer food as a gift", [
        out(3, "Họ tặng lại một túi thuốc và một bản đồ khu vực.", "They gave a medicine pouch and a regional map in return.", { items: { food: -2, medicine: 1, map: 1 }, stats: { mo: 8 } })
      ], { need: { items: { food: 2 } } }),
      opt("Chấp nhận, nhưng chỉ trao đổi tin", "Accept but share only news", [
        out(2, "Họ cho biết một toán cướp đang đóng ở đâu.", "They told where a raider band was camped.", { stats: { mo: 3 } })
      ]),
      opt("Từ chối, không tin ai", "Decline, trusting no one", [
        out(1, "Người đưa tin cúi chào lạnh nhạt rồi đi.", "The messenger bowed coldly and left.", {})
      ])
    ]
  });
  ev({
    id: 'e_neighbours_conflict', w: 1, when: { mode: 'endless', minDay: 32 },
    title: { vi: 'Tranh chấp nguồn nước', en: 'Dispute over the spring' },
    vi: "Một nhóm láng giềng bắt đầu lấy nước ở mạch suối mà trại vẫn dùng, nói rằng nó là của họ từ trước. Cả hai bên đều căng thẳng.",
    en: "A neighbouring group began drawing from the spring the camp used, saying it had been theirs first. Both sides were on edge.",
    opts: [
      opt("Đề nghị chia theo giờ", "Propose sharing by hours", [
        out(3, "Hai bên đồng ý chia lịch lấy nước. Không ai thiệt nhiều.", "Both agreed to a schedule. Neither lost much.", { stats: { mo: 4 } }),
        out(1, "Họ nhận lời nhưng vẫn lấy quá phần của mình.", "They agreed but still took more than their share.", { items: { water: -3 } })
      ]),
      opt("Đuổi họ đi bằng vũ lực", "Drive them off by force", [
        out(2, "Họ rút lui. Nước vẫn còn, nhưng họ sẽ nhớ chuyện này.", "They retreated. The water stayed, but they would remember.", { stats: { hp: -8, mo: -4 }, attack: true }),
        out(1, "Cuộc ẩu đả kéo dài và {who} bị thương nặng.", "The scuffle dragged on and {who} was badly hurt.", { stats: { hp: -22 }, attack: true })
      ], { need: { anyOf: ['spear', 'bow', 'machete', 'pistol'] }, risk: true }),
      opt("Tìm nguồn nước khác", "Find another source", [
        out(1, "{Who} mất nhiều giờ dò tìm và thấy một mạch nước nhỏ.", "{Who} spent hours probing and found a small seep.", { items: { water: 2 }, stats: { en: -20 } })
      ])
    ]
  });

  /* winter, rats, festival */
  ev({
    id: 'e_hard_winter', w: 1, when: { mode: 'endless', minDay: 30, weather: ['cold'] },
    title: { vi: 'Mùa đông khắc nghiệt', en: 'A hard winter' },
    vi: "Sương giá phủ kín mặt đất, nước trong bình đóng băng. Ai cũng co ro, và gỗ cháy nhanh hơn dự tính.",
    en: "Frost covered the ground and the water in the vessels froze. Everyone huddled, and wood burned faster than planned.",
    opts: [
      opt("Đốt lửa suốt đêm", "Keep the fire all night", [
        out(3, "Cả nhóm qua được cái lạnh trong hơi ấm, nhưng đống củi vơi đi.", "The group got through the cold in warmth, but the woodpile shrank.", { items: { wood: -4 }, stats: { mo: 4 } })
      ], { need: { items: { wood: 4 }, camp: { fire: 1 } } }),
      opt("Cho mọi người dùng chung chăn và vải", "Share every blanket and cloth", [
        out(2, "Hơi ấm chung giúp mọi người qua được, nhưng ai cũng cóng.", "Shared warmth got everyone through, though everyone was numb.", { items: { cloth: -1 }, stats: { hp: -8, en: -10 } }),
        out(1, "Có người bị rét run, phải nghỉ nhiều ngày.", "Someone came down with chills and had to rest for days.", { crew: { hurt: 15 }, stats: { hp: -10 } })
      ], { need: { items: { cloth: 1 } } }),
      LEAVE("Cố chịu lạnh", "Endure the cold", "Cả nhóm co ro chịu lạnh cho đến khi trời ấm lên.", "The group huddled and endured the cold until it eased.")
    ]
  });
  ev({
    id: 'e_rats', w: 1, when: { mode: 'endless', minDay: 12 },
    title: { vi: 'Chuột trong kho', en: 'Rats in the stores' },
    vi: "Đêm nào cũng nghe tiếng sột soạt trong kho. Sáng ra bao đồ ăn thủng lỗ, phân chuột vương vãi và một phần thực phẩm đã hỏng.",
    en: "Scratching had been heard in the store each night. By morning the food sacks were holed, droppings scattered and some stores spoiled.",
    opts: [
      opt("Dựng bẫy quanh kho", "Set traps around the store", [
        out(2, "Bẫy bắt được hơn chục con. Kho lại yên ổn.", "The traps caught over a dozen. The store was quiet again.", { items: { fiber: -2, wood: -1 } }),
        out(1, "Chuột vẫn khôn hơn một số bẫy, nhưng số chuột giảm đi một nửa.", "The rats outwitted some traps, but half were gone.", { items: { fiber: -2, food: -1 } })
      ], { need: { items: { fiber: 2, wood: 1 } } }),
      opt("Chuyển đồ ăn lên giá treo", "Move food onto hanging racks", [
        out(2, "Chuột không với tới. Chỉ phải bỏ một ít đồ đã hư.", "The rats could not reach it. Only some spoiled food was discarded.", { items: { rope: -1, food: -1 } })
      ], { need: { items: { rope: 1 } } }),
      opt("Mặc kệ và hy vọng", "Do nothing and hope", [
        out(2, "Chuột ăn thêm một phần nữa của kho.", "The rats ate another share of the store.", { items: { food: -3 } }),
        out(1, "Chuột làm hỏng cả một bao hạt giống.", "The rats ruined a sack of seed.", { items: { food: -2, seeds: -1 } })
      ])
    ]
  });
  ev({
    id: 'e_festival', w: 1, when: { mode: 'endless', minDay: 18, crewMin: 2, time: 'night' },
    title: { vi: 'Một buổi tối sum họp', en: 'An evening together' },
    vi: "Đã lâu rồi chưa ai cười thành tiếng. {crew} đề nghị nấu một bữa ra trò, kể chuyện bên lửa và nghỉ một buổi tối.",
    en: "It had been long since anyone laughed aloud. {crew} suggested a proper meal, stories by the fire, and an evening off.",
    opts: [
      opt("Nấu bữa lớn, dùng bớt thức ăn dự trữ", "Cook a large meal from the stores", [
        out(3, "Mọi người ăn no, hát khẽ và ngủ ngon hơn mấy tuần qua.", "Everyone ate well, sang low and slept better than in weeks.", { items: { food: -4 }, stats: { mo: 18, hp: 5 } })
      ], { need: { items: { food: 4 }, camp: { fire: 1 } } }),
      opt("Chỉ ngồi bên lửa kể chuyện", "Just sit by the fire and talk", [
        out(2, "Câu chuyện làm mọi người nhẹ lòng.", "The talk lifted everyone a little.", { stats: { mo: 8 } })
      ]),
      LEAVE("Bảo mọi người tiếp tục làm việc", "Tell them to keep working", "Mọi người lặng lẽ quay lại làm việc.", "Everyone went quietly back to work.")
    ]
  });

  /* people leaving, old enemy, quarrel, legacy */
  ev({
    id: 'e_crew_leaves', w: 1, when: { mode: 'endless', minDay: 40, crewMin: 3, time: 'night' },
    title: { vi: 'Một người xin đi', en: 'Someone asks to leave' },
    vi: "{crew} tìm {who} sau bữa tối. Người ấy muốn dẫn vài người sang thung lũng bên kia để lập chỗ riêng, và hỏi xin đồ cho họ lên đường.",
    en: "{crew} came to {who} after supper. {crew} wanted to lead a few people to the next valley to found a place of their own, and asked for supplies for the journey.",
    opts: [
      opt("Chia đồ cho họ ra đi", "Supply them and send them off", [
        out(3, "Họ ra đi với lời cảm ơn. Một tháng sau, người đưa tin báo họ đã dựng được hàng rào.", "They went with thanks. A month later a messenger reported they had raised a fence.", { crew: { lose: 1 }, items: { food: -4, rope: -1, wood: -2 }, stats: { mo: 6 } })
      ], { need: { items: { food: 4, wood: 2, rope: 1 } } }),
      opt("Xin họ ở lại thêm một mùa", "Ask them to stay one more season", [
        out(2, "{crew} gật đầu, hứa sẽ đi sau vụ thu.", "{crew} nodded and promised to go after the harvest.", { stats: { mo: -2 } }),
        out(1, "{crew} bỏ đi trong đêm, không chào ai.", "{crew} left in the night without a word.", { crew: { lose: 1 }, stats: { mo: -10 } })
      ]),
      opt("Từ chối thẳng", "Refuse outright", [
        out(1, "Từ hôm đó {crew} làm việc lặng lẽ hơn.", "From that day {crew} worked in silence.", { stats: { mo: -6 } })
      ])
    ]
  });
  ev({
    id: 'e_old_enemy', w: 1, when: { mode: 'endless', minDay: 50 },
    title: { vi: 'Kẻ thù cũ quay lại', en: 'An old enemy returns' },
    vi: "Một giọng quen vang lên ngoài hàng rào. Là kẻ đã tấn công trại từ hồi đầu, giờ đi cùng nhiều người hơn và có vẻ đã được ăn no.",
    en: "A familiar voice called from beyond the fence. It was one who had attacked the camp early on, now with more people and well fed.",
    opts: [
      opt("Giữ cổng, đáp lời qua hàng rào", "Hold the gate and answer through the fence", [
        out(3, "Hắn nói muốn giảng hòa. {Who} đưa nước, hắn trả lại đồ đã cướp ngày trước.", "He said he wanted peace. {Who} passed water, and he returned what he had once taken.", { items: { water: -2, scrap: 4, food: 3 }, stats: { mo: 8 } }),
        out(1, "Lời nói chỉ là cái cớ. Chúng tấn công khi cổng vừa mở.", "The words were a pretext. They struck when the gate opened.", { stats: { hp: -20 }, attack: true })
      ], { need: { camp: { palisade: 2 } }, risk: true }),
      opt("Cho tháp bắn cảnh cáo", "Fire a warning from the tower", [
        out(2, "Chúng lùi ra khỏi tầm mắt, để lại một dấu hiệu đe dọa.", "They fell back out of sight, leaving a threatening sign.", { stats: { mo: 2 } }),
        out(1, "Chúng đáp trả bằng cách bắn ngược.", "They answered with return fire.", { stats: { hp: -12 }, attack: true })
      ], { need: { camp: { tower: 1 }, anyOf: ['bow', 'pistol'] } }),
      opt("Im lặng để chúng tưởng trại bỏ trống", "Stay silent so they think it empty", [
        out(2, "Chúng đi qua mà không xác nhận.", "They passed without confirming.", { stats: { en: -8 } }),
        out(1, "Chúng thấy khói bếp và phá cổng ngay sau đó.", "They saw the cookfire smoke and forced the gate soon after.", { items: { food: -5 }, stats: { hp: -20 }, attack: true })
      ])
    ]
  });
  ev({
    id: 'e_quarrel', w: 1, when: { mode: 'endless', minDay: 24, crewMin: 3 },
    title: { vi: 'Tranh cãi về khẩu phần', en: 'Quarrel over rations' },
    vi: "Hai người cãi nhau gay gắt bên đống lương thực: một người cho rằng người kia ăn quá nhiều, người kia nói mình làm việc nặng hơn.",
    en: "Two crew quarrelled bitterly over the food pile: one said the other ate too much, the other said they did heavier work.",
    opts: [
      opt("Chia khẩu phần theo công việc", "Divide rations by workload", [
        out(3, "Cách chia hợp lý. Hai người im lặng và cả trại bớt căng thẳng.", "A fair split. Both fell quiet and the camp eased.", { stats: { mo: 5 } })
      ]),
      opt("Đưa thêm đồ ăn để dẹp yên", "Hand out extra food to settle it", [
        out(2, "Cả hai bình tĩnh lại, dù kho vơi đi chút ít.", "Both calmed down, though the store shrank a little.", { items: { food: -3 }, stats: { mo: 6 } })
      ], { need: { items: { food: 3 } } }),
      opt("Mặc họ tự giải quyết", "Let them settle it", [
        out(2, "Cuộc cãi vã nguôi đi, nhưng mối ngờ vực vẫn còn.", "The argument faded but suspicion stayed.", { stats: { mo: -6 } }),
        out(1, "Một người bỏ đi cả ngày, và {who} mất sức đi tìm.", "One stormed off for a day and {who} spent effort finding them.", { stats: { en: -15, mo: -8 } })
      ])
    ]
  });
  ev({
    id: 'e_legacy', w: 1, when: { mode: 'endless', minDay: 60, camp: { shelter: 2, palisade: 1 } },
    title: { vi: 'Tiếng đồn về nơi này', en: 'The word spreads' },
    vi: "Người đi đường nói chỗ này đã có tên trên các nẻo đường. Người ta tìm đến xin việc, tránh bão, thậm chí nhờ phân xử.",
    en: "Travellers said this place now had a name on the roads. People came to ask for work, to shelter from storms, even to settle disputes.",
    opts: [
      opt("Đón những người đến, theo chỗ còn trống", "Take in newcomers, as far as there is room", [
        out(3, "{newcomer} ở lại cùng vài người đáng tin, {trait}. Trại đông và bận rộn hơn bao giờ hết.", "{newcomer} stayed among a few trustworthy ones, {trait}. The camp was larger and busier than ever.", { crew: { add: 1 }, items: { food: -3, water: -2 }, stats: { mo: 10 } }),
        out(1, "Một người lạ mang bệnh theo, và cả trại phải gánh.", "A stranger brought illness and the whole camp paid.", { crew: { hurt: 15 }, stats: { hp: -10 } })
      ], { need: { items: { food: 3, water: 2 } } }),
      opt("Chỉ đón người có tay nghề", "Accept only skilled people", [
        out(2, "Một thợ giỏi ở lại, mang theo dụng cụ.", "A skilled worker stayed, bringing tools.", { crew: { add: 1 }, items: { scrap: 2 }, stats: { mo: 4 } }),
        out(1, "Không ai đủ điều kiện, và vài người giận dữ bỏ đi.", "No one qualified and a few left angry.", { stats: { mo: -4 } })
      ]),
      LEAVE("Giữ trại kín, không nhận ai", "Keep the camp closed", "Cổng vẫn đóng, và người ta lần lượt đi tiếp.", "The gate stayed shut, and the visitors moved on one by one.")
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
