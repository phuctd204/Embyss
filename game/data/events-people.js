/* Embyss people events: strangers, recruits, traders, threats, crew life, dilemmas, follow-ups. Prefix p_ */
(function (root) {
  'use strict';
  var D = root.EmbyssData = root.EmbyssData || {};
  D.items = D.items || {}; D.recipes = D.recipes || []; D.locations = D.locations || {};
  D.scenarios = D.scenarios || []; D.rescues = D.rescues || []; D.events = D.events || [];
  D.names = D.names || { vi: [], en: [] }; D.backstories = D.backstories || [];

  function E(e) { D.events.push(e); }
  function O(p, vi, en, fx, cause) { var o = { p: p, vi: vi, en: en, fx: fx || {} }; if (cause) o.cause = cause; return o; }
  function P(vi, en, outs, x) { var o = { vi: vi, en: en, outs: outs }; if (x) for (var k in x) o[k] = x[k]; return o; }
  function ch(id, a, b, p) { return { id: id, days: [a, b], p: p }; }

  /* ================= RECRUITS ================= */

  E({ id: 'p_rc_wounded_hiker', when: { act: ['explore'], crewMax: 5, minDay: 4 }, trait: 'scout',
    title: { vi: 'Người đi bộ bị thương', en: 'The wounded hiker' },
    vi: 'Một người đàn ông ngồi dựa vào gốc cây, cẳng chân quấn tạm bằng áo. Anh ta nói mình tên {newcomer} và không đi nổi nữa.',
    en: 'A man sat against a tree with his shin wrapped in a shirt. He said his name was {newcomer} and that he could not walk any further.',
    opts: [
      P('Băng bó rồi đưa về trại', 'Bind the leg and bring him to camp', [
        O(3, '{newcomer} khập khiễng theo {who} về trại. Anh ta cần một chỗ ngủ, và mang theo kỹ năng: {trait}.', '{newcomer} limped back to camp with {who}. He needed a place to sleep, and he brought a skill: {trait}.', { items: { bandage: -1 }, crew: { add: 1 }, stats: { mo: 5 }, chain: [ch('p_ch_hiker_thanks', 3, 7, 0.7)] }),
        O(1, '{newcomer} đi được nhưng chậm, và {who} mất sức đỡ anh ta cả quãng đường.', '{newcomer} could walk, but slowly, and holding him up all the way cost {who} strength.', { items: { bandage: -1 }, crew: { add: 1 }, stats: { en: -12 }, chain: [ch('p_ch_hiker_thanks', 3, 7, 0.7)] })
      ], { need: { items: { bandage: 1 } }, hint: { vi: 'tốn một cuộn băng', en: 'costs a bandage' } }),
      P('Để lại ít nước rồi đi tiếp', 'Leave some water and move on', [
        O(1, 'Anh ta cảm ơn bằng giọng khàn. {Who} không ngoảnh lại.', 'He thanked {who} in a hoarse voice. {Who} did not look back.', { items: { water: -1 }, stats: { mo: -6 } })
      ], { need: { items: { water: 1 } } }),
      P('Đi tiếp', 'Walk on', [O(1, '{Who} đi tiếp. Tiếng gọi nhỏ dần phía sau.', '{Who} walked on. The calling faded behind.', { stats: { mo: -8 } })])
    ] });

  E({ id: 'p_rc_sibling', when: { act: ['explore', 'food', 'water'], crewMax: 5, minDay: 4 },
    slots: { sib: [{ vi: 'em trai', en: 'little brother' }, { vi: 'em gái', en: 'little sister' }] },
    title: { vi: 'Người anh', en: 'The older brother' },
    vi: 'Một thiếu niên chặn {who} lại, xin chút nước cho {sib} đang nằm sau tảng đá. Cậu ấy là {newcomer}, mười sáu tuổi, và cậu ấy biết rõ mình đang xin gì.',
    en: 'A teenager stopped {who} to beg for water for his {sib}, lying behind a boulder. He was {newcomer}, sixteen, and he knew exactly what he was asking.',
    opts: [
      P('Cho nước và đưa cả hai về trại', 'Give water and take them both in', [
        O(3, '{newcomer} nhận lời. Đứa nhỏ ngủ suốt đường về, còn cậu ấy nhận phần việc nặng nhất: {trait}.', '{newcomer} agreed. The little one slept all the way back and he took the heaviest chores: {trait}.', { items: { water: -2, food: -1 }, crew: { add: 1 }, stats: { mo: 8 } }),
        O(1, 'Đứa nhỏ sốt nhẹ, và {who} phải thức trông nó mấy tiếng liền.', 'The little one ran a mild fever and {who} stayed up for hours watching over it.', { items: { water: -2 }, crew: { add: 1 }, stats: { en: -10, mo: 4 } })
      ], { need: { items: { water: 2 } } }),
      P('Cho một chai nước, không hơn', 'Give one bottle of water, nothing more', [
        O(1, 'Cậu ấy cúi đầu cảm ơn rồi dìu em đi theo hướng khác.', 'He bowed his head in thanks and led his sibling off another way.', { items: { water: -1 }, stats: { mo: -3 } })
      ], { need: { items: { water: 1 } } }),
      P('Nói không còn gì để chia', 'Say there is nothing to spare', [O(1, 'Cậu ấy nhìn {who} một lúc lâu rồi quay đi.', 'He looked at {who} for a long moment, then turned away.', { stats: { mo: -7 } })])
    ] });

  E({ id: 'p_rc_deserter', when: { crewMax: 4, minDay: 4, tag: ['military', 'crash', 'refugee', 'exile'] }, trait: 'guard',
    title: { vi: 'Người đào ngũ', en: 'The deserter' },
    vi: 'Một người mặc quân phục rách, không mang cấp hiệu, đứng cách xa giơ hai tay. Anh ta tên {newcomer}. Anh ta nói đã bỏ đơn vị và không muốn nói thêm.',
    en: 'A man in a torn uniform with no insignia stood well away, hands raised. He was {newcomer}. He said he had left his unit and did not want to say more.',
    opts: [
      P('Cho anh ta vào nhóm', 'Take him in', [
        O(3, '{newcomer} ngủ cạnh cửa, tay không rời con dao. Anh ta là người đáng tin: {trait}.', '{newcomer} slept by the entrance, his hand never far from his knife. He proved reliable: {trait}.', { crew: { add: 1 }, chain: [ch('p_ch_patrol_search', 3, 6, 0.85)] }),
        O(1, '{newcomer} im lặng suốt ngày. Về sau anh ta kể một chút, và {who} không chắc nên tin bao nhiêu.', '{newcomer} said nothing all day. Later he told a little, and {who} was unsure how much to believe.', { crew: { add: 1 }, stats: { mo: -4 }, chain: [ch('p_ch_patrol_search', 3, 6, 0.85)] })
      ]),
      P('Bảo anh ta đi khỏi chỗ này', 'Tell him to leave the area', [O(1, 'Anh ta gật đầu và biến mất giữa các thân cây.', 'He nodded and disappeared among the trees.', {})]),
      P('Đòi anh ta đưa vũ khí trước', 'Demand his weapon first', [
        O(2, 'Anh ta đặt một con dao xuống đất. {Who} nhận lấy, rồi anh ta bỏ đi không nói gì.', 'He laid a knife on the ground. {Who} took it, and he left without a word.', { items: { knife: 1 }, stats: { mo: -2 } }),
        O(1, 'Anh ta nhìn {who}, nhún vai rồi ở lại. Anh ta giữ nguyên vũ khí.', 'He looked at {who}, shrugged and stayed. He kept his weapon.', { crew: { add: 1 }, stats: { mo: -3 } })
      ], { need: { weapon: 1 } })
    ] });

  E({ id: 'p_rc_cook', when: { loc: ['island', 'jungle', 'canyon', 'swamp'], tag: ['shipwreck', 'coast', 'expedition'], crewMax: 5, act: ['explore'], minDay: 4 }, trait: 'forager',
    title: { vi: 'Người đầu bếp trốn trong hầm', en: 'The cook in the hold' },
    vi: 'Trong một khoang tàu mắc cạn, {who} nghe tiếng sột soạt. Một người đàn ông tên {newcomer} bước ra, ôm một cái nồi, nói mình là đầu bếp của tàu và đã trốn ở đây nhiều ngày.',
    en: 'In a grounded wreck {who} heard scraping. A man named {newcomer} stepped out clutching a pot. He said he had been the ship cook and had been hiding here for days.',
    opts: [
      P('Mời anh ta về trại', 'Invite him to camp', [
        O(3, '{newcomer} gật đầu ngay. Chỉ vài bữa là thức ăn đỡ hao phí hơn: {trait}.', '{newcomer} agreed at once. Within a few meals less food was wasted: {trait}.', { crew: { add: 1 }, stats: { mo: 5 } }),
        O(1, 'Anh ta đi theo, nhưng trước đó kéo ra cả một túi đồ hộp giấu dưới sàn.', 'He followed, but first he dragged out a sack of cans hidden under the floor.', { crew: { add: 1 }, items: { cannedfood: [2, 3] } })
      ]),
      P('Hỏi kho của anh ta còn gì', 'Ask what is left in his stores', [
        O(2, 'Anh ta chỉ chỗ giấu. {Who} lấy đồ hộp, còn anh ta ở lại tàu.', 'He pointed to a hiding place. {Who} took the cans and he stayed on the wreck.', { items: { cannedfood: [1, 2] } }),
        O(1, 'Kho đã bị chuột cắn thủng. Chẳng còn gì dùng được.', 'The stores had been gnawed through by rats. Nothing usable was left.', { stats: { mo: -3 } })
      ]),
      P('Để anh ta lại', 'Leave him there', [O(1, '{Who} rời khoang tàu. Tiếng nồi va nhau vang lên một lúc sau lưng.', '{Who} left the hold. The pot clanked behind for a while.', { stats: { mo: -4 } })])
    ] });

  E({ id: 'p_rc_pair_map', when: { act: ['explore'], crewMax: 4, minDay: 4 },
    title: { vi: 'Hai người, một tấm bản đồ', en: 'Two people, one map' },
    vi: 'Hai người lạ đang cãi nhau, giằng một tấm bản đồ sờn nát. Cả hai quay sang {who} xin phân xử, và cả hai đều nói người kia sẽ dẫn họ đến chỗ chết.',
    en: 'Two strangers were arguing, tugging at a frayed map. Both turned to {who} to settle it, and both said the other would lead them to their death.',
    opts: [
      P('Phân xử và mời cả hai về trại', 'Settle it and invite both to camp', [
        O(2, 'Họ dịu lại. Một người, {newcomer}, ở lại: {trait}. Người kia lặng lẽ đi theo hướng của mình, để lại tấm bản đồ.', 'They cooled down. One of them, {newcomer}, stayed: {trait}. The other quietly went his own way, leaving the map.', { crew: { add: 1 }, items: { map: 1 } }),
        O(1, 'Họ ngừng cãi nhưng cả hai theo về trại, và cứ lườm nhau mãi. Chỗ ngủ vốn đã chật.', 'They stopped arguing but both followed back to camp, glaring at each other. Room to sleep was already tight.', { crew: { add: 1 }, stats: { mo: -6 } })
      ]),
      P('Mua tấm bản đồ bằng chút thức ăn', 'Buy the map with some food', [
        O(3, 'Họ chia nhau phần thức ăn, và {who} nhận được tấm bản đồ.', 'They split the food between them and {who} got the map.', { items: { food: -2, map: 1 } })
      ], { need: { items: { food: 2 } } }),
      P('Mặc kệ họ', 'Let them fight it out', [O(1, '{Who} đi tiếp. Tiếng cãi vã còn đi theo thêm một đoạn nữa.', '{Who} walked on. The shouting followed for a while longer.', { chain: [ch('p_ch_pair_return', 3, 6, 0.6)] })])
    ] });

  E({ id: 'p_rc_ledge', when: { loc: ['canyon', 'jungle', 'snow', 'cave', 'ruins'], act: ['explore'], crewMax: 5, minDay: 4 }, trait: 'waterfinder',
    title: { vi: 'Người kẹt trên gờ đá', en: 'Stranded on a ledge' },
    vi: 'Một giọng yếu gọi từ một gờ đá hẹp phía trên. Người đó tên {newcomer}, đã kẹt từ hôm qua và không dám leo xuống.',
    en: 'A weak voice called from a narrow ledge above. The person was {newcomer}, stuck since yesterday and too afraid to climb down.',
    opts: [
      P('Thả dây kéo xuống', 'Lower a rope for them', [
        O(3, '{newcomer} bám dây tuột xuống, run rẩy. Từ đó anh ấy đi theo nhóm: {trait}.', '{newcomer} slid down the rope, shaking. From then on he followed the group: {trait}.', { crew: { add: 1 }, items: { rope: -1 }, stats: { mo: 6 } }),
        O(1, 'Dây trượt khỏi mỏm đá. {Who} vẫn kéo được người đó xuống nhưng bàn tay bị phồng rộp nặng.', 'The rope slipped off the rock. {Who} hauled the person down all the same, but {whose} hands were badly blistered.', { crew: { add: 1 }, stats: { hp: -8 }, items: { rope: -1 } })
      ], { need: { items: { rope: 1 } } }),
      P('Tự leo lên giúp', 'Climb up to help', [
        O(2, '{Who} leo lên, dìu người đó xuống từng bước một.', '{Who} climbed up and guided the person down one step at a time.', { crew: { add: 1 }, stats: { en: -15, mo: 5 } }),
        O(1, 'Chân {who} trượt khi xuống. Cả hai xuống được, nhưng {who} bị trầy nặng.', '{Who} slipped on the way down. They both made it, but {who} was badly scraped.', { crew: { add: 1 }, stats: { hp: -14, en: -10 } })
      ], { risk: true, hint: { vi: 'có thể ngã', en: 'could fall' }, need: { en: 30 } }),
      P('Hét lên chỉ đường xuống', 'Shout directions down', [O(1, '{Who} chỉ lối xuống từ xa. Người đó tự đi tiếp, và không đến trại.', '{Who} called out a way down from afar. The person went on alone, not to camp.', {})])
    ] });

  E({ id: 'p_rc_guide', when: { crewMax: 4, act: ['explore'], minDay: 4, loc: ['jungle', 'swamp', 'canyon', 'snow', 'desert'] }, trait: 'scout',
    title: { vi: 'Người biết đường', en: 'The one who knows the way' },
    vi: 'Một phụ nữ tên {newcomer} nói bà từng làm thợ đo đạc ở vùng này. Bà đề nghị chỉ những lối đi an toàn, đổi lấy chỗ ngủ và phần ăn.',
    en: 'A woman named {newcomer} said she had once worked as a surveyor in this region. She offered to show safe routes in exchange for a place to sleep and a share of the food.',
    opts: [
      P('Nhận lời, cho bà vào nhóm', 'Accept and take her in', [
        O(3, '{newcomer} vẽ vài lối tắt lên cát. Bà có sở trường riêng: {trait}.', '{newcomer} sketched a few shortcuts in the dirt. She had her own talent: {trait}.', { crew: { add: 1 } }),
        O(1, 'Bà dẫn đi một đường dài, nhưng {who} nhặt được một tấm bản đồ cũ bà đánh rơi bên đường.', 'She led a long way round, but {who} picked up an old map she dropped along the path.', { crew: { add: 1 }, items: { map: 1 }, stats: { en: -8 } })
      ]),
      P('Chỉ nhờ bà chỉ đường một lần', 'Hire her for one trip only', [
        O(2, 'Bà dẫn đến một chỗ có nhiều đồ nhặt được, nhận một ít thức ăn rồi đi.', 'She led to a place with plenty to scavenge, took some food, and went.', { items: { food: -1, scrap: [1, 3], cloth: 1 } }),
        O(1, 'Bà dẫn đi vòng. Mãi sau {who} mới biết đó là đường xa nhất.', 'She walked in circles. Only later did {who} realise it was the longest way.', { items: { food: -1 }, stats: { en: -12 } })
      ], { need: { items: { food: 1 } } }),
      P('Từ chối', 'Decline', [O(1, 'Bà nhún vai rồi đi theo hướng ngược lại.', 'She shrugged and walked the other way.', {})])
    ] });

  E({ id: 'p_rc_medic_nurse', when: { crewMax: 5, minDay: 4, act: ['explore', 'water'] }, trait: 'medic',
    title: { vi: 'Cô y tá', en: 'The nurse' },
    vi: 'Một người phụ nữ tên {newcomer} đang cắm trại một mình, quanh cô là ít thuốc và băng nhặt từ một túi cứu thương. Cô nói mình là y tá và không còn ai để chăm.',
    en: 'A woman named {newcomer} was camped alone with a few meds and bandages from a first-aid bag. She said she had been a nurse and had no one left to look after.',
    opts: [
      P('Mời cô ấy đi cùng', 'Ask her to join', [
        O(3, '{newcomer} gom túi đồ và đi theo. Cô là {trait} và chia luôn số thuốc còn lại.', '{newcomer} packed her bag and followed. She was a {trait} and shared what supplies remained.', { crew: { add: 1 }, items: { bandage: [1, 2] }, stats: { mo: 5 } })
      ]),
      P('Xin thuốc, không mời đi cùng', 'Ask for medicine only', [
        O(2, 'Cô đưa một ít thuốc, nhìn {who} chăm chú rồi quay vào lều.', 'She handed over some medicine, studied {who} carefully, then went back into her tent.', { items: { medicine: 1 }, stats: { mo: -2 } }),
        O(1, 'Cô từ chối. Cô nói thuốc là thứ duy nhất khiến người ta nhớ cô còn có ích.', 'She refused. She said the medicine was the only thing that reminded people she was useful.', { stats: { mo: -4 } })
      ]),
      P('Chúc cô bình an rồi đi', 'Wish her well and leave', [O(1, '{Who} rời đi. Cô vẫy tay chào, rất khẽ.', '{Who} left. She waved, very slightly.', {})])
    ] });

  E({ id: 'p_rc_stash', when: { crewMax: 4, minDay: 5 },
    title: { vi: 'Người giấu kho', en: 'The man with a stash' },
    vi: 'Một người đàn ông tên {newcomer} nói anh ta có một kho đồ giấu gần đây, nhưng không thể mang một mình. Anh ta sẽ chia nếu được đi cùng nhóm.',
    en: 'A man named {newcomer} said he had a stash hidden nearby that he could not carry alone. He would share it if he could travel with the group.',
    opts: [
      P('Đồng ý, đi lấy kho', 'Agree and fetch the stash', [
        O(2, 'Kho có thật: vài hộp đồ ăn và nước. {newcomer} giữ lời, và anh ta có tay nghề: {trait}.', 'The stash was real: a few boxes of food and water. {newcomer} kept his word, and he had a skill: {trait}.', { crew: { add: 1 }, items: { food: [2, 4], water: [1, 3] } }),
        O(1, 'Kho đã bị lục sạch từ trước. {newcomer} xin lỗi, nhưng vẫn theo về trại.', 'The stash had already been picked clean. {newcomer} apologised but followed back to camp anyway.', { crew: { add: 1 }, stats: { mo: -4 } }),
        O(1, 'Đó là cái bẫy. Hai kẻ khác nhảy ra, và anh ta đã biến mất.', 'It was a trap. Two others jumped out, and he had vanished.', { stats: { hp: -14 }, attack: true, items: { food: -1 } })
      ], { risk: true, hint: { vi: 'anh ta có thể nói dối', en: 'he could be lying' } }),
      P('Bắt anh ta dẫn đường trước', 'Make him lead while you follow', [
        O(2, 'Cách đó có hiệu quả. Anh ta dẫn đến kho, còn {who} cầm dao theo dõi anh ta suốt đường.', 'It worked. He led the way to the stash, and {who} watched him over a knife the whole way.', { crew: { add: 1 }, items: { food: [1, 3] } }),
        O(1, 'Anh ta chùn bước và bỏ chạy khi thấy con dao.', 'He lost his nerve and bolted when he saw the knife.', {})
      ], { need: { anyOf: ['knife', 'machete'] } }),
      P('Không tin', 'Do not trust him', [O(1, '{Who} lắc đầu. Anh ta chửi nhỏ một câu rồi bỏ đi.', '{Who} shook {whose} head. He muttered a curse and left.', {})])
    ] });

  E({ id: 'p_rc_guilty', when: { crewMax: 4, minDay: 6 },
    title: { vi: 'Món nợ cũ', en: 'The old debt' },
    vi: 'Một người đàn ông tên {newcomer} nhận ra {who} từ một chuyến đi trước. Anh ta nói mình nợ một lời xin lỗi, nhưng {who} không nhớ đã gặp anh ta ở đâu.',
    en: 'A man named {newcomer} recognised {who} from a past trip. He said he owed an apology, though {who} could not remember where they had met.',
    opts: [
      P('Nghe anh ta nói và cho đi cùng', 'Hear him out and let him come along', [
        O(2, 'Lời xin lỗi hóa ra là một câu chuyện dài. Cuối cùng {who} tha thứ, và anh ta hết lòng: {trait}.', 'The apology turned into a long story. In the end {who} forgave him, and he gave his all: {trait}.', { crew: { add: 1 }, stats: { mo: 6 } }),
        O(1, 'Anh ta nhầm người. Cả hai đều ngượng, nhưng anh ta vẫn xin ở lại.', 'He had the wrong person. Both were embarrassed, but he asked to stay anyway.', { crew: { add: 1 } })
      ]),
      P('Nói không nhớ và đi tiếp', 'Say you do not remember and walk on', [O(1, 'Anh ta đứng im, rồi gật đầu như đã quen với câu trả lời ấy.', 'He stood still, then nodded as if used to that answer.', { stats: { mo: -3 } })])
    ] });

  E({ id: 'p_rc_exhausted_swimmer', when: { loc: ['island', 'swamp'], tag: ['coast', 'shipwreck', 'castaway'], crewMax: 5, act: ['food', 'explore', 'water'], minDay: 4 }, trait: 'fisher',
    title: { vi: 'Người bơi vào bờ', en: 'A swimmer reaches the shore' },
    vi: 'Một người kiệt sức lội lên bãi, nằm sấp trên cát. Khi tỉnh lại anh ta nói tên mình là {newcomer} và con thuyền anh ta đi đã chìm cách đây ít giờ.',
    en: 'An exhausted man staggered onto the beach and collapsed on the sand. When he came to he said his name was {newcomer} and that his boat had sunk a few hours before.',
    opts: [
      P('Cho uống nước, dìu về trại', 'Give water and help him to camp', [
        O(3, '{newcomer} uống từng ngụm nhỏ rồi gật đầu cảm ơn. Anh ta là người chài lưới: {trait}.', '{newcomer} drank in small sips and nodded his thanks. He was a fisherman: {trait}.', { crew: { add: 1 }, items: { water: -1 }, stats: { mo: 5 } }),
        O(1, 'Anh ta nôn hết nước biển rồi ngủ li bì rất lâu. Phải sau đó mới tỉnh hẳn.', 'He vomited up the sea water and slept for a long time. Only afterwards was he clear again.', { crew: { add: 1 }, items: { water: -1 } })
      ], { need: { items: { water: 1 } } }),
      P('Chỉ cho một ít nước', 'Give just a little water', [O(1, 'Anh ta tự bò dậy rồi đi dọc bờ, không xin thêm.', 'He got up on his own and walked along the shore, asking for nothing more.', { items: { water: -1 } })], { need: { items: { water: 1 } } }),
      P('Để anh ta tự lo', 'Leave him to manage', [O(1, '{Who} quay đi. Khi nhìn lại, bãi cát đã trống.', '{Who} turned away. When {who} looked back, the sand was empty.', { stats: { mo: -4 } })])
    ] });

  E({ id: 'p_rc_old_woman', when: { crewMax: 4, minDay: 4, loc: ['ruins', 'jungle', 'canyon', 'desert'] },
    title: { vi: 'Bà cụ đi một mình', en: 'The old woman alone' },
    vi: 'Một bà cụ tên {newcomer} đứng giữa lối đi, tay chống gậy. Bà nói bà đi bộ từ làng mình và chỉ cần một chỗ ngồi khuất gió.',
    en: 'An old woman named {newcomer} stood in the path leaning on a stick. She said she had walked from her village and only needed a place out of the wind.',
    opts: [
      P('Đón bà về trại', 'Bring her to camp', [
        O(3, '{newcomer} ngồi trong trại, đan lại tấm lưới rách. Bà biết nhiều hơn vẻ ngoài: {trait}.', '{newcomer} sat in camp and mended a torn net. She knew more than she showed: {trait}.', { crew: { add: 1 }, stats: { mo: 6 } }),
        O(1, 'Bà ốm suốt hai ngày đầu, và {who} phải nhường chăn của mình.', 'She was ill for the first two days and {who} gave up {whose} blanket.', { crew: { add: 1 }, stats: { hp: -3, mo: 3 } })
      ]),
      P('Cho bà một ít thức ăn', 'Give her some food', [O(1, 'Bà nhận gói thức ăn, vỗ nhẹ lên tay {who} rồi chống gậy đi tiếp.', 'She accepted the food, patted {who} on the hand and shuffled on with her stick.', { items: { food: -1 }, stats: { mo: 3 } })], { need: { items: { food: 1 } } }),
      P('Chỉ đường rồi đi', 'Point her the way and go', [O(1, 'Bà gật đầu như thể đã biết trước.', 'She nodded as if she had known already.', {})])
    ] });

  E({ id: 'p_rc_thief_boy', when: { crewMax: 4, minDay: 4 },
    title: { vi: 'Đứa trẻ trộm đồ', en: 'The boy caught stealing' },
    vi: '{Who} tóm được một cậu bé đang lục túi đồ {whose}. Cậu ấy tên {newcomer}, không có giày và không chịu nhìn ai.',
    en: '{Who} caught a boy rummaging through {whose} pack. He was {newcomer}, had no shoes, and would not look up.',
    opts: [
      P('Cho cậu ấy ăn và giữ lại', 'Feed him and keep him', [
        O(3, 'Cậu bé ăn như chưa bao giờ ăn. Hôm sau cậu ấy đã học cách làm việc: {trait}.', 'The boy ate as if he never had. By the next day he was learning the work: {trait}.', { crew: { add: 1 }, items: { food: -1 }, stats: { mo: 5 } }),
        O(1, 'Cậu bé ở lại, nhưng sau đó một ít đồ biến mất.', 'The boy stayed, but afterwards some things went missing.', { crew: { add: 1 }, items: { food: -2, cloth: -1 } })
      ], { need: { items: { food: 1 } } }),
      P('Lấy lại đồ và đuổi cậu ấy đi', 'Take the things back and drive him off', [O(1, 'Cậu bé chạy mất, tay vẫn ôm một mẩu bánh mà không ai nhận ra.', 'The boy ran off, still clutching a crust nobody had noticed.', { stats: { mo: -5 } })]),
      P('Bắt cậu ấy làm việc để đền', 'Make him work it off', [
        O(1, 'Cậu bé cõng củi một lúc lâu rồi chạy đi, mệt nhưng nhẹ nhõm.', 'The boy hauled wood for a long while and ran off, tired but relieved.', { items: { wood: [2, 3] } })
      ])
    ] });

  E({ id: 'p_rc_pilot', when: { crewMax: 4, minDay: 4, tag: ['crash', 'survey', 'research'] }, trait: 'builder',
    title: { vi: 'Phi công sống sót', en: 'The surviving pilot' },
    vi: 'Một người đàn ông tên {newcomer} nói anh ta cũng từng ở trên một chuyến bay như thế này. Anh ta là kỹ thuật viên của hãng và vẫn còn một túi dụng cụ.',
    en: 'A man named {newcomer} said he had been on a flight like this one. He was a maintenance technician and still had a bag of tools.',
    opts: [
      P('Nhập nhóm và chia dụng cụ', 'Join forces and share tools', [
        O(3, '{newcomer} mở túi: vài chiếc cờ lê, một cuộn dây đồng. Anh ta là {trait}.', '{newcomer} opened the bag: a few wrenches, a coil of copper wire. He was a {trait}.', { crew: { add: 1 }, items: { scrap: 2, wire: 1 } })
      ]),
      P('Đổi dụng cụ lấy thức ăn rồi chia tay', 'Swap tools for food and part ways', [
        O(2, 'Anh ta đồng ý. {Who} nhận một cái xà beng nhỏ và anh ta mang đi hai khẩu phần.', 'He agreed. {Who} got a small crowbar and he took two rations away.', { items: { food: -2, crowbar: 1 } })
      ], { need: { items: { food: 2 } } }),
      P('Chào rồi đi tiếp', 'Nod and go on', [O(1, 'Anh ta nhìn {who} đi khuất rồi quay lại việc của mình.', 'He watched {who} go and then returned to his work.', {})])
    ] });

  E({ id: 'p_rc_big_group', when: { crewMin: 4, minDay: 6 },
    title: { vi: 'Thêm một miệng ăn', en: 'One more mouth' },
    vi: 'Một người tên {newcomer} xin gia nhập. Nhóm đã khá đông và chỗ ngủ vốn đã chật. {crew} nhìn {who} và lắc đầu rất khẽ.',
    en: 'A person named {newcomer} asked to join. The group was already large and room to sleep was tight. {crew} glanced at {who} and shook their head slightly.',
    opts: [
      P('Nhận thêm người', 'Take them in anyway', [
        O(2, 'Nhóm thêm một người. Thức ăn trông ít đi thấy rõ, nhưng {newcomer} làm việc hăng: {trait}.', 'The group grew by one. Food looked thinner, but {newcomer} worked hard: {trait}.', { crew: { add: 1 }, items: { food: -1 } }),
        O(1, 'Một cuộc cãi vã nổ ra ngay trong bữa ăn. {newcomer} ở lại, nhưng không khí rất nặng.', 'An argument broke out over the first meal. {newcomer} stayed, but the mood was heavy.', { crew: { add: 1 }, stats: { mo: -8 } })
      ]),
      P('Cho một phần ăn rồi từ chối', 'Give a ration, but refuse', [O(1, 'Người lạ cầm phần thức ăn và đi. {crew} thở ra nhẹ nhõm.', 'The stranger took the ration and went. {crew} let out a breath.', { items: { food: -1 } })], { need: { items: { food: 1 } } }),
      P('Từ chối thẳng', 'Refuse flatly', [O(1, 'Người lạ quay lưng. Không ai nói gì suốt một lúc lâu.', 'The stranger turned away. No one spoke for a long while.', { stats: { mo: -4 } })])
    ] });

  /* ================= TRADERS ================= */

  E({ id: 'p_tr_scavenger', repeat: true, when: { act: ['explore'], minDay: 2 },
    title: { vi: 'Người nhặt đồ', en: 'A lone scavenger' },
    vi: 'Một người nhặt nhạnh đẩy xe đồ cũ đi qua. Anh ta không chào, chỉ vỗ vào mấy túi trên xe và chờ ra giá.',
    en: 'A scavenger pushed a cart of junk past. He did not greet {who}, only tapped the sacks and waited for a price.',
    opts: [
      P('Đổi thức ăn lấy dây và vải', 'Trade food for rope and cloth', [O(3, 'Hai bên đổi nhanh gọn: {who} nhận dây và vải, anh ta nhận thức ăn.', 'A quick fair swap: {who} got rope and cloth, he got food.', { items: { food: -2, rope: 1, cloth: 1 } })], { need: { items: { food: 2 } } }),
      P('Đổi vòng cổ lấy dao', 'Trade a trinket for a knife', [
        O(2, 'Anh ta xem kỹ món đồ trang sức rồi đưa một con dao tốt.', 'He examined the trinket closely and handed over a good knife.', { items: { trinket: -1, knife: 1 } }),
        O(1, 'Anh ta nhận đồ rồi đưa một con dao cùn, chẳng nói gì thêm.', 'He took it and gave a dull knife without another word.', { items: { trinket: -1, knife: 1 }, stats: { mo: -2 } })
      ], { need: { items: { trinket: 1 } } }),
      P('Chỉ ngắm đồ', 'Just browse', [O(1, 'Anh ta lắc đầu, đẩy xe đi tiếp.', 'He shook his head and pushed on.', {})])
    ] });

  E({ id: 'p_tr_fisherman', when: { loc: ['island', 'swamp'], tag: ['coast'], minDay: 2 },
    title: { vi: 'Ngư dân ven bờ', en: 'Coastal fisherman' },
    vi: 'Một chiếc xuồng nhỏ cập vào bãi. Người đàn ông trong xuồng có đầy cá và nhìn quanh trại như đang tính toán.',
    en: 'A small skiff pulled up on the beach. The man aboard had a full catch and looked around the camp as if doing sums.',
    opts: [
      P('Đổi thuốc lá lấy cá', 'Trade tobacco for fish', [
        O(3, 'Anh ta hít mùi thuốc lá rồi đưa cả một xâu cá.', 'He sniffed the tobacco and handed over a whole string of fish.', { items: { tobacco: -1, fish: [3, 5] } })
      ], { need: { items: { tobacco: 1 } } }),
      P('Đổi chai rượu lấy một bao đồ hộp', 'Trade liquor for a sack of cans', [O(2, 'Anh ta cười lần đầu, đưa cái bao đã buộc kín.', 'He smiled for the first time and handed over the tied sack.', { items: { liquor: -1, cannedfood: [2, 3] } })], { need: { items: { liquor: 1 } } }),
      P('Hỏi xin cá', 'Ask for fish', [
        O(1, 'Anh ta cho hai con rồi chèo đi.', 'He gave two and paddled off.', { items: { fish: 2 } }),
        O(1, 'Anh ta lắc đầu và đẩy xuồng ra.', 'He shook his head and pushed off.', { stats: { mo: -2 } })
      ])
    ] });

  E({ id: 'p_tr_caravan', when: { loc: ['desert', 'canyon', 'ruins'], minDay: 3, time: 'day' },
    title: { vi: 'Đoàn lạc đà', en: 'A passing caravan' },
    vi: 'Một đoàn người dắt lạc đà và một con la đi qua dưới nắng. Người dẫn đầu bày hàng lên một tấm vải trải xuống cát.',
    en: 'A line of people led camels and a mule through the heat. Their leader laid out his goods on a cloth on the sand.',
    opts: [
      P('Đổi trang sức lấy nước', 'Trade jewelry for water', [
        O(3, 'Ông ta cân đồ trang sức trên tay rồi đổ đầy ba chai nước.', 'He weighed the jewelry in his palm and filled three bottles.', { items: { jewelry: -1, water: 3 } })
      ], { need: { items: { jewelry: 1 } } }),
      P('Mặc cả đòi thêm', 'Haggle for more', [
        O(2, 'Sau một hồi mặc cả, ông ta thêm một ít thuốc. Cả hai bên đều có vẻ hài lòng.', 'After some haggling he added some medicine. Both sides looked pleased.', { items: { jewelry: -1, water: 3, medicine: 1 }, chain: [ch('p_ch_caravan_return', 4, 8, 0.7)] }),
        O(1, 'Ông ta cười rồi gấp tấm vải. Cuộc mặc cả đã làm ông ta mất kiên nhẫn.', 'He smiled and folded up the cloth. The haggling had cost him his patience.', {})
      ], { need: { items: { jewelry: 1 } } }),
      P('Đổi dao lấy nước', 'Trade a knife for water', [O(2, 'Ông ta thử lưỡi dao trên móng tay rồi gật đầu.', 'He tested the blade on his thumbnail and nodded.', { items: { knife: -1, water: 2 } })], { need: { items: { knife: 1 } } }),
      P('Chỉ hỏi đường', 'Only ask for directions', [O(1, 'Họ chỉ hướng có giếng, miễn phí.', 'They pointed toward a well, free of charge.', { items: { water: 1 } })])
    ] });

  E({ id: 'p_tr_hermit', when: { loc: ['ruins', 'desert', 'cave', 'canyon', 'snow'], minDay: 4 },
    title: { vi: 'Ẩn sĩ thị trấn ma', en: 'The ghost-town hermit' },
    vi: 'Trong một dãy nhà bỏ hoang, một ông già ngồi vá áo dưới mái hiên. Ông nói mình đã ở đây rất lâu và hỏi có gì để đổi lấy một tin đáng giá.',
    en: 'In a row of abandoned houses an old man sat mending a coat under an awning. He said he had been here a very long time and asked what would be traded for news worth hearing.',
    opts: [
      P('Đổi thuốc lá lấy tin tức', 'Trade tobacco for news', [
        O(3, 'Ông thì thầm về một kho cũ cách đây một ngày đường. Chỉ tin được chừng nửa.', 'He whispered about an old depot a day away. About half of it seemed believable.', { items: { tobacco: -1 }, chain: [ch('p_ch_rumour_true', 2, 5, 0.9)] })
      ], { need: { items: { tobacco: 1 } } }),
      P('Đổi chai rượu lấy một cuốn sách và đèn', 'Trade liquor for a book and a lantern', [
        O(2, 'Ông gật gù, bảo mang đèn đi, và đưa kèm cuốn sách mốc.', 'He nodded, told {who} to take the lantern, and added a musty book.', { items: { liquor: -1, lantern: 1, book: 1 } })
      ], { need: { items: { liquor: 1 } } }),
      P('Ngồi nghe chuyện ông', 'Sit and listen to him', [
        O(2, '{Who} ngồi hàng giờ. Chuyện của ông vô ích nhưng làm {who} bớt cô độc.', '{Who} sat for hours. The tales were useless but {who} felt less alone.', { stats: { mo: 8, en: -3 } }),
        O(1, 'Ông ngủ gục giữa câu. {Who} lặng lẽ rời đi.', 'He nodded off mid-sentence. {Who} left quietly.', { stats: { mo: 3 } })
      ])
    ] });

  E({ id: 'p_tr_signal_peddler', when: { minDay: 5 },
    title: { vi: 'Người bán đồ báo hiệu', en: 'The signal peddler' },
    vi: 'Một người đàn ông đeo ba lô nặng đi tới, nói anh ta có pháo sáng và gương phản chiếu. Anh ta bảo ai cũng cần được cứu.',
    en: 'A man with a heavy pack walked up and said he had flares and signal mirrors. He said everybody needed rescuing.',
    opts: [
      P('Đổi đồ hộp lấy pháo sáng', 'Trade cans for a flare', [
        O(2, 'Anh ta đưa một quả pháo sáng còn nguyên và kiểm lại số hộp.', 'He handed over an intact flare and checked the cans.', { items: { cannedfood: -2, flare: 1 } }),
        O(1, 'Quả pháo sáng bị ẩm, không biết còn chạy hay không.', 'The flare was damp and might not work.', { items: { cannedfood: -2, flare: 1 }, stats: { mo: -3 } })
      ], { need: { items: { cannedfood: 2 } } }),
      P('Đổi phế liệu lấy gương', 'Trade scrap for a mirror', [O(2, 'Anh ta lục đống phế liệu rồi đưa một cái gương nhỏ.', 'He sorted through the scrap and gave a small mirror.', { items: { scrap: -3, signalmirror: 1 } })], { need: { items: { scrap: 3 } } }),
      P('Đổi bản đồ lấy pin', 'Trade a map for batteries', [O(2, 'Anh ta xem tấm bản đồ và đổi lấy mấy cục pin.', 'He studied the map and swapped it for batteries.', { items: { map: -1, battery: 2 } })], { need: { items: { map: 1 } } }),
      P('Từ chối', 'Decline', [O(1, 'Anh ta nhún vai và đi tiếp.', 'He shrugged and went on.', {})])
    ] });

  E({ id: 'p_tr_cheat', when: { minDay: 3 },
    title: { vi: 'Món hàng đẹp quá', en: 'A deal too good' },
    vi: 'Một người lạ nháy mắt, đề nghị đổi một hộp đồ hộp bóng loáng lấy chiếc áo khoác. Hộp quá đẹp, nhìn qua đã thấy khả nghi.',
    en: 'A stranger winked and offered a shiny crate of canned goods for a coat. The crate looked too good, and something about it was off.',
    opts: [
      P('Nhận lời', 'Take the deal', [
        O(2, 'Hộp đầy thật. {Who} đổi áo và nhận ba hộp đồ ăn.', 'The crate was full. {Who} traded the coat and got three cans.', { items: { cloth: -1, cannedfood: 3 } }),
        O(2, 'Chỉ có lớp trên là đồ hộp. Bên dưới toàn đá.', 'Only the top layer was cans. Underneath was nothing but stone.', { items: { cloth: -1, cannedfood: 1 }, stats: { mo: -5 } })
      ], { need: { items: { cloth: 1 } } }),
      P('Mở hộp kiểm tra trước', 'Open the crate first', [
        O(2, '{Who} kiểm tra: hộp đúng như lời nói, và hai bên đổi công bằng.', '{Who} checked: the crate was as claimed, and the trade was fair.', { items: { cloth: -1, cannedfood: 3 } }),
        O(1, 'Người lạ thấy hộp bị mở thì bỏ chạy, để lại cả hộp lẫn đá bên trong.', 'The stranger bolted when the crate was opened, leaving the crate and the stones inside.', { items: { cannedfood: 1 } })
      ]),
      P('Không đổi', 'No trade', [O(1, 'Người lạ nhún vai và biến mất giữa các lùm cây.', 'The stranger shrugged and vanished into the bushes.', {})])
    ] });

  E({ id: 'p_tr_medicine_man', when: { minDay: 4, lowHp: 60 },
    title: { vi: 'Thầy lang', en: 'The travelling healer' },
    vi: 'Một người mang túi lá và chai nhỏ đi dọc lối mòn, thấy {who} thì dừng lại. Ông nhìn vết thương và nói có thể giúp, nếu được trả công.',
    en: 'A man carrying a satchel of leaves and small bottles walked the trail and stopped when he saw {who}. He looked at the injuries and said he could help, for a price.',
    opts: [
      P('Trả bằng thức ăn', 'Pay with food', [
        O(3, 'Ông đắp lá, băng lại và để thêm một nắm thảo dược.', 'He packed leaves on the wound, wrapped it and left a handful of herbs.', { items: { food: -2, herbs: 2 }, stats: { hp: 15 } })
      ], { need: { items: { food: 2 } } }),
      P('Trả bằng vải và dây', 'Pay with cloth and rope', [O(2, 'Ông chấp nhận món trả công và làm việc cẩn thận.', 'He accepted the payment and worked carefully.', { items: { cloth: -1, rope: -1, herbs: 1 }, stats: { hp: 12 } })], { need: { items: { cloth: 1, rope: 1 } } }),
      P('Nói không có gì để trả', 'Say there is nothing to pay with', [
        O(2, 'Ông thở dài, vẫn đắp một ít lá rồi đi, không lấy gì.', 'He sighed, still packed a few leaves on the wound and went, taking nothing.', { stats: { hp: 6 } }),
        O(1, 'Ông lắc đầu và đi tiếp.', 'He shook his head and walked on.', {})
      ])
    ] });

  E({ id: 'p_tr_barter_fuel', when: { minDay: 4 },
    title: { vi: 'Người bán nhiên liệu', en: 'The fuel seller' },
    vi: 'Một người đàn ông ngồi cạnh hai can nhiên liệu gỉ sét. Anh ta cần thứ gì ăn được hơn là cần tiền.',
    en: 'A man sat beside two rusty fuel cans. He needed something edible more than he needed money.',
    opts: [
      P('Đổi thức ăn lấy nhiên liệu', 'Trade food for fuel', [
        O(3, 'Anh ta đẩy một can về phía trước rồi chộp lấy thức ăn.', 'He pushed one can forward and snatched the food.', { items: { food: -3, fuel: 1 } })
      ], { need: { items: { food: 3 } } }),
      P('Đổi thịt lấy nhiên liệu', 'Trade meat for fuel', [O(2, 'Anh ta ngửi miếng thịt rồi đồng ý ngay.', 'He sniffed the meat and agreed at once.', { items: { meat: -1, fuel: 1 } })], { need: { items: { meat: 1 } } }),
      P('Từ chối', 'Decline', [O(1, 'Lúc này không cần nhiên liệu. Anh ta quay lại ngồi im.', 'Fuel was not needed right now. He went back to sitting still.', {})])
    ] });

  E({ id: 'p_tr_swindler', when: { minDay: 5 },
    title: { vi: 'Ông bán thuốc rong', en: 'The snake-oil seller' },
    vi: 'Một người bán rong giơ ra những lọ nhỏ có nhãn viết tay, thề rằng đó là thuốc kháng sinh. Giọng ông ta trơn tru quá mức.',
    en: 'A peddler held up small vials with handwritten labels and swore they were antibiotics. His voice was far too smooth.',
    opts: [
      P('Đổi thuốc lá lấy một lọ', 'Trade tobacco for a vial', [
        O(1, 'Lọ thuốc có thật và giúp ích nhiều.', 'The vial was real and a great help.', { items: { tobacco: -1, antibiotics: 1 } }),
        O(2, 'Lọ đựng nước đường. {Who} nhận ra khi đã quá muộn.', 'The vial was sugar water. {Who} realised too late.', { items: { tobacco: -1 }, stats: { mo: -5 } })
      ], { need: { items: { tobacco: 1 } }, risk: true, hint: { vi: 'có thể là hàng giả', en: 'could be a fake' } }),
      P('Bắt ông ta uống thử trước', 'Make him drink one first', [
        O(2, 'Ông ta tái mặt và cất lọ vào túi. Rõ ràng là hàng giả, và ông ta chuồn đi nhanh.', 'He went pale and pocketed the vial. Clearly a fake, and he slipped away fast.', {}),
        O(1, 'Ông ta uống một ngụm không chớp mắt. Có lẽ là thật, và {who} đổi lấy một lọ.', 'He drank without blinking. Perhaps it was real, and {who} traded for one.', { items: { food: -1, antibiotics: 1 } })
      ]),
      P('Xua tay đi tiếp', 'Wave him off', [O(1, 'Ông ta xếp lọ vào túi và tìm người khác.', 'He packed up the vials and looked for someone else.', {})])
    ] });

  E({ id: 'p_tr_book_collector', when: { minDay: 3 },
    title: { vi: 'Người mê sách', en: 'The book lover' },
    vi: 'Một thanh niên đeo kính nứt, cầm cuốn sách ướt, hỏi có gì để đọc không. Anh ta sẵn sàng trả bằng những thứ nặng hơn chữ.',
    en: 'A young man with cracked glasses, holding a damp book, asked whether there was anything to read. He would pay with things heavier than words.',
    opts: [
      P('Đổi sách lấy thức ăn', 'Trade a book for food', [O(3, 'Anh ta ôm cuốn sách như ôm một đứa trẻ rồi đưa hai phần ăn.', 'He cradled the book like a child and handed over two rations.', { items: { book: -1, food: 2 } })], { need: { items: { book: 1 } } }),
      P('Đổi ảnh cũ lấy một cái la bàn', 'Trade an old photo for a compass', [O(2, 'Anh ta nhìn tấm ảnh rất lâu rồi đưa chiếc la bàn của mình.', 'He looked at the photo a long time and then handed over his compass.', { items: { photo: -1, compass: 1 } })], { need: { items: { photo: 1 } } }),
      P('Chúc anh ta may mắn', 'Wish him luck', [O(1, 'Anh ta nói cảm ơn và đi tiếp, vừa đi vừa lật những trang ướt.', 'He thanked {who} and went on, reading by turning the damp pages.', {})])
    ] });

  /* ================= THREATS ================= */

  E({ id: 'p_th_raiders', when: { minDay: 5, crewMax: 6, time: 'night' },
    title: { vi: 'Toán cướp', en: 'Raiders' },
    vi: 'Ba người vác gậy bước ra từ bóng tối, tiến vào trại. Kẻ đi đầu cười và đòi {who} bỏ lương thực xuống.',
    en: 'Three men with clubs came out of the dark and walked into camp. The one in front grinned and told {who} to put the food down.',
    opts: [
      P('Chống trả', 'Fight back', [
        O(2, '{Who} đẩy lui được chúng, nhưng không thoát khỏi vài vết bầm.', '{Who} drove them off but not without a few bruises.', { attack: true, stats: { hp: -12 } }),
        O(1, 'Một cú đánh vào đầu khiến {who} gục xuống, chúng lấy gì mang được rồi đi.', 'A blow to the head dropped {who}, and they took what they could carry.', { attack: true, stats: { hp: -22 }, items: { food: -3, water: -2 } })
      ], { risk: true, need: { weapon: 1 }, hint: { vi: 'có vũ khí giúp nhiều', en: 'a weapon helps a lot' } }),
      P('Đưa đồ ăn để chúng đi', 'Hand over food to make them go', [O(2, 'Chúng cầm lấy đồ ăn và bỏ đi, chẳng thèm cảm ơn.', 'They took the food and left without a word of thanks.', { items: { food: -3, water: -1 }, stats: { mo: -6 } })]),
      P('Giả vờ có người ở sau lưng', 'Bluff that others are behind you', [
        O(2, 'Chúng ngập ngừng nhìn quanh, nghe tiếng gọi giả rồi rút lui.', 'They hesitated, looked around, heard the fake call and withdrew.', { stats: { mo: 3 } }),
        O(1, 'Chúng nhận ra cái bẫy ngay. Cú đánh đầu tiên khiến {who} ngã nhào.', 'They saw through it at once. The first blow knocked {who} flat.', { attack: true, stats: { hp: -16 }, items: { food: -2 } })
      ], { need: { crewMin: 1 } }),
      P('Chạy vào rừng', 'Run into the woods', [O(1, '{Who} chạy thoát nhưng bỏ lại phần lớn đồ đạc trong trại.', '{Who} escaped, leaving most of the camp behind.', { items: { food: -2, wood: -2 }, stats: { en: -10 } })])
    ] });

  E({ id: 'p_th_thief_night', when: { minDay: 3, time: 'night' },
    title: { vi: 'Kẻ trộm trong đêm', en: 'A thief in the night' },
    vi: '{Who} tỉnh dậy vì tiếng sột soạt bên ngoài. Một bóng người đang lần tay vào túi lương thực.',
    en: '{Who} woke to rustling outside. A shape was feeling its way into the food bag.',
    opts: [
      P('Lao ra bắt', 'Rush him', [
        O(2, '{Who} tóm được cổ áo hắn. Hắn quăng túi xuống, vùng ra và chạy.', '{Who} caught his collar. He threw the bag down, wrenched free and ran.', { stats: { en: -6 }, chain: [ch('p_ch_thief_returns', 3, 6, 0.8)] }),
        O(1, 'Hắn chống trả bằng một viên đá rồi biến mất cùng một phần lương thực.', 'He fought back with a rock and disappeared with some of the food.', { attack: true, stats: { hp: -10 }, items: { food: -2 }, chain: [ch('p_ch_thief_returns', 3, 6, 0.8)] })
      ]),
      P('Hét lên để dọa', 'Shout to scare him off', [
        O(2, 'Tiếng hét khiến hắn bỏ chạy, để lại một cái túi nhỏ.', 'The shout sent him running, and he dropped a small bag.', { items: { cloth: 1 } }),
        O(1, 'Hắn chạy kịp với một nắm đồ ăn.', 'He bolted in time with a handful of food.', { items: { food: -1 } })
      ]),
      P('Rình rồi dùng dao', 'Wait and take him with a blade', [
        O(2, '{Who} kề dao vào hắn. Hắn khóc xin tha và bỏ lại tất cả, kể cả con dao của hắn.', '{Who} put a blade to him. He wept for mercy and dropped everything, including his own knife.', { items: { knife: 1 } }),
        O(1, 'Hắn nhanh hơn dự tính và rạch vào tay {who} trước khi biến mất.', 'He was faster than expected and slashed {whose} arm before vanishing.', { attack: true, stats: { hp: -12 } })
      ], { need: { weapon: 1 } })
    ] });

  E({ id: 'p_th_hungry_animal', when: { act: ['food', 'explore'], minDay: 2, loc: ['jungle', 'snow', 'canyon', 'swamp', 'cave'] },
    slots: { beast: [{ vi: 'một con lợn rừng', en: 'a wild boar' }, { vi: 'một con linh cẩu', en: 'a hyena' }, { vi: 'một con sói gầy', en: 'a gaunt wolf' }] },
    title: { vi: 'Thú đói', en: 'The hungry animal' },
    vi: 'Mùi thức ăn đã dẫn {beast} đến gần {who}. Nó không chạy khi thấy người.',
    en: 'The smell of food had drawn {beast} close to {who}. It did not run when it saw a person.',
    opts: [
      P('Đứng và đuổi nó đi', 'Stand and drive it off', [
        O(2, '{Who} vung gậy, hét lớn. Nó lùi lại, rồi quay đầu chạy.', '{Who} swung a branch and shouted. It backed up, then turned and ran.', { stats: { en: -6 } }),
        O(1, 'Nó lao tới và cắn vào chân {who} trước khi bỏ chạy.', 'It lunged and bit {whose} leg before fleeing.', { attack: true, stats: { hp: -14 } })
      ], { risk: true }),
      P('Ném thức ăn cho nó', 'Throw it some food', [O(2, 'Nó nuốt miếng ăn rồi kéo đi khuất.', 'It gulped the food and dragged off out of sight.', { items: { food: -2 } })], { need: { items: { food: 2 } } }),
      P('Dùng giáo hoặc cung', 'Use a spear or bow', [
        O(2, 'Một cú đâm chuẩn xác. Nó ngã xuống, và có thêm thịt.', 'One clean strike. It fell, and there was meat.', { items: { meat: [2, 3] }, stats: { mo: 4 } }),
        O(1, 'Cú đâm lệch, con vật hoảng lên và cào {who} trước khi chạy.', 'The thrust went wide, the animal panicked and raked {who} before running.', { attack: true, stats: { hp: -12 } })
      ], { need: { anyOf: ['spear', 'bow', 'pistol'] } })
    ] });

  E({ id: 'p_th_standoff', when: { minDay: 6 },
    title: { vi: 'Cuộc đối đầu ở suối', en: 'Standoff at the spring' },
    vi: 'Một nhóm nhỏ đã chiếm nguồn nước vẫn dùng. Họ không nổ súng, chỉ đứng thành hàng nhìn {who} đến.',
    en: 'A small group had taken the spring that had been in use. They did not fire a shot, only stood in a line and watched {who} arrive.',
    opts: [
      P('Rút vũ khí để thương lượng', 'Show a weapon and bargain', [
        O(2, 'Họ thấy vũ khí và đồng ý chia nước, mỗi bên một nửa.', 'They saw the weapon and agreed to share, half each.', { items: { water: [2, 3] } }),
        O(1, 'Họ cũng có vũ khí. Một người bắn cảnh cáo, và {who} lùi lại tay trắng.', 'They had weapons too. One fired a warning shot and {who} retreated empty-handed.', { stats: { mo: -6 } })
      ], { need: { weapon: 2 }, risk: true }),
      P('Đổi đồ lấy quyền lấy nước', 'Offer goods for access', [
        O(3, 'Họ nhận đồ và cho đổ đầy mấy chai.', 'They accepted the goods and let a few bottles be filled.', { items: { cloth: -1, water: 3 } })
      ], { need: { items: { cloth: 1 } } }),
      P('Quay đi tìm nguồn khác', 'Walk away and look elsewhere', [O(1, '{Who} lặng lẽ rút lui, mất rất nhiều thời gian để tìm nước ở nơi khác.', '{Who} backed away quietly, spending a long time finding water elsewhere.', { stats: { en: -10 } })])
    ] });

  E({ id: 'p_th_ambush_trail', when: { act: ['explore'], minDay: 4 },
    title: { vi: 'Phục kích trên đường mòn', en: 'Ambush on the trail' },
    vi: 'Một sợi dây căng ngang đường vấp vào chân {who}. Từ trong bụi có tiếng cười thấp và một cái bóng nhô ra.',
    en: 'A wire strung across the path caught {whose} ankle. From the bushes came a low laugh and a shape stepped out.',
    opts: [
      P('Rút dao hoặc vũ khí ra', 'Draw a blade or weapon', [
        O(2, 'Hắn thấy lưỡi dao thì lùi vào bóng tối, không dám đi theo.', 'He saw the blade and backed into the shadows, not daring to follow.', {}),
        O(1, 'Một cú vung nhanh chạm vào tay {who} trước khi hắn bỏ chạy.', 'A quick swing grazed {whose} arm before he fled.', { attack: true, stats: { hp: -9 } })
      ], { need: { anyOf: ['knife', 'machete', 'crowbar', 'spear'] } }),
      P('Chịu mất một ít đồ', 'Hand over a few things', [O(2, 'Hắn lục túi, chọn vài món rồi lùi đi.', 'He rifled the pack, took a few things and withdrew.', { items: { scrap: -2, cloth: -1 }, stats: { mo: -4 } })]),
      P('Giật chân ra và chạy', 'Kick free and run', [
        O(1, '{Who} giật chân ra và chạy một mạch về trại.', '{Who} yanked free and ran all the way to camp.', { stats: { en: -12 } }),
        O(1, '{Who} ngã sấp xuống đất, chân bị rách.', '{Who} fell flat, leg torn.', { stats: { hp: -11 } })
      ])
    ] });

  E({ id: 'p_th_bandits_wall', when: { minDay: 8, crewMin: 1, time: 'night' },
    title: { vi: 'Tiếng đập cửa', en: 'Pounding at the barrier' },
    vi: 'Trong bóng tối có tiếng đập vào hàng rào, và giọng một người đàn ông gọi tên {crew} như thể biết rõ người này. Họ đòi gặp người đứng đầu.',
    en: 'In the dark someone pounded on the barrier and a man called out for {crew} by name as though he knew them well. He demanded to speak to whoever was in charge.',
    opts: [
      P('Ra nói chuyện, có {crew} bên cạnh', 'Go out and talk with {crew} beside you', [
        O(2, 'Hóa ra họ chỉ muốn một chỗ trú qua đêm. Sau một hồi, họ rời đi mà không xảy ra chuyện gì.', 'They only wanted a place to shelter for the night. After a while they left without incident.', { stats: { mo: 3 } }),
        O(1, 'Đó là một người quen cũ của {crew}, đến đòi nợ. Cuộc nói chuyện kết thúc bằng một cú đấm.', 'He was an old acquaintance of {crew}, come to collect a debt. The talk ended with a punch.', { crew: { hurt: 15 }, attack: true, stats: { hp: -6 } })
      ]),
      P('Chặn cổng, không mở', 'Keep the gate shut', [
        O(2, 'Tiếng đập kéo dài một lúc rồi tắt hẳn. Không ai ngủ yên sau đó.', 'The pounding went on a while and then stopped. Nobody slept soundly after that.', { stats: { mo: -4, en: -6 } })
      ], { need: { camp: { palisade: 1 } } }),
      P('Hé cửa đưa ít thức ăn', 'Slip a little food through', [O(1, 'Họ cầm đồ rồi đi, ném lại một câu cảnh cáo.', 'They took the food and went, tossing back a warning.', { items: { food: -2 }, stats: { mo: -3 } })], { need: { items: { food: 2 } } })
    ] });

  E({ id: 'p_th_poacher', when: { act: ['food'], minDay: 3 },
    title: { vi: 'Kẻ săn trộm bẫy', en: 'The trap robber' },
    vi: 'Các bẫy bị tháo, con mồi biến mất, nhưng {who} thấy dấu chân mới bên cạnh và một chiếc nón rơi.',
    en: 'The traps had been sprung and emptied, but {who} found fresh tracks beside them and a dropped hat.',
    opts: [
      P('Lần theo dấu chân', 'Follow the tracks', [
        O(2, '{Who} tìm ra kẻ đó, đang ngồi gặm miếng thịt đã lấy. Hắn ném lại phần còn lại rồi chạy.', '{Who} found the thief gnawing on the stolen meat. He threw the rest back and ran.', { items: { meat: 1 }, stats: { en: -6 } }),
        O(1, 'Dấu chân dẫn đến một bờ vực. {Who} mất nhiều thời gian mà chẳng được gì.', 'The tracks ended at a drop. {Who} wasted a lot of time and gained nothing.', { stats: { en: -12 } })
      ]),
      P('Đặt lại bẫy giăng dây', 'Reset with trip-lines', [O(2, '{Who} đặt lại bẫy kèm dây, tốn chút vật liệu nhưng yên tâm hơn.', '{Who} reset the traps with trip-lines, costing some materials but easing the mind.', { items: { rope: -1, fiber: -1 }, stats: { mo: 3 } })], { need: { items: { rope: 1 } } }),
      P('Bỏ qua chuyện này', 'Let it go', [O(1, '{Who} nén cơn giận và sửa lại các bẫy.', '{Who} swallowed the anger and repaired the traps.', { stats: { mo: -3 } })])
    ] });

  E({ id: 'p_th_wounded_raider', when: { minDay: 6, crewMin: 1, trait: 'guard' },
    title: { vi: 'Kẻ cướp bị thương', en: 'The wounded raider' },
    vi: 'Một kẻ bị thương nằm gần trại, rõ ràng đã đến để cướp rồi bị bỏ lại. {crew} nhìn {who}, chờ quyết định.',
    en: 'A wounded man lay near camp, clearly one who had come to rob and been left behind. {crew} looked at {who}, waiting for a decision.',
    opts: [
      P('Băng bó rồi thả đi', 'Bandage him and let him go', [
        O(2, 'Hắn nhìn {who} một lúc rồi đi khập khiễng. Có thể hắn sẽ nhớ chuyện này.', 'He looked at {who} a while and limped off. He might remember this.', { items: { bandage: -1 }, stats: { mo: 3 } })
      ], { need: { items: { bandage: 1 } } }),
      P('Tước vũ khí rồi đuổi đi', 'Disarm him and drive him out', [O(2, 'Hắn mất con dao và chửi rủa suốt đường đi.', 'He lost his knife and cursed all the way out.', { items: { knife: 1 }, stats: { mo: -2 } })]),
      P('Để mặc hắn', 'Leave him', [O(1, '{Who} quay vào trại. Khi nhìn lại, chỗ đó đã trống.', '{Who} turned back into camp. When {who} looked again, the spot was empty.', { stats: { mo: -5 } })])
    ] });

  E({ id: 'p_th_sea_pirates', when: { loc: ['island', 'swamp'], tag: ['coast'], minDay: 5, time: 'night' },
    title: { vi: 'Thuyền lạ cập bờ', en: 'A strange boat comes ashore' },
    vi: 'Một chiếc thuyền không cờ cập bãi trong bóng tối. Bốn người bước xuống, nhìn trại rồi nhìn nhau.',
    en: 'A boat with no flag grounded on the beach in the dark. Four men stepped out, looked at the camp, then at each other.',
    opts: [
      P('Dùng súng giữ họ lại', 'Hold them off with a gun', [
        O(3, 'Thấy nòng súng, họ giơ tay lùi ra thuyền, không ai hé một lời.', 'Seeing the barrel they raised their hands and backed off to the boat, saying nothing.', { stats: { mo: 5 } })
      ], { need: { items: { pistol: 1 } } }),
      P('Mời họ chia sẻ lửa và nghe chuyện', 'Offer them the fire and hear their story', [
        O(2, 'Họ hóa ra chỉ là những người đi lạc. Họ để lại ít cá và rời đi trước khi trời sáng.', 'They turned out to be lost travellers. They left some fish and went before morning.', { items: { fish: 2 }, stats: { mo: 4 } }),
        O(1, 'Họ lấy trộm vài thứ khi cả trại đã ngủ.', 'They stole a few things once the camp was asleep.', { items: { food: -2, rope: -1 }, stats: { mo: -5 } })
      ]),
      P('Trốn vào rừng cho đến khi họ đi', 'Hide in the woods until they leave', [O(1, '{Who} chờ mấy tiếng. Khi họ đi, trại vẫn đứng nguyên, thiếu vài thứ.', '{Who} waited a few hours. When they left the camp still stood, a few things missing.', { items: { food: -1 }, stats: { mo: -3 } })])
    ] });

  /* ================= CREW EVENTS ================= */


  E({ id: 'p_cr_fever', when: { crewMin: 1, minDay: 4, time: 'night' },
    title: { vi: 'Cơn sốt', en: 'Fever' },
    vi: '{Who} thức dậy giữa đêm và thấy {crew} run lên, trán nóng hầm hập, miệng lẩm bẩm tên một người không có ở đây.',
    en: '{Who} woke in the night to find {crew} shivering, forehead burning, muttering the name of someone not there.',
    opts: [
      P('Dùng thuốc', 'Use medicine', [
        O(3, 'Thuốc có tác dụng. Đến sáng cơn sốt hạ, {crew} mở mắt.', 'The medicine worked. By morning the fever broke and {crew} opened their eyes.', { items: { medicine: -1 }, crew: { heal: 25 } })
      ], { need: { items: { medicine: 1 } } }),
      P('Chườm khăn ướt suốt đêm', 'Cool them with wet cloths all night', [
        O(2, '{Who} thức đến sáng. Cơn sốt giảm, nhưng {who} kiệt sức.', '{Who} stayed up until morning. The fever eased, but {who} was spent.', { items: { water: -1, cloth: -1 }, crew: { heal: 10 }, stats: { en: -15 } }),
        O(1, 'Cơn sốt không giảm, {crew} yếu đi trông thấy.', 'The fever did not break and {crew} visibly weakened.', { items: { water: -1 }, crew: { hurt: 15 }, stats: { en: -10 } })
      ], { need: { items: { water: 1 } } }),
      P('Chờ xem', 'Wait and see', [
        O(1, 'Sáng ra {crew} đã đỡ nhưng còn rất yếu.', 'By morning {crew} was better but very weak.', { crew: { hurt: 8 } }),
        O(1, 'Cơn sốt qua đi, {crew} mệt nhoài nhưng đứng dậy được.', 'The fever passed, and {crew} was drained but could get up.', {})
      ])
    ] });

  E({ id: 'p_cr_ration_quarrel', when: { crewMin: 1, minDay: 4 },
    title: { vi: 'Cãi nhau chuyện khẩu phần', en: 'Quarrel over rations' },
    vi: '{crew} nói phần của mình nhỏ hơn mọi người, và khuôn mặt tức giận ấy cho thấy đây không phải lần đầu. {Who} phải phân xử.',
    en: '{crew} said their portion was smaller than everyone else\'s, and the angry face said this was not the first time. {Who} had to rule on it.',
    opts: [
      P('Chia lại cho công bằng', 'Re-divide everything evenly', [
        O(2, '{Who} cân từng phần cho cả nhóm. Mọi người im lặng, nhưng không ai phàn nàn nữa.', '{Who} weighed out each portion for everyone. People went quiet, but no one complained again.', { stats: { mo: 5 } })
      ]),
      P('Cho thêm một phần để xoa dịu', 'Give an extra portion to soothe', [O(2, '{crew} nhận phần thêm và nguôi dần, dù những người khác nhìn theo.', '{crew} accepted the extra and calmed, though the others watched.', { items: { food: -1 }, stats: { mo: 2 } })], { need: { items: { food: 1 } } }),
      P('Bảo họ im đi', 'Tell them to be quiet', [
        O(1, '{crew} im lặng, nhưng ánh mắt cho thấy chuyện chưa xong.', '{crew} fell silent but the look said it was not over.', { stats: { mo: -7 }, crew: { hurt: 5 } }),
        O(1, 'Mọi người tránh nhìn nhau. Sau đó có tiếng cãi vã khẽ bên ngoài lều.', 'Everyone avoided each other\'s eyes. Afterwards there was a muttered argument outside the tent.', { stats: { mo: -5 } })
      ])
    ] });

  E({ id: 'p_cr_confession', when: { crewMin: 1, minDay: 5, time: 'night' },
    title: { vi: 'Lời thú nhận', en: 'A confession' },
    vi: 'Bên đống lửa, {crew} nói với {who} rằng mình đã giấu một khẩu phần từ nhiều ngày trước, và bây giờ thấy xấu hổ.',
    en: 'By the fire {crew} admitted to {who} that they had hidden a ration some days ago and were now ashamed.',
    opts: [
      P('Tha thứ và nhận lại phần ăn', 'Forgive them and take the ration back', [O(3, '{crew} trả lại phần ăn, mắt đỏ hoe. Cả nhóm như nhẹ hẳn đi.', '{crew} returned the ration, eyes red. The group seemed lighter.', { items: { food: 1 }, stats: { mo: 6 } })]),
      P('Bắt họ chịu bớt phần ăn vài hôm', 'Cut their portion for a few days', [O(2, 'Họ nhận án phạt không phản đối. Mọi người thấy công bằng, nhưng không ai vui.', 'They accepted it without protest. Everyone found it fair but nobody was happy.', { items: { food: 1 }, stats: { mo: -2 }, crew: { hurt: 5 } })]),
      P('Nói đừng nhắc nữa', 'Say it is not to be spoken of again', [O(1, 'Chuyện được chôn đi. Có người trong nhóm không quên.', 'The matter was buried. Someone in the group did not forget.', { stats: { mo: 1 } })])
    ] });

  E({ id: 'p_cr_sacrifice', when: { crewMin: 1, minDay: 6 },
    title: { vi: 'Phần của tôi', en: 'Give my share' },
    vi: 'Nước đã cạn và {who} đang ho khan. {crew} lặng lẽ đẩy phần nước của mình về phía {who}.',
    en: 'The water was low and {who} was coughing dry. {crew} quietly pushed their own share toward {who}.',
    opts: [
      P('Nhận và cảm ơn', 'Accept and say thanks', [O(2, '{Who} uống, cổ họng dịu hẳn. {crew} mỉm cười yếu ớt.', '{Who} drank and the throat eased. {crew} smiled weakly.', { stats: { hp: 6, mo: 2 }, crew: { hurt: 8 } })]),
      P('Từ chối, chia đôi', 'Refuse and split it', [O(2, 'Cả hai uống một nửa. Chẳng ai khỏe lên nhưng cả hai vững hơn.', 'They each drank half. Neither was revived but both were steadier.', { stats: { mo: 5 } })], { need: { items: { water: 1 } } }),
      P('Từ chối và dùng nước dự trữ', 'Refuse and use a reserve', [O(2, '{Who} mở chai dự trữ riêng. {crew} nhìn, có vẻ vừa giận vừa biết ơn.', '{Who} opened a reserve bottle. {crew} looked on, both angry and grateful.', { items: { water: -2 }, stats: { mo: 3 } })], { need: { items: { water: 2 } } })
    ] });

  E({ id: 'p_cr_sneak_food', when: { crewMin: 1, minDay: 4, time: 'night' },
    title: { vi: 'Ăn vụng', en: 'Sneaking food' },
    vi: '{Who} thấy {crew} lén bẻ đôi một miếng thức ăn trong bóng tối và nhai vội vàng.',
    en: '{Who} saw {crew} secretly breaking off a piece of food in the dark and chewing it quickly.',
    opts: [
      P('Gọi họ ra nói riêng', 'Call them aside to talk', [
        O(2, '{crew} thú nhận là đói quá không chịu nổi. Hai bên thống nhất chia khẩu phần minh bạch hơn.', '{crew} admitted the hunger was too much. They agreed to divide the portions more openly.', { stats: { mo: 3 } }),
        O(1, '{crew} chối. Cuộc nói chuyện đi vào ngõ cụt và cả hai nhìn nhau lạnh nhạt.', '{crew} denied it. The talk went nowhere and they eyed each other coldly.', { stats: { mo: -5 } })
      ]),
      P('Cho thêm một miếng, giả vờ không thấy', 'Slip them more and pretend not to see', [O(2, '{Who} đặt thêm một miếng cạnh họ. Sau đó {crew} nhìn {who} rất lâu.', '{Who} left an extra piece beside them. Afterwards {crew} looked at {who} for a long time.', { items: { food: -1 }, stats: { mo: 3 } })], { need: { items: { food: 1 } } }),
      P('Phạt công khai trước nhóm', 'Punish them in front of the group', [O(1, 'Cả nhóm im bặt. Không ai ăn vụng nữa, nhưng cũng không ai cười nữa.', 'The group went silent. No one sneaked food again, but no one laughed either.', { stats: { mo: -8 }, crew: { hurt: 8 } })])
    ] });

  E({ id: 'p_cr_wants_leave', when: { crewMin: 1, minDay: 6 },
    title: { vi: 'Muốn ra đi', en: 'Wanting to leave' },
    vi: '{crew} đã gói đồ. Họ nói muốn thử đi dọc bờ tìm người khác, và không muốn nghe ai khuyên can.',
    en: '{crew} had packed. They said they wanted to try walking the shore to find others, and did not want to be talked out of it.',
    opts: [
      P('Để họ đi, cho ít đồ ăn', 'Let them go with some food', [O(2, '{Who} chào từ biệt. {crew} đi khuất sau những tảng đá, mang theo phần lương.', '{Who} said goodbye. {crew} disappeared behind the rocks with a ration.', { items: { food: -2 }, crew: { lose: 1 }, stats: { mo: -8 } })], { need: { items: { food: 2 } } }),
      P('Thuyết phục họ ở lại', 'Talk them into staying', [
        O(2, 'Sau một cuộc trò chuyện dài, {crew} gỡ túi xuống. Cả hai đều nhẹ lòng.', 'After a long talk {crew} set the pack down. Both felt lighter.', { stats: { mo: 5 } }),
        O(1, '{crew} nghe hết nhưng vẫn ra đi ngay sau đó.', '{crew} heard it all out but left soon afterwards anyway.', { crew: { lose: 1 }, stats: { mo: -10 } })
      ]),
      P('Nói nếu đi thì đi tay không', 'Say if they go, they go empty-handed', [O(1, '{crew} nhìn {who} hồi lâu rồi bước đi không nói gì. Tiếng chân xa dần.', '{crew} looked at {who} a long while and walked away without a word. The steps faded.', { crew: { lose: 1 }, stats: { mo: -12 } })])
    ] });

  E({ id: 'p_cr_birthday', when: { crewMin: 1, minDay: 5 },
    title: { vi: 'Ngày sinh nhật', en: 'A remembered birthday' },
    vi: '{crew} lặng lẽ nói hôm nay là sinh nhật mình. Họ nói không cần gì cả, nhưng giọng lại không như vậy.',
    en: '{crew} said quietly that today was their birthday. They said they needed nothing, but the voice said otherwise.',
    opts: [
      P('Chia phần ăn ngon hơn bình thường', 'Share a better meal than usual', [O(3, '{Who} mở một hộp thức ăn cất kỹ. Cả nhóm cùng hát khẽ một bài, rất lệch tông.', '{Who} opened a carefully kept can. The whole group sang quietly, badly out of tune.', { items: { cannedfood: -1 }, stats: { mo: 10 } })], { need: { items: { cannedfood: 1 } } }),
      P('Tặng một món nhỏ', 'Give a small gift', [O(2, '{Who} đưa một món đồ nhỏ nhặt được. {crew} giữ nó rất cẩn thận.', '{Who} handed over a small thing found along the way. {crew} kept it very carefully.', { items: { trinket: -1 }, stats: { mo: 8 } })], { need: { items: { trinket: 1 } } }),
      P('Chỉ nói lời chúc', 'Only say a few words', [O(2, '{Who} ngồi bên {crew} rất lâu. Lời chúc giản dị hóa ra đủ.', '{Who} sat with {crew} for a long time. The simple wish turned out to be enough.', { stats: { mo: 4 } })])
    ] });

  E({ id: 'p_cr_teach', when: { crewMin: 1, minDay: 4 },
    title: { vi: 'Buổi học bên lửa', en: 'A lesson at camp' },
    vi: '{crew} chỉ cho {who} một cách buộc nút và đan sợi mà họ học từ ông nội. Việc này mất nhiều giờ.',
    en: '{crew} showed {who} a way of knotting and weaving cord learned from a grandfather. It took hours.',
    opts: [
      P('Học thật kỹ', 'Learn it properly', [
        O(3, 'Đến cuối buổi tay đã quen. {Who} làm được một đoạn dây chắc từ sợi mảnh.', 'By the end the hands knew it. {Who} turned thin fibre into a strong length of cord.', { items: { fiber: -2, rope: 1 }, stats: { mo: 4, en: -6 } })
      ], { need: { items: { fiber: 2 } } }),
      P('Chỉ nghe cho vui', 'Just listen for the company', [O(2, '{Who} chủ yếu là nghe. Không học được nhiều, nhưng không khí rất dễ chịu.', '{Who} mostly listened. Little was learned but the mood was pleasant.', { stats: { mo: 6 } })]),
      P('Bảo để dành sau', 'Say it can wait', [O(1, '{crew} cất sợi dây vào túi, không nói gì thêm.', '{crew} put the cord away, saying nothing more.', { stats: { mo: -2 } })])
    ] });

  E({ id: 'p_cr_sleepwalk', when: { crewMin: 1, minDay: 4, time: 'night' },
    title: { vi: 'Người mộng du', en: 'The sleepwalker' },
    vi: 'Giữa đêm {who} thấy {crew} đứng ngoài bìa trại, mắt mở nhưng không nhìn thấy gì, đang bước dần về phía vách đá.',
    en: 'In the dead of night {who} saw {crew} at the edge of camp, eyes open but unseeing, walking slowly toward a drop.',
    opts: [
      P('Chạy lại kéo về', 'Run and pull them back', [
        O(3, '{Who} kéo họ về kịp. Sáng ra {crew} chẳng nhớ gì, còn {who} thì không ngủ lại được.', '{Who} pulled them back in time. {crew} remembered nothing in the morning, and {who} could not sleep again.', { stats: { en: -8, mo: 2 } }),
        O(1, '{Who} vấp trên đường chạy, nhưng vẫn giữ được áo họ ở mép vực.', '{Who} tripped on the run but still caught their coat at the edge.', { stats: { hp: -8 }, crew: { hurt: 5 } })
      ]),
      P('Gọi khẽ để họ tự tỉnh', 'Call softly until they wake', [
        O(2, 'Họ dừng lại và quay về như người say. Lần này không có gì xảy ra.', 'They stopped and turned back like someone drunk. Nothing happened this time.', {}),
        O(1, 'Họ giật mình tỉnh và ngã. {crew} bị trầy.', 'They startled awake and fell. {crew} was scraped.', { crew: { hurt: 10 } })
      ]),
      P('Buộc dây vào chân họ từ đêm sau', 'Tie a cord to their ankle from tomorrow', [O(2, '{Who} buộc một đầu dây vào cổ chân họ, đầu kia vào cọc. {crew} đồng ý, hơi ngượng.', '{Who} tied one end to their ankle, the other to a post. {crew} agreed sheepishly.', { items: { rope: -1 }, stats: { mo: 2 } })], { need: { items: { rope: 1 } } })
    ] });

  E({ id: 'p_cr_grief', when: { crewMin: 1, minDay: 6 },
    title: { vi: 'Nỗi đau chưa gọi tên', en: 'Unspoken grief' },
    vi: '{crew} ngồi rất lâu bên mép nước, tay nắm chặt một mảnh vải cũ. Họ không khóc, và đó là điều làm {who} lo nhất.',
    en: '{crew} sat at the water\'s edge for a long time, hand clenched around an old piece of cloth. They were not crying, and that worried {who} most.',
    opts: [
      P('Ngồi xuống cạnh họ, không nói gì', 'Sit beside them, saying nothing', [O(3, '{Who} ngồi cạnh họ rất lâu. Cuối cùng {crew} khẽ nói tên một người.', '{Who} sat beside them for a long time. In the end {crew} softly said a name.', { stats: { mo: 4 } })]),
      P('Mời họ uống chút rượu', 'Offer a little liquor', [O(2, 'Rượu làm họ mở lời. Cuộc nói chuyện kéo dài rất lâu và cả hai đều thấy nhẹ hơn.', 'The liquor loosened their tongue. The talk lasted a long time and both felt lighter.', { items: { liquor: -1 }, stats: { mo: 10 } })], { need: { items: { liquor: 1 } } }),
      P('Giao việc cho họ bận rộn', 'Keep them busy with work', [
        O(1, 'Công việc giúp họ quên được một lúc, nhưng nỗi đau vẫn nằm đó.', 'The work helped them forget for a while but the pain stayed.', { stats: { en: -4 } })
      ])
    ] });

  E({ id: 'p_cr_hope', when: { crewMin: 1, minDay: 8 },
    title: { vi: 'Một tia hy vọng', en: 'A flicker of hope' },
    vi: '{crew} chỉ lên bầu trời và nói vừa nghe tiếng động cơ rất xa. {Who} không nghe thấy gì.',
    en: '{crew} pointed at the sky and said they had just heard an engine, very far off. {Who} had heard nothing.',
    opts: [
      P('Tin họ và đốt lửa báo hiệu', 'Believe them and light a signal fire', [
        O(2, 'Lửa cháy rất lâu. Không có gì hiện ra, nhưng cả nhóm thấy mình chưa bị bỏ quên.', 'The fire burned for a long time. Nothing appeared, but the group felt not forgotten.', { items: { wood: -3 }, stats: { mo: 6 }, signal: 1 }),
        O(1, 'Một vệt khói được ai đó trên biển nhìn thấy. Có thể sẽ có người ghé qua.', 'A smoke trail was seen by someone at sea. Someone may yet come by.', { items: { wood: -3 }, stats: { mo: 8 }, signal: 2, rescue: -1 })
      ], { need: { items: { wood: 3 } } }),
      P('Lắng nghe cùng họ một lúc', 'Listen along with them for a while', [O(2, 'Cả nhóm im lặng. Rồi chỉ còn tiếng gió. Nhưng không ai nói họ nghe nhầm.', 'The group fell silent. Then only wind. But no one said they had heard wrong.', { stats: { mo: 3 } })]),
      P('Nói đó có lẽ là gió', 'Say it was probably the wind', [O(1, '{crew} cúi đầu. {Who} thấy hối hận ngay lập tức.', '{crew} lowered their head. {Who} regretted it at once.', { stats: { mo: -6 } })])
    ] });

  E({ id: 'p_cr_decision_fight', when: { crewMin: 1, minDay: 5 },
    title: { vi: 'Bất đồng về hướng đi', en: 'Fight over a decision' },
    vi: '{crew} muốn dời trại đi dọc bờ, còn {who} thì muốn ở lại. Cả hai đều có lý, và cả hai đều không chịu nhượng.',
    en: '{crew} wanted to move camp along the shore while {who} wanted to stay put. Both had a point and neither would give.',
    opts: [
      P('Thử đi thăm dò một vòng', 'Try a scouting trip', [
        O(2, 'Cả hai đi một vòng. Rõ ràng {crew} có phần đúng, và họ ghi lại vài chỗ có thể dùng.', 'They walked a loop together. {crew} clearly had a point, and they noted a few useful spots.', { items: { scrap: [1, 2], food: 1 }, stats: { en: -10, mo: 3 } }),
        O(1, 'Chuyến đi mệt nhoài, chẳng có gì mới. Nhưng cả hai đều đã nói ra hết rồi.', 'The trip was exhausting and found nothing new. But both had said their piece.', { stats: { en: -14, mo: 1 } })
      ]),
      P('Ở lại, theo ý mình', 'Stay, your call', [O(2, '{crew} nhượng bộ, nhưng sau đó ít nói chuyện hơn.', '{crew} gave in but spoke less afterwards.', { stats: { mo: -4 } })]),
      P('Nhường họ, cả nhóm dời trại', 'Yield to them and move camp', [O(2, 'Việc dọn dẹp tốn rất nhiều công. Chỗ mới có vẻ ổn hơn dự tính.', 'Moving took a great deal of work. The new spot was better than expected.', { items: { wood: -2 }, stats: { en: -12, mo: 5 } })], { need: { items: { wood: 2 } } })
    ] });

  E({ id: 'p_cr_injury_work', when: { crewMin: 1, minDay: 4 },
    title: { vi: 'Tay bị thương', en: 'A hand injured at work' },
    vi: '{crew} vừa bị lưỡi dao trượt vào tay trong lúc chẻ củi. Máu chảy nhiều hơn vẻ ngoài, và {who} chạy tới.',
    en: '{crew} had just slipped a blade into their hand while splitting wood. It bled more than it looked, and {who} hurried over.',
    opts: [
      P('Băng ngay bằng băng gạc', 'Dress it with a bandage', [O(3, 'Vết thương được băng chặt, máu cầm ngay.', 'The wound was bound tight and the bleeding stopped.', { items: { bandage: -1 }, crew: { heal: 8 } })], { need: { items: { bandage: 1 } } }),
      P('Xé vải làm băng', 'Tear cloth for a dressing', [O(2, 'Miếng vải sạch đủ để cầm máu. Chỉ cần theo dõi thêm.', 'The clean cloth was enough to stop the blood. It needed watching.', { items: { cloth: -1 }, crew: { hurt: 4 } })], { need: { items: { cloth: 1 } } }),
      P('Rửa nước và để thế', 'Rinse with water and leave it', [
        O(1, 'Vết thương tự lành chậm hơn, và {crew} phải nghỉ vài hôm.', 'It healed slowly on its own and {crew} had to rest a few days.', { items: { water: -1 }, crew: { hurt: 12 } })
      ], { need: { items: { water: 1 } } }),
      P('Bảo họ cắn răng làm tiếp', 'Tell them to grit their teeth and keep working', [O(1, '{crew} làm tiếp, mặt tái đi. Bàn tay sưng lên sau đó.', '{crew} carried on, face pale. The hand swelled afterwards.', { crew: { hurt: 20 }, stats: { mo: -4 } })])
    ] });

  E({ id: 'p_cr_night_watch', when: { crewMin: 1, minDay: 4, time: 'night' },
    title: { vi: 'Ca gác đêm', en: 'Night watch' },
    vi: '{crew} đề nghị thức canh cả đêm để {who} nghỉ. Ánh mắt họ trông quá mệt để tin được.',
    en: '{crew} offered to keep watch all night so {who} could rest. Their eyes looked too tired to trust.',
    opts: [
      P('Nhận lời, ngủ đi', 'Accept and sleep', [
        O(3, '{Who} ngủ một giấc dài, dậy khỏe hơn. {crew} chỉ hơi mệt.', '{Who} slept long and woke stronger. {crew} was only a little tired.', { stats: { en: 18, mo: 3 } }),
        O(1, '{crew} ngủ gục giữa ca. Có thứ gì đó đã lục lọi trại, nhưng {who} không bị hại.', '{crew} dozed off mid-watch. Something rummaged through camp but {who} was unharmed.', { stats: { en: 12 }, items: { food: -1 } })
      ]),
      P('Chia hai ca', 'Split the watch in two', [O(2, 'Hai người thay nhau ngủ và canh. Không ai ngủ đủ, nhưng không ai kiệt sức.', 'They swapped sleep and watch. Neither got enough but neither was spent.', { stats: { en: 6 } })]),
      P('Từ chối và tự canh', 'Decline and keep watch alone', [O(1, '{Who} thức một mình. Đêm yên tĩnh, nhưng người nặng như chì.', '{Who} watched alone. The night was quiet but {who} felt like lead.', { stats: { en: -10 } })])
    ] });

  E({ id: 'p_cr_story', when: { crewMin: 1, minDay: 4, time: 'night' },
    title: { vi: 'Câu chuyện của {crew}', en: 'The story {crew} tells' },
    vi: 'Bên đống lửa, {crew} kể rằng trước khi mọi chuyện xảy ra, họ đã sống ở một nơi rất khác. Càng kể, giọng càng khẽ.',
    en: 'By the fire {crew} told how, before all this, they had lived somewhere very different. The more they told, the quieter the voice got.',
    opts: [
      P('Hỏi thêm', 'Ask more', [
        O(2, 'Câu chuyện dài, có đoạn rất buồn. Cuối cùng {who} biết thêm một con người thật sự.', 'The story was long, with a sad stretch. By the end {who} knew a real person.', { stats: { mo: 5 } }),
        O(1, 'Có một đoạn họ không muốn nói. {Who} lặng lẽ chuyển chủ đề.', 'There was a part they would rather not say. {Who} quietly changed the subject.', { stats: { mo: 2 } })
      ]),
      P('Kể chuyện của mình đổi lại', 'Tell yours in return', [O(2, 'Hai người thay nhau kể đến khuya. Lửa gần tàn mà không ai muốn đi ngủ.', 'They traded stories until late. The fire nearly died and no one wanted to sleep.', { stats: { mo: 8, en: -4 } })]),
      P('Bảo họ đi ngủ', 'Tell them to sleep', [O(1, '{crew} gật đầu và đứng dậy. {Who} không chắc mình đã làm đúng.', '{crew} nodded and rose. {Who} was not sure it had been right.', { stats: { mo: -2 } })])
    ] });

  E({ id: 'p_cr_gambling', when: { crewMin: 2, minDay: 5 },
    title: { vi: 'Trò đánh cược', en: 'A bet that went wrong' },
    vi: 'Hai người trong nhóm đã cược bằng khẩu phần của mình, và {crew} thua hết phần ăn ba ngày. Cả hai nhìn {who} chờ phân xử.',
    en: 'Two of the group had bet their rations, and {crew} lost three days of food. Both looked to {who} to rule.',
    opts: [
      P('Bắt trả lại, cấm cá cược', 'Make them return it and ban betting', [O(2, 'Người thắng nhả lại phần ăn. Hai người cùng bực mình nhưng đều chấp nhận.', 'The winner handed the food back. Both were annoyed but accepted.', { stats: { mo: -2 } })]),
      P('Để họ tự giải quyết', 'Let them sort it out', [O(1, 'Họ tự giải quyết, nhưng {crew} đói ba hôm, và nhóm bớt thân nhau hơn.', 'They settled it, but {crew} went hungry three days and the group grew less close.', { crew: { hurt: 12 }, stats: { mo: -5 } })]),
      P('Cho {crew} thêm một phần', 'Give {crew} an extra portion', [O(2, 'Phần thêm giúp {crew} qua được ba ngày. Người thắng cũng tự thấy không đáng.', 'The extra got {crew} through the three days. The winner too felt it had not been worth it.', { items: { food: -2 }, stats: { mo: 2 } })], { need: { items: { food: 2 } } })
    ] });

  E({ id: 'p_cr_thanks_letter', when: { crewMin: 1, minDay: 7 },
    title: { vi: 'Thư viết cho ai đó', en: 'A letter for no one' },
    vi: '{Who} thấy {crew} viết gì đó lên mặt sau tấm bản đồ cũ, từng chữ chậm rãi. Họ nói đó là thư gửi người nhà, dù không biết có ai đọc.',
    en: '{Who} saw {crew} writing on the back of an old map, slowly, word by word. They said it was a letter to family, though they did not know who would read it.',
    opts: [
      P('Đưa họ thêm giấy và bút chì', 'Give them paper and a pencil', [O(2, '{crew} viết rất lâu, rồi gấp thư cất vào áo. Họ ngủ ngon hơn mọi hôm.', '{crew} wrote for a long time, then folded the letter into a coat. They slept better than on any other night.', { items: { book: -1 }, stats: { mo: 6 } })], { need: { items: { book: 1 } } }),
      P('Nói cũng muốn viết một lá', 'Say you want to write one too', [O(2, 'Hai người ngồi viết cạnh nhau. Không ai đọc cho ai, nhưng cả hai thấy nhẹ nhõm.', 'They sat and wrote side by side. Neither read aloud, but both felt eased.', { stats: { mo: 7 } })]),
      P('Để họ yên', 'Leave them be', [O(1, '{Who} lặng lẽ quay đi. Có thứ gì đó nghẹn trong họng.', '{Who} turned away quietly. Something caught in the throat.', { stats: { mo: -1 } })])
    ] });

  E({ id: 'p_cr_old_wound', when: { crewMin: 1, minDay: 6 },
    title: { vi: 'Vết thương cũ tái phát', en: 'An old wound reopens' },
    vi: '{crew} ôm sườn khi ngồi xuống. Vết thương từ trước vẫn mưng mủ, và họ đã giấu {who} mấy hôm.',
    en: '{crew} clutched their side as they sat. An older wound was festering and they had hidden it from {who} for days.',
    opts: [
      P('Dùng kháng sinh', 'Use antibiotics', [O(3, 'Thuốc đến đúng lúc. Vết thương dịu hẳn sau một ngày.', 'The drug arrived just in time. The wound calmed within a day.', { items: { antibiotics: -1 }, crew: { heal: 30 } })], { need: { items: { antibiotics: 1 } } }),
      P('Rửa sạch và băng lại', 'Clean and dress it', [
        O(2, 'Vết thương sạch hơn và {crew} dễ chịu rõ rệt.', 'The wound was cleaner and {crew} was clearly more comfortable.', { items: { bandage: -1, water: -1 }, crew: { heal: 15 } })
      ], { need: { items: { bandage: 1, water: 1 } } }),
      P('Bảo họ nghỉ vài ngày', 'Tell them to rest a few days', [
        O(1, 'Họ nằm nghỉ, sốt nhẹ. Vết thương không tệ thêm nhưng cũng không khá.', 'They rested with a mild fever. The wound got no worse but no better.', { crew: { hurt: 5 } }),
        O(1, 'Vết thương xấu đi. {crew} phải nằm nhiều ngày.', 'The wound worsened. {crew} had to lie in bed for days.', { crew: { hurt: 20 } })
      ])
    ] });

  E({ id: 'p_cr_cooking', when: { crewMin: 1, minDay: 4, act: ['food', 'build'] },
    title: { vi: 'Một bữa nấu cẩn thận', en: 'A careful meal' },
    vi: '{crew} nhận nấu một bữa cho cả nhóm, bảo chỉ cần đủ thời gian và đừng ai ngó vào nồi.',
    en: '{crew} volunteered to cook for the group, saying all it took was time and nobody peeking in the pot.',
    opts: [
      P('Cho họ tùy ý', 'Let them do as they like', [
        O(3, 'Bữa ăn ngon bất ngờ. Cả nhóm ăn chậm hơn thường lệ.', 'The meal was unexpectedly good. The whole group ate more slowly than usual.', { stats: { mo: 7 }, items: { food: -1 } }),
        O(1, 'Bữa ăn hơi cháy, nhưng cũng đủ no.', 'The meal was a little burnt but filling.', { stats: { mo: 2 }, items: { food: -1 } })
      ]),
      P('Cho thêm đồ hộp quý', 'Add a precious can from the pack', [O(2, 'Một hộp đồ ăn cất kỹ làm nồi ăn thơm nức. Cả nhóm ngân nga theo.', 'A carefully kept can made the pot smell wonderful. The group hummed along.', { items: { cannedfood: -1 }, stats: { mo: 10 } })], { need: { items: { cannedfood: 1 } } }),
      P('Tự nấu lấy', 'Cook it yourself', [O(1, '{Who} nấu xong, mệt lả. Cả nhóm ăn không nói gì.', '{Who} finished cooking, worn out. The group ate without comment.', { stats: { en: -6 }, items: { food: -1 } })])
    ] });

  /* ================= DILEMMAS ================= */

  E({ id: 'p_dl_last_water', when: { minDay: 5, has: ['water'] },
    title: { vi: 'Chai nước cuối', en: 'The last bottle' },
    vi: 'Một người lạ yếu đến mức không nói nổi, chỉ chỉ vào chai nước của {who}. Đó là chai cuối cùng trong túi.',
    en: 'A stranger too weak to speak pointed at {whose} water bottle. It was the last one in the pack.',
    opts: [
      P('Cho họ uống hết', 'Give them all of it', [O(2, 'Người lạ uống, mắt rưng rưng. {Who} khát suốt một lúc lâu, nhưng không hối hận.', 'The stranger drank, eyes wet. {Who} was thirsty for a long while but did not regret it.', { items: { water: -1 }, stats: { mo: 8, hp: -4 } })]),
      P('Chia đôi', 'Split it', [O(2, '{Who} đưa một nửa. Người lạ đứng dậy được rồi chống gậy đi tiếp. {Who} khát nhưng vẫn ổn.', '{Who} handed over half. The stranger got up, took a stick and went on. {Who} was thirsty but fine.', { items: { water: -1 }, stats: { mo: 4 } })]),
      P('Giữ lại', 'Keep it', [O(2, '{Who} quay đi. Người lạ không van xin thêm. Chai nước nặng hơn mọi khi.', '{Who} turned away. The stranger did not beg any more. The bottle felt heavier than ever.', { stats: { mo: -10 } })])
    ] });

  E({ id: 'p_dl_dying_stranger', when: { minDay: 4 },
    title: { vi: 'Người hấp hối', en: 'The dying stranger' },
    vi: '{Who} tìm thấy một người nằm bên đường, thở yếu. Họ cầm một chiếc túi đáng thèm muốn và một tấm ảnh gia đình.',
    en: '{Who} found someone lying by the roadside, breathing faintly. They clutched a bag worth coveting and a family photograph.',
    opts: [
      P('Ở lại với họ đến hết', 'Stay with them to the end', [
        O(2, 'Họ mất sau một lúc, tay vẫn nắm tay {who}. {Who} chôn họ và giữ lại chiếc túi như một người trông giữ.', 'They died after a while, hand in {whose}. {Who} buried them and kept the bag as a keeper.', { items: { food: 1, bandage: 1, photo: 1 }, stats: { mo: 3, en: -8 } })
      ]),
      P('Cố cứu họ bằng thuốc', 'Try to save them with medicine', [
        O(1, 'Thuốc giúp họ tỉnh lại. Họ nắm tay {who}, thì thầm cảm ơn rồi xin đi theo.', 'The medicine brought them round. They gripped {whose} hand, whispered thanks and asked to follow.', { items: { medicine: -1 }, stats: { mo: 8 } }),
        O(2, 'Quá muộn. Thuốc không còn tác dụng, và họ mất ngay sau đó.', 'Too late. The medicine did nothing, and they died soon after.', { items: { medicine: -1 }, stats: { mo: -6 } })
      ], { need: { items: { medicine: 1 } } }),
      P('Lấy túi rồi bỏ đi', 'Take the bag and leave', [O(2, '{Who} lấy túi và rời đi không ngoảnh lại. Thức ăn trong đó ngon, nhưng khó nuốt.', '{Who} took the bag and left without looking back. The food inside was good but hard to swallow.', { items: { food: 2, medicine: 1 }, stats: { mo: -12 } })])
    ] });

  E({ id: 'p_dl_secret', when: { minDay: 4, crewMin: 1 },
    title: { vi: 'Bí mật nhặt được', en: 'A secret found' },
    vi: 'Trong túi {crew}, {who} tình cờ thấy một chiếc nhẫn và một lá thư chưa gửi, đề tên một người mà {crew} chưa bao giờ nhắc.',
    en: 'In {crew}\'s pack {who} chanced upon a ring and an unsent letter addressed to someone {crew} had never mentioned.',
    opts: [
      P('Bỏ lại chỗ cũ, coi như chưa thấy', 'Put it back and pretend nothing was seen', [O(2, '{Who} đậy túi lại. Bí mật ấy vẫn nằm trong lòng cả hai.', '{Who} closed the bag. The secret stayed with both of them.', { stats: { mo: 1 } })]),
      P('Hỏi thẳng {crew}', 'Ask {crew} directly', [
        O(2, '{crew} nói về người đó rất lâu. Hai người thân hơn hẳn.', '{crew} talked of that person for a long time. They grew closer.', { stats: { mo: 6 } }),
        O(1, '{crew} giận vì bị lục túi. Lời xin lỗi của {who} không đủ.', '{crew} was furious about the bag being searched. {Who} could not apologise enough.', { stats: { mo: -8 }, crew: { hurt: 5 }, chain: [ch('p_ch_letter_owner', 3, 7, 0.6)] })
      ]),
      P('Đọc lá thư', 'Read the letter', [O(1, 'Lá thư nói về một lời hứa chưa giữ. {Who} gấp lại và thấy mình nhỏ bé.', 'The letter spoke of a promise unkept. {Who} folded it back, feeling small.', { stats: { mo: -4 }, chain: [ch('p_ch_letter_owner', 3, 7, 0.6)] })])
    ] });

  E({ id: 'p_dl_punish_thief', when: { minDay: 5, crewMin: 1 },
    title: { vi: 'Người trộm trong nhóm', en: 'The thief among us' },
    vi: 'Bằng chứng không còn nghi ngờ: {crew} đã lấy trộm đồ của người khác trong nhóm, và cả nhóm chờ {who} quyết định.',
    en: 'There was no doubt left: {crew} had stolen from another in the group, and the group waited for {who} to decide.',
    opts: [
      P('Đuổi khỏi nhóm', 'Expel them', [O(2, '{crew} nhìn {who} rất lâu rồi đi, không van xin. Nhóm im lặng, và không ai thấy nhẹ nhõm.', '{crew} looked at {who} a long time, then went without pleading. The group was quiet and no one felt relieved.', { crew: { lose: 1 }, stats: { mo: -8 } })]),
      P('Bắt trả lại gấp đôi và làm việc chuộc lỗi', 'Make them repay double and work it off', [O(2, '{crew} đồng ý với đôi mắt đỏ. Họ làm việc nhiều ngày liền, im lặng.', '{crew} agreed with reddened eyes. They worked for many days, silent.', { items: { food: 2 }, crew: { hurt: 6 }, stats: { mo: -3 } })]),
      P('Tha, nhưng cảnh cáo', 'Forgive, but warn them', [
        O(2, 'Nhóm lặng đi rồi thở ra. {crew} cúi đầu cảm ơn.', 'The group went quiet and then exhaled. {crew} bowed in thanks.', { stats: { mo: 2 } }),
        O(1, 'Người bị mất đồ không chịu nổi sự tha thứ và bỏ ra ngoài.', 'The one robbed could not stand the forgiveness and stormed out.', { stats: { mo: -6 } })
      ])
    ] });

  E({ id: 'p_dl_stranger_boat', when: { loc: ['island', 'swamp', 'canyon'], tag: ['coast'], minDay: 5 },
    title: { vi: 'Chiếc thuyền không chủ', en: 'The boat with no owner' },
    vi: 'Một chiếc thuyền nhỏ dạt vào bãi, còn nguyên mái chèo, có vẻ chủ nó vừa bỏ đi. Cạnh đó có một túi nhỏ và dấu chân dẫn vào rừng.',
    en: 'A small boat had drifted onto the beach with its oars intact, its owner seemingly just gone. A small bag lay beside it and footprints led into the woods.',
    opts: [
      P('Lấy thuyền dùng đi câu', 'Take it to fish', [
        O(2, 'Thuyền chắc, và {who} đánh bắt được kha khá cá. Có chút nặng lòng.', 'The boat was sound and {who} caught a fair amount of fish. It weighed a little on the conscience.', { items: { fish: [3, 5] }, stats: { mo: -2 } }),
        O(1, 'Chủ thuyền quay lại giữa chừng, thấy {who} trên mặt nước, và đứng chờ trên bờ với ánh mắt lạnh lùng.', 'The owner returned midway, saw {who} on the water and waited on shore with a cold stare.', { items: { fish: 2 }, stats: { mo: -8 } })
      ]),
      P('Đi tìm chủ thuyền', 'Go find the owner', [
        O(2, '{Who} tìm thấy một người đang ốm trong bụi. Người đó cảm ơn và để lại túi.', '{Who} found someone ill in the brush. They thanked {who} and left the bag.', { items: { food: 2, rope: 1 }, stats: { mo: 5, en: -8 } }),
        O(1, 'Dấu chân dừng ở mép nước, chẳng thấy ai.', 'The footprints ended at the water, no one in sight.', { stats: { en: -8 } })
      ]),
      P('Mặc kệ', 'Leave it', [O(1, '{Who} không đụng đến thuyền. Một lúc sau nó trôi mất.', '{Who} did not touch the boat. After a while it drifted away.', {})])
    ] });

  E({ id: 'p_dl_sick_family', when: { minDay: 5, crewMax: 5 },
    title: { vi: 'Gia đình bị bệnh', en: 'The sick family' },
    vi: 'Một người cha dẫn hai đứa trẻ ốm yếu tới trại. Ông chỉ xin thuốc, nhưng {who} biết nếu cho đi thì sẽ không còn gì.',
    en: 'A father brought two weak children to camp. He asked only for medicine, but {who} knew that giving it would leave none.',
    opts: [
      P('Đưa hết thuốc', 'Give all the medicine', [O(2, 'Người cha khóc cảm ơn. {Who} nhìn họ rời đi, tay trống, lòng nhẹ.', 'The father wept his thanks. {Who} watched them go, hands empty, heart lighter.', { items: { medicine: -1 }, stats: { mo: 10 } })], { need: { items: { medicine: 1 } } }),
      P('Cho thảo dược và nước', 'Give herbs and water', [O(2, 'Ông nhận chúng bằng hai tay. Ít hơn mong đợi, nhưng ông không phàn nàn.', 'He took them with both hands. Less than he had hoped, but he did not complain.', { items: { herbs: -1, water: -1 }, stats: { mo: 5 } })], { need: { items: { water: 1 } } }),
      P('Nói rằng cũng cần thuốc', 'Say the medicine is needed here too', [O(1, 'Người cha cúi đầu và dắt các con đi, không trách lời nào.', 'The father bowed his head and led his children away without a word of blame.', { stats: { mo: -10 } })])
    ] });

  E({ id: 'p_dl_trap_victim', when: { minDay: 4, act: ['explore'] },
    title: { vi: 'Người mắc bẫy', en: 'Caught in a trap' },
    vi: 'Một người đàn ông bị kẹp chân trong chiếc bẫy thú, vừa chửi vừa van xin. Cái bẫy có vẻ do ai đó đặt để bắt người, không phải bắt thú.',
    en: 'A man was caught by the leg in an animal trap, cursing and begging at once. It looked as if the trap had been set for people, not game.',
    opts: [
      P('Cậy bẫy ra', 'Pry the trap open', [
        O(2, '{Who} cậy được bẫy. Hắn gượng dậy, đưa ít đồ và cảnh báo thêm những bẫy khác.', '{Who} pried it open. He struggled up, gave a few things and warned of other traps.', { stats: { en: -8, mo: 3 }, items: { scrap: 1 } }),
        O(1, 'Vừa được thả, hắn đã chộp túi và chạy khập khiễng.', 'Freed, he snatched the bag and limped away.', { items: { food: -2, cloth: -1 }, stats: { mo: -5 } })
      ], { need: { anyOf: ['crowbar', 'knife', 'machete'] } }),
      P('Chỉ cho hắn cách tự gỡ', 'Tell him how to free himself', [O(2, '{Who} đứng từ xa chỉ từng bước. Hắn ngần ngừ nhưng làm được.', '{Who} stood back and coached him step by step. He fumbled but managed.', { stats: { mo: 1 } })]),
      P('Rời đi', 'Walk away', [O(1, '{Who} bỏ đi, tiếng van xin kéo dài theo sau.', '{Who} left, the begging trailing behind.', { stats: { mo: -7 } })])
    ] });

  /* ================= CHAIN FOLLOW-UPS ================= */

  E({ id: 'p_ch_hiker_thanks', chainOnly: true,
    title: { vi: 'Người đi bộ trả ơn', en: 'The hiker repays you' },
    vi: 'Một người lạ mang đến một cái túi nhỏ, nói rằng đó là của gia đình người đi bộ từng được giúp, những người đã lần ra dấu vết của anh ta.',
    en: 'A stranger brought a small bag, saying it came from the family of the hiker who had been helped, who had traced his trail.',
    outs: [
      O(3, 'Trong túi có thức ăn và ít thuốc. {Who} thấy mình không hoàn toàn đơn độc.', 'In the bag were food and a little medicine. {Who} felt less than entirely alone.', { items: { food: 2, medicine: 1 }, stats: { mo: 8 } }),
      O(1, 'Túi chỉ có một mẩu giấy ghi lời cảm ơn và ít nước.', 'The bag held only a note of thanks and a little water.', { items: { water: 2 }, stats: { mo: 5 } })
    ] });

  E({ id: 'p_ch_patrol_search', chainOnly: true, when: { crewMin: 1 },
    title: { vi: 'Toán lính truy lùng', en: 'The patrol searching' },
    vi: 'Một toán lính tiến vào trại, hỏi về một người đào ngũ. Họ nhìn mặt từng người, và {crew} quay đi.',
    en: 'A patrol walked into camp asking about a deserter. They studied each face, and {crew} turned away.',
    opts: [
      P('Nói không thấy ai', 'Say no one has been seen', [
        O(2, 'Họ nghi ngờ nhưng không tìm ra gì rồi rút đi. Người đào ngũ nợ một lời cảm ơn.', 'They were suspicious but found nothing and withdrew. The deserter owed a word of thanks.', { stats: { mo: 3 } }),
        O(1, 'Họ lục soát trại, lấy vài thứ trước khi đi.', 'They searched the camp and took a few things before leaving.', { items: { food: -2, scrap: -1 }, stats: { mo: -4 } })
      ]),
      P('Đổi thức ăn lấy sự im lặng của họ', 'Pay them with food to look away', [O(2, 'Họ nhận thức ăn và biến mất, có phần ngượng.', 'They took the food and left, somewhat embarrassed.', { items: { food: -2 }, stats: { mo: 1 } })], { need: { items: { food: 2 } } }),
      P('Chỉ ra người đào ngũ', 'Point out the deserter', [O(1, 'Họ đưa {crew} đi. {Who} nhận lại một bao đồ hộp, và không ai nhìn {who} nữa.', 'They took {crew} away. {Who} received a sack of cans and no one looked at {who} again.', { crew: { lose: 1 }, items: { cannedfood: 2 }, stats: { mo: -12 } })])
    ] });

  E({ id: 'p_ch_thief_returns', chainOnly: true,
    title: { vi: 'Kẻ trộm quay lại', en: 'The thief returns' },
    vi: 'Kẻ trộm hôm nọ trở lại, không mang vũ khí, mắt hõm sâu. Hắn nói hắn cần thức ăn hơn là cần giấu giếm.',
    en: 'The thief from the other night was back, unarmed and hollow-eyed. He said he needed food more than he needed to hide.',
    opts: [
      P('Cho hắn ăn, rồi bảo đi', 'Feed him, then send him off', [O(2, 'Hắn ăn ngấu nghiến rồi đặt xuống một thứ nhặt được ở chỗ khác như lời cảm ơn.', 'He wolfed the food and set down something found elsewhere as thanks.', { items: { food: -1, scrap: 2 }, stats: { mo: 4 } })], { need: { items: { food: 1 } } }),
      P('Bắt làm việc đổi lấy phần ăn', 'Make him work for his meal', [O(2, 'Hắn đẵn củi rất lâu rồi nhận phần của mình.', 'He chopped wood for a long while and took his share.', { items: { wood: [2, 4], food: -1 } })], { need: { items: { food: 1 } } }),
      P('Đuổi đi', 'Drive him away', [
        O(1, 'Hắn đi, vừa đi vừa chửi. Sau đó đồ lại thiếu một món.', 'He left cursing. Afterwards something was missing again.', { items: { cloth: -1 }, stats: { mo: -4 } }),
        O(1, 'Hắn đi lặng lẽ và không quay lại.', 'He left quietly and did not return.', {})
      ])
    ] });

  E({ id: 'p_ch_rumour_true', chainOnly: true,
    title: { vi: 'Tin đồn có thật', en: 'The rumour was true' },
    vi: 'Cách một ngày đường, đúng như ông ẩn sĩ nói, có một nhà kho nhỏ. Cửa gỉ nhưng chưa bị lục.',
    en: 'A day away, just as the hermit had said, stood a small depot. The door was rusted but not yet looted.',
    opts: [
      P('Phá cửa vào', 'Force the door', [
        O(2, 'Cửa bật ra. Bên trong có đồ hộp, pin và một cái đèn cũ.', 'The door gave. Inside were cans, batteries and an old lantern.', { items: { cannedfood: [2, 3], battery: 2, lantern: 1 }, stats: { en: -8 } }),
        O(1, 'Kho đã bị chuột và ẩm mục. Chỉ cứu được một ít.', 'Rats and damp had ruined it. Only a little could be saved.', { items: { cannedfood: 1 }, stats: { en: -10, mo: -3 } })
      ], { need: { anyOf: ['crowbar', 'axe', 'pickaxe', 'machete'] } }),
      P('Tìm đường khác vào', 'Look for another way in', [
        O(2, '{Who} tìm được một ô thông gió và chui qua. Lấy được vài thứ.', '{Who} found a vent and squeezed through. A few things were taken.', { items: { cannedfood: 1, rope: 1 }, stats: { en: -8 } })
      ]),
      P('Không đáng mạo hiểm', 'Not worth the risk', [O(1, '{Who} quay về tay trắng, nhưng còn nguyên vẹn.', '{Who} returned empty-handed but intact.', { stats: { en: -4 } })])
    ] });

  E({ id: 'p_ch_caravan_return', chainOnly: true, when: { time: 'day' },
    title: { vi: 'Đoàn lạc đà quay lại', en: 'The caravan returns' },
    vi: 'Người dẫn đoàn lạc đà quay lại và nhận ra {who} với nụ cười. Ông có một món đặc biệt giữ riêng cho người trả giá công bằng.',
    en: 'The caravan leader returned and recognised {who} with a smile. He had something special kept back for a fair bargainer.',
    opts: [
      P('Đổi nước lấy một khẩu súng ngắn', 'Trade water for a pistol', [O(2, 'Ông cân nhắc rồi đồng ý. {Who} nhận một khẩu súng ngắn cũ nhưng còn chạy tốt.', 'He weighed it and agreed. {Who} got an old but working pistol.', { items: { water: -3, pistol: 1 } })], { need: { items: { water: 3 } } }),
      P('Đổi đồ trang sức lấy thuốc', 'Trade jewelry for medicine', [O(2, 'Ông đưa hai liều thuốc, như lần trước đã hứa.', 'He gave two doses of medicine as promised last time.', { items: { jewelry: -1, medicine: 2 } })], { need: { items: { jewelry: 1 } } }),
      P('Chỉ chào hỏi', 'Just greet him', [O(1, 'Ông để lại một chai nước nhỏ rồi vẫy tay đi tiếp.', 'He left a small bottle of water and waved as he went.', { items: { water: 1 }, stats: { mo: 2 } })])
    ] });

  E({ id: 'p_ch_pair_return', chainOnly: true,
    title: { vi: 'Hai người đi lạc quay lại', en: 'The pair come back lost' },
    vi: 'Hai người từng cãi nhau về tấm bản đồ quay lại, mệt lả và bẩn thỉu. Họ đã đi một vòng mà chẳng đến đâu.',
    en: 'The two who had argued over the map returned, filthy and exhausted. They had walked a circle and got nowhere.',
    opts: [
      P('Cho họ nước và chỗ nghỉ', 'Give them water and a place to rest', [O(2, 'Họ uống ngấu nghiến. Một người đưa lại tấm bản đồ như lời xin lỗi.', 'They drank greedily. One handed over the map as an apology.', { items: { water: -2, map: 1 }, stats: { mo: 4 } })], { need: { items: { water: 2 } } }),
      P('Chỉ cho họ hướng đi đúng', 'Point them the right way', [O(2, '{Who} chỉ lối, họ cảm ơn rồi lại lên đường, lần này cùng một hướng.', '{Who} pointed the way, they thanked {who} and set off again, this time in the same direction.', { stats: { mo: 2 } })]),
      P('Bảo họ đi đi', 'Send them away', [O(1, 'Họ cúi đầu và đi tiếp, không cãi nhau nữa.', 'They lowered their heads and walked on, no longer arguing.', { stats: { mo: -4 } })])
    ] });

  E({ id: 'p_ch_letter_owner', chainOnly: true, when: { crewMin: 1, time: 'night' },
    title: { vi: 'Chủ nhân lá thư', en: 'The owner of the letter' },
    vi: 'Đêm đó {crew} ngồi một mình rất lâu, rồi đến cạnh {who} và đưa lá thư ra. Họ muốn có người nghe điều mà họ không thể gửi cho ai.',
    en: 'That night {crew} sat alone a long time, then came beside {who} and held out the letter. They wanted someone to hear what they could not send to anyone.',
    opts: [
      P('Nghe hết, không ngắt lời', 'Hear it all without interrupting', [O(3, '{crew} đọc xong, vai buông xuống. Có điều gì đó đã nhẹ đi giữa hai người.', '{crew} finished and their shoulders dropped. Something had eased between them.', { stats: { mo: 8 }, crew: { heal: 10 } })]),
      P('Hứa sẽ mang thư đi nếu có cơ hội', 'Promise to carry it if ever possible', [O(2, '{crew} gật đầu, nước mắt rơi. Lời hứa nhỏ ấy làm cả hai nhẹ lòng.', '{crew} nodded, tears falling. That small promise eased them both.', { stats: { mo: 6 } })]),
      P('Nói để sau', 'Say later', [O(1, '{crew} cất thư vào áo và không nhắc lại nữa.', '{crew} tucked the letter in their coat and never mentioned it again.', { stats: { mo: -6 } })])
    ] });

  E({ id: 'p_ch_raiders_return', chainOnly: true,
    title: { vi: 'Bọn cướp quay lại đòi thêm', en: 'The raiders come back for more' },
    vi: 'Toán cướp trước đây trở lại, đông hơn. Chúng nghĩ trại là mồi dễ và không buồn giấu ý định.',
    en: 'The raiders who had taken from the camp returned in greater number. They thought it an easy mark and made no secret of what they wanted.',
    opts: [
      P('Chống trả bằng mọi thứ có', 'Fight with everything at hand', [
        O(2, 'Lần này đã có chuẩn bị. Chúng bị đẩy lui và không dám quay lại nữa.', 'This time they were met ready. They were driven off and did not return.', { attack: true, stats: { hp: -10, mo: 6 } }),
        O(1, 'Chúng quá đông. {Who} bị đánh nặng trước khi chúng lấy được thứ muốn lấy.', 'They were too many. {Who} was badly beaten before they took what they wanted.', { attack: true, stats: { hp: -24 }, items: { food: -3 } })
      ], { risk: true, need: { weapon: 1 } }),
      P('Đưa thêm đồ ăn', 'Hand over more food', [O(2, 'Chúng lấy đồ và biến đi, rõ ràng sẽ còn quay lại.', 'They took the goods and vanished, clearly meaning to return.', { items: { food: -3, water: -2 }, stats: { mo: -8 } })]),
      P('Bỏ trại và trốn', 'Abandon camp and hide', [O(1, '{Who} trốn vào rừng và nhìn chúng lục tung trại. Khi chúng đi, còn lại rất ít.', '{Who} hid in the woods and watched them tear apart the camp. Little was left when they went.', { items: { food: -3, wood: -3 }, camp: { shelter: -1 }, stats: { mo: -10 } })])
    ] });

  /* ===== extra events to round out categories ===== */

  E({ id: 'p_rc_nomad_hunter', when: { crewMax: 4, minDay: 4, loc: ['snow', 'jungle', 'canyon', 'desert'] }, trait: 'forager',
    title: { vi: 'Thợ săn lang thang', en: 'The wandering hunter' },
    vi: 'Một người đàn ông gầy gò tên {newcomer} ngồi nướng một con thỏ bên lửa nhỏ. Ông ta mời ngồi xuống và hỏi đi đâu.',
    en: 'A lean man named {newcomer} roasted a hare over a small fire. He invited {who} to sit and asked where {who} was headed.',
    opts: [
      P('Ngồi ăn rồi đề nghị đi cùng', 'Eat with him and propose he join', [
        O(2, '{newcomer} suy nghĩ rồi cười. Ông ta đồng ý, miễn là không ai hỏi về quá khứ: {trait}.', '{newcomer} thought and smiled. He agreed, provided no one asked about his past: {trait}.', { crew: { add: 1 }, items: { meat: 1 }, stats: { mo: 4 } }),
        O(1, 'Ông ta lắc đầu, nói mình chỉ đi một mình, nhưng để lại một phần thịt.', 'He shook his head, said he travelled alone, but left a share of the meat.', { items: { meat: 1 } })
      ]),
      P('Đổi dao lấy cung', 'Trade a knife for a bow', [O(2, 'Ông ta nhìn dao rất kỹ rồi đưa cây cung gỗ làm tay.', 'He studied the knife closely and handed over a hand-made bow.', { items: { knife: -1, bow: 1 } })], { need: { items: { knife: 1 } } }),
      P('Cảm ơn rồi đi tiếp', 'Thank him and move on', [O(1, '{Who} đứng dậy. Ông ta không giữ lại.', '{Who} stood. He did not hold {who} back.', {})])
    ] });

  E({ id: 'p_rc_radio_operator', when: { crewMax: 4, minDay: 5, tag: ['research', 'survey', 'military', 'crash'] }, trait: 'scout',
    title: { vi: 'Người trực radio', en: 'The radio operator' },
    vi: 'Một người đàn ông tên {newcomer} ôm một bộ đàm hỏng, nói anh ta đã thử gọi cứu hộ suốt hai tuần mà không ai trả lời. Anh ta cần thêm hai bàn tay.',
    en: 'A man named {newcomer} clutched a broken radio, saying he had tried calling for rescue for two weeks with no answer. He needed two more hands.',
    opts: [
      P('Gia nhập và cùng sửa bộ đàm', 'Join him and repair the radio together', [
        O(2, '{Who} giúp {newcomer} nối lại dây. Chỉ nghe tiếng rè, nhưng anh ta ở lại cùng nhóm: {trait}.', '{Who} helped {newcomer} reconnect the wiring. Only static, but he stayed with the group: {trait}.', { crew: { add: 1 }, items: { wire: -1, battery: -1 }, stats: { mo: 4 }, signal: 1 }),
        O(1, 'Bộ đàm vẫn chết, nhưng {newcomer} đồng ý đi theo, mang theo vài linh kiện.', 'The radio stayed dead, but {newcomer} agreed to come along, bringing a few parts.', { crew: { add: 1 }, items: { scrap: 2 } })
      ], { need: { items: { wire: 1, battery: 1 } } }),
      P('Cho anh ta pin và đi', 'Give him a battery and go', [O(2, 'Anh ta lắp pin, tay run. Chỉ có tiếng rè, nhưng anh ta cảm ơn rất nhiều.', 'He fitted the battery with shaking hands. Only static, but he thanked {who} profusely.', { items: { battery: -1 }, stats: { mo: 3 }, signal: 1 })], { need: { items: { battery: 1 } } }),
      P('Chúc anh ta may mắn', 'Wish him luck', [O(1, 'Anh ta tiếp tục xoay núm. Tiếng rè còn vang rất lâu sau khi {who} đã đi xa.', 'He kept turning the dial. The static could be heard long after {who} had gone.', {})])
    ] });

  E({ id: 'p_tr_net_seller', when: { loc: ['island', 'swamp'], minDay: 3 },
    title: { vi: 'Người bán lưới', en: 'The net seller' },
    vi: 'Một người đàn bà vá lưới trên bãi, nói lưới của bà là loại tốt nhất vùng này. Bà đòi một món đáng giá để đổi.',
    en: 'A woman mending nets on the shore said hers were the best in the region. She asked for something worth having in return.',
    opts: [
      P('Đổi đồ hộp lấy lưới', 'Trade cans for a net', [O(3, 'Bà gấp cái lưới và đưa kèm vài lời dặn cách dùng.', 'She folded the net and handed it over with a few words on how to use it.', { items: { cannedfood: -1, net: 1 } })], { need: { items: { cannedfood: 1 } } }),
      P('Đổi cá lấy dây câu', 'Trade fish for fishing line', [O(2, 'Bà nhận cá, đưa một cuộn dây câu cứng.', 'She took the fish and handed over a coil of strong fishing line.', { items: { fish: -2, fishline: 1 } })], { need: { items: { fish: 2 } } }),
      P('Chỉ ngắm', 'Just look', [O(1, 'Bà nhún vai và tiếp tục vá.', 'She shrugged and kept mending.', {})])
    ] });

  E({ id: 'p_tr_tent_trader', when: { minDay: 5 },
    title: { vi: 'Người bán lều', en: 'The tent trader' },
    vi: 'Một người đàn ông đi bộ cõng cả chồng lều và chăn quấn trong tấm bạt, nói anh ta chuyển sang chỗ ấm hơn và không cần chúng nữa.',
    en: 'A man on foot carried a stack of tents and blankets wrapped in a tarp, saying he was moving somewhere warmer and no longer needed them.',
    opts: [
      P('Đổi thức ăn lấy chăn', 'Trade food for a blanket', [O(3, 'Anh ta đưa một tấm chăn dày và một mảnh bạt.', 'He gave a thick blanket and a piece of tarp.', { items: { food: -2, blanket: 1, tarp: 1 } })], { need: { items: { food: 2 } } }),
      P('Đổi dây lấy lều', 'Trade rope for a tent', [O(2, 'Anh ta chấp nhận ngay. Cái lều tuy sờn nhưng còn dùng được.', 'He accepted at once. The tent was frayed but usable.', { items: { rope: -2, tent: 1 } })], { need: { items: { rope: 2 } } }),
      P('Từ chối lịch sự', 'Politely decline', [O(1, 'Anh ta nhún vai và đi tiếp, lưng còng dưới đống đồ.', 'He shrugged and walked on, back bowed under the load.', {})])
    ] });

  E({ id: 'p_th_dog_pack', when: { act: ['explore', 'food'], minDay: 4, loc: ['ruins', 'desert', 'snow', 'canyon', 'jungle'] },
    title: { vi: 'Bầy chó hoang', en: 'A feral pack' },
    vi: 'Những con chó gầy từ đống đổ nát bước ra, mắt nhìn chằm chằm vào túi thức ăn của {who}. Con đầu đàn gầm gừ.',
    en: 'Thin dogs stepped out of the rubble, eyes fixed on {whose} food bag. The leader growled.',
    opts: [
      P('Xông ra đuổi chúng', 'Charge and drive them off', [
        O(2, '{Who} vung gậy, hét lên. Chúng chùn bước và rút lui.', '{Who} swung a stick and shouted. They flinched and retreated.', { stats: { en: -6 } }),
        O(1, 'Một con lao vào chân {who} trước khi cả bầy chạy.', 'One lunged at {whose} leg before the whole pack fled.', { attack: true, stats: { hp: -13 } })
      ], { risk: true }),
      P('Ném thức ăn ra xa', 'Throw food far away', [O(2, 'Cả bầy lao theo miếng ăn. {Who} rời đi, nhẹ người và nhẹ cả túi.', 'The pack chased the food. {Who} left, relieved and lighter in the bag.', { items: { food: -2 } })], { need: { items: { food: 2 } } }),
      P('Đốt đuốc dọa chúng', 'Wave a torch at them', [O(3, 'Ngọn lửa làm chúng lùi dần.', 'The flame pushed them back.', { items: { torch: -1 } })], { need: { items: { torch: 1 } } })
    ] });

  E({ id: 'p_cr_shared_watch', when: { crewMin: 2, minDay: 5 },
    title: { vi: 'Hai người im lặng', en: 'Two who do not speak' },
    vi: 'Hai người trong nhóm đã không nói chuyện với nhau ba ngày. {crew} đến tìm {who} và nói họ không thể làm việc chung được nữa.',
    en: 'Two in the group had not spoken to each other in three days. {crew} came to {who} and said they could not work together any more.',
    opts: [
      P('Cho hai người chung một việc nặng', 'Pair them on one heavy job', [
        O(2, 'Sau nửa ngày vác gỗ, họ bắt đầu cười nhau vì mệt. Chuyện cũ được bỏ qua.', 'After half a day hauling timber they started laughing at each other from exhaustion. The old grievance faded.', { items: { wood: [2, 3] }, stats: { mo: 5, en: -6 } }),
        O(1, 'Việc nặng chỉ làm họ cáu thêm. Sau đó có tiếng tranh cãi ngoài lều.', 'The heavy work only soured them. Afterwards there was shouting outside the tent.', { stats: { mo: -5 } })
      ]),
      P('Tách hai người làm hai việc khác nhau', 'Separate them onto different tasks', [O(2, 'Khoảng cách giúp ích. Không khí trong trại dịu bớt.', 'Distance helped. The mood in camp softened.', { stats: { mo: 2 } })]),
      P('Mở chai rượu cho cả nhóm', 'Open a bottle for the whole group', [O(3, 'Hai người nâng chén, rồi cả nhóm nâng chén. Không ai nhắc lại chuyện cũ.', 'The two raised a cup, then the whole group did. No one mentioned the old business.', { items: { liquor: -1 }, stats: { mo: 10 } })], { need: { items: { liquor: 1 } } })
    ] });

  E({ id: 'p_cr_scout_report', when: { crewMin: 1, minDay: 4, trait: 'scout' },
    title: { vi: 'Báo cáo của trinh sát', en: 'The scout\'s report' },
    vi: '{crew} trở về sau chuyến do thám, thở gấp, nói thấy khói bốc lên cách đây nửa ngày đường. Không rõ của người tốt hay xấu.',
    en: '{crew} returned from scouting, breathing hard, and said smoke was rising half a day away. Whether friend or foe was unknown.',
    opts: [
      P('Cử {crew} đi dò thêm', 'Send {crew} back to look closer', [
        O(2, '{crew} quay lại, nói đó là một trại nhỏ của những người mệt mỏi như mình. Họ để lại ít đồ.', '{crew} returned saying it was a small camp of people as tired as themselves. They left some supplies.', { items: { food: 2, cloth: 1 }, stats: { mo: 5 } }),
        O(1, '{crew} bị bắt gặp và bị đuổi chạy. Về được, nhưng mệt lả và bị thương nhẹ.', '{crew} was spotted and chased. Back safe, but worn out and lightly hurt.', { crew: { hurt: 12 } })
      ]),
      P('Tắt lửa, giữ yên lặng vài ngày', 'Douse the fire and stay quiet for a few days', [O(2, 'Hai ngày lạnh lẽo trôi qua. Khói kia tắt, không ai đến.', 'Two cold days passed. The smoke vanished and no one came.', { stats: { mo: -4, en: -4 } })]),
      P('Đốt lửa lớn để đánh tín hiệu', 'Light a big fire to signal', [
        O(2, 'Khói của nhóm đáp lại khói kia. Hai bên không gặp nhau, nhưng cả hai biết mình không đơn độc.', 'The group\'s smoke answered theirs. The two sides did not meet, but each knew it was not alone.', { items: { wood: -3 }, stats: { mo: 8 }, signal: 1 }),
        O(1, 'Khói kéo theo một toán không mời. Họ xem xét trại rồi bỏ đi.', 'The smoke drew an uninvited party. They examined the camp and left.', { items: { wood: -3, food: -1 }, signal: 1 })
      ], { need: { items: { wood: 3 } } })
    ] });

})(typeof window !== 'undefined' ? window : globalThis);
