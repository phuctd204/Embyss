/* Embyss play screen v4: start, intro, the run, the end.
   A day has two sessions (day 05:00 to 17:00, night 17:00 to 05:00), each 12 hours. In every session the player plans a
   list of jobs for every person, fills all their hours, confirms, and the plans play out. Rules live in engine.js,
   content in data/*.js. Everything is drawn from the run state, so the language can change at any moment and a save
   resumes exactly. */
(function () {
  'use strict';
  var E = window.EmbyssEngine, D = window.EmbyssData, Lg = window.EmbyssLang;
  var app = document.getElementById('app'), top = document.getElementById('topstate'), sheet = document.getElementById('sheet');
  if (!E || !D || !Lg || !app) return;

  var SAVE = 'embyss.run.v4', BEST = 'embyss.best.v4.';
  var L = function (o) { return o ? (o[Lg.get()] || o.vi) : ''; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var MINUS = '−';
  var sign = function (n) { return (n > 0 ? '+' : MINUS) + Math.abs(n); };
  var inlined = false;
  var ic = function (name, size) { return '<svg class="ic ic-svg ic-' + (size || 20) + '" aria-hidden="true"><use href="' + (inlined ? '' : 'assets/icons/sprite.svg') + '#' + name + '"/></svg>'; };
  /* the sprite is put into the page once, so every redraw shows its icons at once */
  function loadSprite(done) {
    try {
      fetch('assets/icons/sprite.svg').then(function (r) { return r.text(); }).then(function (t) {
        var h = document.createElement('div'); h.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; h.setAttribute('aria-hidden', 'true'); h.innerHTML = t; document.body.insertBefore(h, document.body.firstChild); inlined = true; done();
      }).catch(done);
    } catch (e) { done(); }
  }
  var hh = function (pos) { var h = E.hourOf(pos); return (h < 10 ? '0' : '') + h + ':00'; };
  var hrs = function (b) { return (b * 2) + ' ' + L(S.hrs); };

  var S = {
    sfxOn: { vi: 'Bật hiệu ứng', en: 'Effects on' }, sfxOff: { vi: 'Tắt hiệu ứng', en: 'Effects off' },
    sfxT: { vi: 'Hiệu ứng âm thanh', en: 'Sound effects' },
    musicT: { vi: 'Nhạc nền', en: 'Music' }, musicOn: { vi: 'Bật nhạc', en: 'Music on' }, musicOff: { vi: 'Tắt nhạc', en: 'Music off' }, volume: { vi: 'Âm lượng', en: 'Volume' }, nowPlaying: { vi: 'Đang phát theo địa điểm', en: 'Playing for the place' }, musicIdle: { vi: 'Nhạc sẽ phát khi bạn vào một ván.', en: 'Music plays once you are in a run.' }, musicBlocked: { vi: 'Trình duyệt chặn tự phát: bấm vào trang một lần để nghe nhạc.', en: 'The browser blocked autoplay: click the page once to hear the music.' },
    histTitle: { vi: 'Lịch sử ván chơi', en: 'Run history' }, bestTitle: { vi: 'Thành tích tốt nhất', en: 'Best runs' }, recentTitle: { vi: 'Gần đây', en: 'Recent' },
    bestClassic: { vi: 'Classic, được cứu sớm nhất', en: 'Classic, rescued soonest' }, bestEndless: { vi: 'Endless, sống lâu nhất', en: 'Endless, longest survived' },
    noBest: { vi: 'Chưa có', en: 'None yet' }, noHist: { vi: 'Chưa có ván nào kết thúc. Ván bỏ giữa chừng không được ghi lại.', en: 'No finished run yet. A run you abandon is not recorded.' },
    rescuedL: { vi: 'Được cứu', en: 'Rescued' }, diedL: { vi: 'Đã chết', en: 'Died' }, daysL: { vi: 'ngày', en: 'days' }, histNote: { vi: 'Lưu trên trình duyệt này', en: 'Saved in this browser' },
    bannerT: { vi: 'Embyss, trò chơi sinh tồn', en: 'Embyss, a survival game' }, bannerP: { vi: 'Mỗi ván thả bạn vào một trong 40 hoàn cảnh ngẫu nhiên trên đảo, sa mạc hay thành phố bỏ hoang. Mỗi buổi bạn xếp việc cho từng người, và quản lý nước, thức ăn, vật dụng cùng những người sống sót với bạn.', en: 'Each run drops you into one of 40 random situations on an island, in a desert or a ruined city. In every session you plan jobs for each person and manage water, food, gear and the people who survive with you.' },
    running2: { vi: 'Buổi đang diễn ra. Nhật ký chạy từng dòng, sự kiện có lựa chọn sẽ dừng lại chờ bạn.', en: 'The session is under way. The log plays line by line and stops for any event that needs a choice.' }, skipPlay: { vi: 'Bỏ qua', en: 'Skip' },
    foundBy: { vi: 'Tìm thấy khi', en: 'Found by' }, craftedBy: { vi: 'Chế tạo', en: 'Crafting' }, notFound: { vi: 'Ở đây không tìm được bằng hành động nào. Có thể đến từ sự kiện, đồ mang theo hoặc trao đổi.', en: 'No job finds this here. It can come from events, what you carry or trades.' },
    invToggle: { vi: 'Túi đồ', en: 'Bag' }, galPrev: { vi: 'Xem các việc trước', en: 'Previous jobs' }, galNext: { vi: 'Xem các việc tiếp', en: 'More jobs' },
    pick: { vi: 'Chọn chế độ. Hoàn cảnh sẽ được rút ngẫu nhiên.', en: 'Choose a mode. The situation is drawn at random.' },
    lead: { vi: 'Bạn không chọn địa điểm, không chọn hoàn cảnh. Mỗi ván bắt đầu ở một nơi khác, với những người và đồ vật khác.', en: 'You do not choose the place or the situation. Every run starts somewhere else, with different people and different things.' },
    classic: { vi: 'Classic', en: 'Classic' }, endless: { vi: 'Endless', en: 'Endless' },
    classicD: { vi: 'Sống sót cho đến khi cứu hộ tìm thấy bạn. Không ai biết trước ngày nào: tín hiệu, tin tức và doanh trại vững kéo cứu hộ lại gần.', en: 'Survive until rescue finds you. Nobody knows the day: signals, news and a strong camp bring it closer.' },
    endlessD: { vi: 'Không có cứu hộ. Dựng doanh trại, nuôi thêm người và phát triển cho đến khi nhân vật chết vì bất kỳ lý do nào.', en: 'There is no rescue. Build a camp, feed more people and grow until the character dies of any cause.' },
    classicM: { vi: 'Khoảng 30 phút', en: 'About 30 minutes' }, endlessM: { vi: 'Không có đích', en: 'No finish line' },
    resume: { vi: 'Ván đang lưu', en: 'Saved run' }, resumeGo: { vi: 'Tiếp tục ván', en: 'Continue the run' }, discard: { vi: 'Bỏ ván đã lưu', en: 'Delete the saved run' },
    hint: { vi: 'Manh mối', en: 'A hint' }, carry: { vi: 'Bạn mang theo', en: 'You carry' }, withYou: { vi: 'Đi cùng bạn', en: 'With you' }, alone: { vi: 'Bạn đi một mình', en: 'You are alone' },
    begin: { vi: 'Bắt đầu sinh tồn', en: 'Begin surviving' }, nothing: { vi: 'Không có gì', en: 'Nothing' },
    day: { vi: 'Ngày', en: 'Day' }, you: { vi: 'Bạn', en: 'You' },
    health: { vi: 'Máu', en: 'Health' }, energy: { vi: 'Thể lực', en: 'Energy' }, morale: { vi: 'Tinh thần', en: 'Morale' },
    people: { vi: 'Nhóm', en: 'Group' }, camp: { vi: 'Doanh trại', en: 'Camp' }, noCamp: { vi: 'Chưa xây gì', en: 'Nothing built yet' },
    room: { vi: 'Chỗ trú', en: 'Shelter room' }, roomOf: { vi: 'người', en: 'people' },
    inv: { vi: 'Vật dụng', en: 'Items' }, invEmpty: { vi: 'Bạn chưa có gì.', en: 'You have nothing yet.' }, skills: { vi: 'Kỹ năng của nhóm', en: 'Group skills' },
    tabAct: { vi: 'Kế hoạch', en: 'Plan' }, tabCrew: { vi: 'Nhóm', en: 'Group' }, tabInv: { vi: 'Kho', en: 'Items' },
    needs: { vi: 'Mỗi ngày cả nhóm cần', en: 'Each day the group needs' },
    hrs: { vi: 'giờ', en: 'h' }, level: { vi: 'Cấp', en: 'Level' },
    sessDay: { vi: 'Buổi ngày', en: 'Day session' }, sessNight: { vi: 'Buổi đêm', en: 'Night session' },
    planFor: { vi: 'Kế hoạch của', en: 'Plan for' }, planned: { vi: 'Đã xếp', en: 'Planned' }, full: { vi: 'Đủ giờ', en: 'Full' },
    free: { vi: 'Trống', en: 'Free' }, usedT: { vi: 'Đã dùng', en: 'Used' }, removeHint: { vi: 'Bấm để bỏ việc này khỏi kế hoạch', en: 'Press to take this job off the plan' },
    resting: { vi: 'Đang nghỉ, giao việc được từ ngày 4', en: 'Resting, can take jobs from day 4' },
    selected: { vi: 'Đang chọn', en: 'Selected' },
    repeat: { vi: 'Lặp lại buổi trước', en: 'Repeat last session' }, fillRest: { vi: 'Điền bằng nghỉ ngơi', en: 'Fill with rest' }, clear: { vi: 'Xóa kế hoạch', en: 'Clear plan' },
    confirmDay: { vi: 'Xác nhận buổi ngày', en: 'Confirm the day session' }, confirmNight: { vi: 'Xác nhận buổi đêm', en: 'Confirm the night session' },
    waitFor: { vi: 'Còn chưa xếp đủ 12 giờ:', en: 'Not yet 12 hours planned for:' }, allReady: { vi: 'Mọi người đã có kế hoạch. Xác nhận để buổi này bắt đầu.', en: 'Everyone has a plan. Confirm to start the session.' },
    running: { vi: 'Buổi đang diễn ra, hãy xử lý sự kiện.', en: 'The session is under way, deal with the event.' },
    sleepHint: { vi: 'Mỗi đêm cần ngủ ít nhất 6 giờ, nếu không sẽ mất máu.', en: 'Sleep at least 6 hours a night or you lose health.' },
    sleepShort: { vi: 'Chưa đủ 6 giờ ngủ, sẽ mất máu', en: 'Under 6 hours of sleep, you will lose health' },
    sleepTitle: { vi: 'Ngủ bao lâu?', en: 'Sleep for how long?' }, toEnd: { vi: 'Ngủ hết buổi', en: 'Sleep the rest of the session' },
    sleepWarn: { vi: 'Dưới 6 giờ: thiếu ngủ, mất máu', en: 'Under 6 hours: sleep debt, lose health' }, sleepOk: { vi: 'Ngủ đủ', en: 'A full night' },
    build: { vi: 'Xây doanh trại', en: 'Build the camp' }, craft: { vi: 'Chế tạo', en: 'Craft' }, buildBtn: { vi: 'Xếp việc xây', en: 'Plan build' }, craftBtn: { vi: 'Xếp việc chế', en: 'Plan craft' },
    close: { vi: 'Đóng', en: 'Close' }, maxed: { vi: 'Đã tối đa', en: 'At maximum' }, inPlan: { vi: 'Đã có trong kế hoạch', en: 'Already in a plan' }, unlockDay: { vi: 'Mở khóa ngày', en: 'Unlocks on day' }, needShelter: { vi: 'Cần chỗ trú cấp', en: 'Needs shelter level' }, store: { vi: 'Kho', en: 'Store' }, storeFull: { vi: 'Kho đầy', en: 'Store full' }, costWord: { vi: 'Cần', en: 'Needs' }, timeWord: { vi: 'Thời gian', en: 'Time' }, unlocksAt: { vi: 'Mở khóa theo cấp', en: 'Unlocks by level' }, groupMax: { vi: 'Nhóm tối đa', en: 'Group limit' },
    useTitle: { vi: 'Dùng vật dụng', en: 'Use an item' }, useFor: { vi: 'Dùng cho', en: 'Use on' }, useLocked: { vi: 'Dùng được từ ngày 3', en: 'Usable from day 3' },
    menuTitle: { vi: 'Menu ván chơi', en: 'Run menu' }, abandon: { vi: 'Bỏ ván này', en: 'Abandon this run' }, toStart: { vi: 'Về màn chọn chế độ', en: 'Back to mode choice' }, home: { vi: 'Về trang chủ', en: 'Back to the home page' },
    won: { vi: 'Bạn đã được cứu', en: 'You were rescued' }, lost: { vi: 'Bạn đã chết', en: 'You died' },
    sDays: { vi: 'Số ngày sống sót', en: 'Days survived' }, sPeak: { vi: 'Nhóm đông nhất', en: 'Largest group' }, sBuilt: { vi: 'Công trình đã xây', en: 'Structures built' },
    sEvents: { vi: 'Sự kiện đã gặp', en: 'Events faced' }, sSkills: { vi: 'Kỹ năng đã học', en: 'Skills learned' }, sBest: { vi: 'Kỷ lục chế độ này', en: 'Best in this mode' }, sPlace: { vi: 'Hoàn cảnh', en: 'Situation' }, sChoice: { vi: 'Lựa chọn cuối cùng', en: 'Last choice' },
    again: { vi: 'Chơi ván khác', en: 'Play another run' }, save: { vi: 'Lưu thẻ ván', en: 'Save run card' }, saved: { vi: 'Đã tạo thẻ ván, kiểm tra thư mục tải xuống.', en: 'Run card created, check your downloads.' },
    risk: { vi: 'có rủi ro', en: 'risky' }, faces: { vi: 'đối mặt', en: 'faces' },
    signalLvl: { vi: 'Dấu hiệu cứu hộ', en: 'Signs of rescue' },
    sig: [{ vi: 'Chưa có tín hiệu', en: 'No signal yet' }, { vi: 'Tín hiệu yếu', en: 'Weak signal' }, { vi: 'Tín hiệu khá', en: 'Decent signal' }, { vi: 'Tín hiệu mạnh', en: 'Strong signal' }],
    guide: { vi: 'Hướng dẫn ngày đầu', en: 'Day one guide' }, skip: { vi: 'Bỏ qua hướng dẫn', en: 'Skip the guide' },
    projected: { vi: 'Thể lực sau kế hoạch', en: 'Energy after the plan' }
  };
  /* the guided first day, worked out from the plan itself so it never gets stuck */
  var TUT = {
    explore: { n: 1, vi: 'Mỗi ngày có hai buổi: ban ngày 5 đến 17 giờ và ban đêm 17 đến 5 giờ. Mỗi buổi bạn xếp một loạt việc rồi xác nhận. Bấm Thám hiểm để xem quanh bạn có gì. Việc này tốn 4 giờ và một ít thể lực.', en: 'A day has two sessions: day, 5 a.m. to 5 p.m., and night, 5 p.m. to 5 a.m. For each session you plan a list of jobs, then confirm. Press Explore to see what is around you. It takes 4 hours and a little energy.' },
    water: { n: 2, vi: 'Bấm Tìm nước, việc này tốn 2 giờ. Mỗi người cần 1 nước và 1 thức ăn mỗi ngày, nên nước là thứ cần tìm trước.', en: 'Press Find water, it takes 2 hours. Every person needs 1 water and 1 food a day, so water comes first.' },
    build: { n: 3, vi: 'Bấm Xây doanh trại rồi chọn Chỗ trú (6 giờ). Chỗ trú giúp ngủ ngon, chống thời tiết, và cho phép nhận thêm người vào nhóm.', en: 'Press Build the camp and pick Shelter (6 hours). A shelter means better sleep, protection from the weather, and room for more people.' },
    confirm: { n: 4, vi: 'Đủ 12 giờ rồi. Bấm Xác nhận buổi ngày để kế hoạch bắt đầu chạy.', en: 'That is 12 hours. Press Confirm the day session to let the plan play out.' },
    sleep: { n: 5, vi: 'Trời đã tối. Bấm Ngủ rồi chọn Ngủ hết buổi. Ngủ phục hồi thể lực và máu. Ngày mai sẽ mở thêm nhiều việc mới.', en: 'Night has fallen. Press Sleep and choose Sleep the rest of the session. Sleep restores energy and health. Tomorrow opens up more jobs.' },
    confirm2: { n: 6, vi: 'Bấm Xác nhận buổi đêm để sang ngày mới.', en: 'Press Confirm the night session to reach the new day.' }
  };
  var TUT_TOTAL = 6;
  var ACT = {
    explore: { i: 'compass', c: 'amber', n: { vi: 'Thám hiểm', en: 'Explore' }, d: { vi: 'Tìm đồ lạ, dễ gặp chuyện', en: 'Find odd things, things happen' } },
    water:   { i: 'droplet', c: 'water', n: { vi: 'Tìm nước', en: 'Find water' }, d: { vi: 'Suối, mưa, giếng cũ', en: 'Streams, rain, old wells' } },
    food:    { i: 'wheat', c: 'food', n: { vi: 'Tìm thức ăn', en: 'Forage for food' }, d: { vi: 'Hái lượm, săn bắt, câu cá', en: 'Gather, hunt, fish' } },
    mat:     { i: 'tree-pine', c: 'wood', n: { vi: 'Thu nhặt vật liệu', en: 'Gather materials' }, d: { vi: 'Gỗ, sợi, đá, phế liệu', en: 'Wood, fibre, stone, scrap' } },
    rest:    { i: 'heart-pulse', c: 'rest', n: { vi: 'Nghỉ ngơi', en: 'Rest' }, d: { vi: 'Hồi thể lực và máu', en: 'Recover energy and health' } },
    sleep:   { i: 'bed', c: 'night', n: { vi: 'Ngủ', en: 'Sleep' }, d: { vi: 'Hồi sức nhiều nhất vào ban đêm', en: 'Best recovery at night' } },
    build:   { i: 'hammer', c: 'gold', n: { vi: 'Xây doanh trại', en: 'Build the camp' }, d: { vi: 'Chỗ trú, lửa, máng nước, vườn', en: 'Shelter, fire, water, garden' } },
    craft:   { i: 'wrench', c: 'copper', n: { vi: 'Chế tạo', en: 'Craft' }, d: { vi: 'Biến vật liệu thành dụng cụ', en: 'Turn materials into tools' } },
    signal:  { i: 'radio-tower', c: 'signal', n: { vi: 'Phát tín hiệu', en: 'Signal for rescue' }, d: { vi: 'Đốt khói hoặc bắn pháo sáng', en: 'Smoke or a flare' } }
  };
  var CAT_C = { water: 'water', food: 'food', medicine: 'hp', weapon: 'slate', tool: 'wood', material: 'wood', signal: 'signal', trade: 'gold', misc: 'neutral' };

  /* the log of a session plays out one line at a time: a bar fills the line, then the next one comes; an event with a choice stops it */
  var playing = false, curSnap = null, queue = [], curId = null, curStart = 0, curDur = 0, timer = null, hidden = {}, frozen = null;
  var LINE_MS = 5000, SYS_MS = 2500;
  function durOf(e) { return e.who ? LINE_MS : SYS_MS; }
  function vSess() { return playing && frozen ? frozen.sess : st.sess; }
  function vDay() { return playing && frozen ? frozen.day : st.day; }
  function resetPlayback() { clearTimeout(timer); playing = false; curSnap = null; queue = []; curId = null; hidden = {}; frozen = null; }
  function nextLine() {
    clearTimeout(timer);
    if (!queue.length) return finishPlayback();
    var e = queue.shift(); delete hidden[e.id]; curId = e.id; curSnap = e.snap || null; curStart = Date.now(); curDur = durOf(e);
    timer = setTimeout(function () { nextLine(); if (playing) render(); }, curDur);
  }
  function finishPlayback() {
    var wasOver = st && st.over;
    resetPlayback();
    if (st && wasOver) { view = 'end'; lastEnd = null; } else if (st) nextWho();
    persist(); render();
  }
  function startPlayback(list) {
    list.forEach(function (e) { hidden[e.id] = true; queue.push(e); });
    if (!playing) { playing = true; nextLine(); }
  }
  /* run an engine step and queue the log lines it wrote */
  function runEngine(fn) {
    var last = st.logN || 0, before = { sess: st.sess, day: st.day }, r = fn();
    var fresh = st.log.filter(function (e) { return e.id > last; }).reverse();
    if (fresh.length) { if (!playing) frozen = before; startPlayback(fresh); }
    return r;
  }
  /* ---------- background music: one looping track for each place, set from the menu ---------- */
  var MUSIC_KEY = 'embyss.music.v1', TRACK = { island: 'island', desert: 'desert', jungle: 'jungle', snow: 'snow', ruins: 'ruins', swamp: 'swamp', canyon: 'canyon', cave: 'cave' };
  var music = (function () { try { var o = JSON.parse(localStorage.getItem(MUSIC_KEY) || '{}'); return { on: o.on !== false, vol: typeof o.vol === 'number' ? Math.max(0, Math.min(1, o.vol)) : 0.5 }; } catch (e) { return { on: true, vol: 0.5 }; } })();
  var audio = null, audioFor = null, blocked = false, fadeT = null;
  function saveMusic() { try { localStorage.setItem(MUSIC_KEY, JSON.stringify(music)); } catch (e) {} }
  function wantedTrack() { return (st && (view === 'intro' || view === 'play' || view === 'end') && TRACK[st.locId]) || null; }
  function fadeTo(target, ms, done) {
    clearInterval(fadeT); if (!audio) { if (done) done(); return; }
    var from = audio.volume, steps = Math.max(1, Math.round(ms / 50)), i = 0;
    fadeT = setInterval(function () { i++; audio.volume = Math.max(0, Math.min(1, from + (target - from) * i / steps)); if (i >= steps) { clearInterval(fadeT); if (done) done(); } }, 50);
  }
  function playAudio() {
    if (!audio) return;
    var p = audio.play(); blocked = false;
    if (p && p.catch) p.catch(function () { blocked = true; });
  }
  function syncMusic() {
    var want = music.on ? wantedTrack() : null;
    if (!want) { if (audio && !audio.paused) fadeTo(0, 500, function () { audio.pause(); }); audioFor = null; return; }
    if (audioFor === want && audio) { if (audio.paused) { audio.volume = music.vol; playAudio(); } return; }
    var begin = function () {
      if (!audio) { audio = new Audio(); audio.loop = true; audio.preload = 'none'; }
      audioFor = want; audio.src = 'assets/music/' + TRACK[st.locId] + '.mp3'; audio.volume = 0; playAudio(); fadeTo(music.vol, 900);
    };
    if (audio && !audio.paused) fadeTo(0, 400, begin); else begin();
  }
  /* a browser only lets sound start after a click: the first click anywhere starts the track that was blocked */
  document.addEventListener('pointerdown', function () { if (blocked && audio && music.on) { audio.volume = music.vol; playAudio(); } }, true);
  document.addEventListener('input', function (e) {
    var q = e.target && e.target.closest && e.target.closest('[data-sfxvol]');
    if (q) { window.EmbyssSfx.setVol(parseInt(q.value, 10) / 100); var so = document.getElementById('sfxout'); if (so) so.textContent = Math.round(window.EmbyssSfx.vol() * 100) + '%'; return; }
    var r = e.target && e.target.closest && e.target.closest('[data-vol]'); if (!r) return;
    music.vol = Math.max(0, Math.min(1, parseInt(r.value, 10) / 100)); saveMusic();
    if (audio) { clearInterval(fadeT); audio.volume = music.vol; }
    var o = document.getElementById('volout'); if (o) o.textContent = Math.round(music.vol * 100) + '%';
  });

  var st = null, view = 'start', tab = 'act', sel = 'you', lastEnd = null, lastFocus = null, invOpen = true, galLeft = 0;
  var topplan = document.getElementById('topplan');

  /* ---------- save and load ---------- */
  function persist() {
    try { if (st && !st.over) localStorage.setItem(SAVE, JSON.stringify(st, function (k, v) { return k === 'src' || k === 'snap' ? undefined : v; })); else localStorage.removeItem(SAVE); } catch (e) {}
  }
  function loadSave() { try { var raw = localStorage.getItem(SAVE); if (!raw) return null; var o = JSON.parse(raw); return o && o.v === 4 ? E.restore(o) : null; } catch (e) { return null; } }
  function best(mode) { try { return parseInt(localStorage.getItem(BEST + mode), 10) || 0; } catch (e) { return 0; } }
  function setBest(mode, d) { try { if (d > best(mode)) localStorage.setItem(BEST + mode, String(d)); } catch (e) {} }

  /* ---------- history of finished runs, kept in this browser only ---------- */
  var HIST = 'embyss.history.v1', BESTR = 'embyss.bestruns.v1';
  function loadJson(k, def) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : def; } catch (e) { return def; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  /* only runs that ended in death or rescue are kept; the best classic run is the soonest rescue, the best endless run the longest life */
  function recordRun() {
    var o = st.over, sc = E.scen(st), lc = E.loc(st), days = Math.max(0, o.day - 1);
    var entry = { mode: st.mode, win: !!o.win, days: days, title: { vi: sc.title.vi, en: sc.title.en }, loc: { vi: lc.vi, en: lc.en }, peak: E.summary(st).peak, ts: Date.now(), text: o.win ? o.rescue : o.cause };
    var h = loadJson(HIST, []); h.unshift(entry); saveJson(HIST, h.slice(0, 30));
    var b = loadJson(BESTR, {});
    if (st.mode === 'classic') { if (o.win && (!b.classic || days < b.classic.days)) b.classic = entry; }
    else if (!b.endless || days > b.endless.days) b.endless = entry;
    saveJson(BESTR, b);
  }
  function histRow(e) {
    var d = new Date(e.ts), date = d.toLocaleDateString(Lg.get() === 'en' ? 'en-GB' : 'vi-VN');
    return '<li class="hist__row ' + (e.win ? 'win' : 'dead') + '">' + ic(e.win ? 'life-buoy' : 'skull', 20) +
      '<div><b>' + esc(L(e.title)) + '</b><small>' + esc(e.mode === 'classic' ? 'Classic' : 'Endless') + ' · ' + esc(L(e.loc)) + ' · ' + esc(date) + '</small>' + (e.text ? '<small class="hist__why">' + esc(L(e.text)) + '</small>' : '') + '</div>' +
      '<span class="hist__res"><b>' + e.days + '</b> ' + esc(L(S.daysL)) + '<em>' + esc(L(e.win ? S.rescuedL : S.diedL)) + '</em></span></li>';
  }
  function historyHtml() {
    var h = loadJson(HIST, []), b = loadJson(BESTR, {});
    function best(label, e, c) { return '<div class="hist__best" data-c="' + c + '"><span class="hist__label">' + esc(L(label)) + '</span>' + (e ? '<b>' + e.days + ' ' + esc(L(S.daysL)) + '</b><small>' + esc(L(e.title)) + ' · ' + esc(L(e.loc)) + '</small>' : '<b class="none">' + esc(L(S.noBest)) + '</b>') + '</div>'; }
    return '<section class="hist" aria-labelledby="hist-h"><div class="hist__head"><h2 id="hist-h">' + esc(L(S.histTitle)) + '</h2><small>' + esc(L(S.histNote)) + '</small></div>' +
      '<div class="hist__bests"><p class="label">' + esc(L(S.bestTitle)) + '</p><div>' + best(S.bestClassic, b.classic, 'water') + best(S.bestEndless, b.endless, 'food') + '</div></div>' +
      '<div><p class="label">' + esc(L(S.recentTitle)) + '</p>' + (h.length ? '<ul class="hist__list">' + h.slice(0, 6).map(histRow).join('') + '</ul>' : '<p class="inv-empty">' + esc(L(S.noHist)) + '</p>') + '</div></section>';
  }

  /* ---------- small renderers ---------- */
  function itemName(id) { return L(D.items[id]) || id; }
  function chip(id, n, extra) { var it = D.items[id]; return '<span class="chip2' + (extra || '') + '" data-c="' + (CAT_C[it && it.cat] || 'neutral') + '">' + ic(it ? it.icon : 'package', 16) + esc(itemName(id)) + ' <b>' + n + '</b></span>'; }
  function deltaHtml(d) {
    if (!d) return '';
    var out = '', stat = { hp: ['heart-pulse', S.health, 'hp'], en: ['zap', S.energy, 'en'], mo: ['smile', S.morale, 'mo'], crew: ['users', S.people, 'neutral'] };
    ['hp', 'en', 'mo', 'crew'].forEach(function (k) { if (d[k]) out += '<span class="delta ' + (d[k] < 0 ? 'neg' : 'pos') + '" data-c="' + stat[k][2] + '" title="' + esc(L(stat[k][1])) + '">' + ic(stat[k][0], 14) + sign(d[k]) + '</span>'; });
    Object.keys(d).forEach(function (k) {
      if (k.indexOf('i:') !== 0 || !d[k]) return;
      var id = k.slice(2), it = D.items[id];
      out += '<span class="delta ' + (d[k] < 0 ? 'neg' : 'pos') + '" data-c="' + (CAT_C[it && it.cat] || 'neutral') + '" title="' + esc(itemName(id)) + '">' + ic(it ? it.icon : 'package', 14) + sign(d[k]) + '</span>';
    });
    return out ? '<div class="deltas">' + out + '</div>' : '';
  }
  function bar(v, c) { v = Math.max(0, Math.min(100, v)); return '<div class="bar' + (v <= 25 ? ' low' : '') + '" data-c="' + c + '" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(v) + '"><i style="--p:' + v + '%"></i></div>'; }
  function pname(p) { return p.you ? L(S.you) : (Lg.get() === 'en' ? p.nameEn : p.nameVi); }
  function selPerson() { var p = E.byId(st, sel); if (!p || !E.active(st, p)) { sel = 'you'; p = E.you(st); } return p; }
  function sessName() { return st.sess === 0 ? S.sessDay : S.sessNight; }
  function sessStart() { return vSess() * E.SESS; }

  /* ---------- top state ---------- */
  function drawTop() {
    if (view !== 'play' || !st) { top.innerHTML = ''; if (topplan) topplan.innerHTML = ''; return; }
    var w = D.weather[st.weather], nightNow = st.sess === 1, start = sessStart();
    top.innerHTML =
      '<span class="chip">' + esc(L(st.mode === 'classic' ? S.classic : S.endless)) + '</span>' +
      '<span class="chip hide-m">' + ic(E.loc(st).icon || 'map', 16) + esc(L(E.loc(st))) + '</span>' +
      '<span class="chip hide-s wx wx-' + st.weather + '">' + ic(w.icon, 16) + esc(L(w)) + '</span>';
    if (topplan && playing) topplan.innerHTML = '';
    else if (topplan) {
      var p = selPerson(), multi = st.people.length > 1 && E.crewActive(st);
      topplan.innerHTML = (multi ? '<span class="topplan__who">' + esc(L(S.planFor)) + ' <b>' + esc(pname(p)) + '</b></span>' : '') + planBar(p);
    }
  }

  /* ---------- views ---------- */
  function viewStart() {
    var sv = loadSave(), html = '<div class="hero2"><div class="hbanner"><img src="assets/art/keyart.svg" alt="" aria-hidden="true"><div class="hbanner__text"><h1>' + esc(L(S.pick)) + '</h1><p>' + esc(L(S.lead)) + '</p></div></div>';
    if (sv) {
      var sc = D.scenarios.filter(function (x) { return x.id === sv.scenId; })[0];
      html += '<div class="panel2 resume"><div><p class="label">' + esc(L(S.resume)) + '</p><b>' + esc(L(sc && sc.title)) + '</b>, ' + esc(L(D.locations[sv.locId])) + ' · ' + esc(L(S.day)) + ' ' + sv.day + ' · ' + esc(L(sv.mode === 'classic' ? S.classic : S.endless)) + '</div>' +
        '<div class="btns"><button class="btn btn--primary" type="button" data-do="resume">' + esc(L(S.resumeGo)) + '</button><button class="btn btn--secondary" type="button" data-do="discard">' + esc(L(S.discard)) + '</button></div></div>';
    }
    html += '<div class="modes">' +
      '<button class="mode" type="button" data-mode="classic" data-c="water">' + ic('life-buoy', 32) + '<h2>' + esc(L(S.classic)) + '</h2><p>' + esc(L(S.classicD)) + '</p><span class="meta">' + ic('hourglass', 16) + esc(L(S.classicM)) + '</span></button>' +
      '<button class="mode" type="button" data-mode="endless" data-c="food">' + ic('infinity', 32) + '<h2>' + esc(L(S.endless)) + '</h2><p>' + esc(L(S.endlessD)) + '</p><span class="meta">' + ic('hourglass', 16) + esc(L(S.endlessM)) + '</span></button></div>' + historyHtml() + '</div>';
    app.innerHTML = html;
  }
  function viewIntro() {
    var sc = E.scen(st), loc = E.loc(st), items = Object.keys(st.items);
    var carry = items.length ? items.map(function (id) { return chip(id, st.items[id]); }).join('') : '<span class="chip2">' + esc(L(S.nothing)) + '</span>';
    var cr = E.crew(st), crewHtml = cr.length ? '<ul class="crew">' + cr.map(personRow).join('') + '</ul>' : '<p class="inv-empty">' + esc(L(S.alone)) + '</p>';
    app.innerHTML =
      '<div class="intro"><div><p class="label row-ic">' + ic(loc.icon || 'map', 16) + esc(L(loc)) + ' · ' + esc(L(st.mode === 'classic' ? S.classic : S.endless)) + '</p>' +
      '<h1>' + esc(L(sc.title)) + '</h1><p>' + esc(L(sc.intro)) + '</p><p class="hint">' + esc(L(S.hint)) + ': ' + esc(L(sc.hint)) + '</p>' +
      '<div class="btns"><button class="btn btn--primary" type="button" data-do="begin">' + esc(L(S.begin)) + '</button></div></div>' +
      '<div class="intro__side"><div class="panel2"><p class="label">' + esc(L(S.carry)) + '</p><div class="chips" style="margin-top:12px">' + carry + '</div></div>' +
      '<div class="panel2"><p class="label" style="margin-bottom:12px">' + esc(L(S.withYou)) + '</p>' + crewHtml + '</div></div></div>';
  }
  function personRow(c) {
    var t = D.traits[c.trait];
    return '<li>' + ic(t.icon, 20) + '<span>' + esc(pname(c)) + '<small>' + esc(L(t)) + '</small></span>' + bar(c.hp, 'hp') + '</li>';
  }

  /* tutorial step, worked out from what is planned */
  function tutStep() {
    if (st.tut === null || st.tut === undefined || st.day !== 1 || st.pending) return null;
    var me = E.you(st), has = function (a, arg) { return me.plan.some(function (x) { return x.a === a && (arg === undefined || x.arg === arg); }); };
    if (st.sess === 0) {
      if (!has('explore')) return 'explore';
      if (!has('water')) return 'water';
      if (!has('build', 'shelter')) return 'build';
      return 'confirm';
    }
    return has('sleep') ? 'confirm2' : 'sleep';
  }
  function plannedHours(p) { return (p.pos - sessStart() + E.planBlocks(p)) * 2; }

  /* left: the people, each with their own bars and plan state, then plain facts about the camp */
  function personCard(p) {
    var idle = !E.active(st, p), isSel = p.id === sel, ready = !idle && p.pos + E.planBlocks(p) >= E.limit(st);
    var t = p.trait ? D.traits[p.trait] : null, multi = st.people.length > 1 && !idle;
    var enNow = Math.round(p.en), enEnd = Math.round(E.simEn(st, p));
    var state = idle ? L(S.resting) : (ready ? ic('check', 14) + esc(L(S.full)) + ' · 12 ' + esc(L(S.hrs)) : ic('hourglass', 14) + esc(L(S.planned)) + ' ' + plannedHours(p) + '/12 ' + esc(L(S.hrs)));
    var inner =
      '<span class="pc__head">' + ic(p.you ? 'user' : t.icon, 20) + '<span class="pc__name">' + esc(pname(p)) + (t ? '<small>' + esc(L(t)) + '</small>' : '') + '</span>' + (isSel && multi ? '<span class="pc__sel">' + esc(L(S.selected)) + '</span>' : '') + '</span>' +
      '<span class="pc__bars">' +
        '<span class="pc__row">' + ic('heart-pulse', 14) + bar(p.hp, 'hp') + '<b>' + Math.round(p.hp) + '</b></span>' +
        '<span class="pc__row">' + ic('zap', 14) + bar(p.en, 'en') + '<b>' + enNow + (enEnd !== enNow && !idle ? '<i title="' + esc(L(S.projected)) + '">→' + enEnd + '</i>' : '') + '</b></span>' +
        '<span class="pc__row">' + ic('smile', 14) + bar(p.mo, 'mo') + '<b>' + Math.round(p.mo) + '</b></span>' +
      '</span><span class="pc__clock' + (ready ? ' ok' : '') + '">' + state + '</span>';
    var cls = 'pc' + (isSel && multi ? ' on' : '') + (idle ? ' idle' : '') + (ready ? ' ready' : '');
    return multi ? '<button class="' + cls + '" type="button" data-pick="' + p.id + '" aria-pressed="' + isSel + '">' + inner + '</button>' : '<div class="' + cls + '">' + inner + '</div>';
  }
  function sessInfo(cls) {
    var night = vSess() === 1, start = vSess() * E.SESS;
    return '<div class="sessinfo ' + (night ? 'night' : 'day') + (cls ? ' ' + cls : '') + '"><span class="sessinfo__ic">' + ic(night ? 'moon' : 'sun', 22) + '</span><div><b>' + esc(L(S.day)) + ' ' + vDay() + ' · ' + esc(L(night ? S.sessNight : S.sessDay)) + '</b><small>' + hh(start) + ' - ' + hh(start + E.SESS) + '</small></div></div>';
  }
  function leftCol() {
    return '<div class="col col-left" data-tab="crew">' + sessInfo() + '<div class="people">' + st.people.map(personCard).join('') + '</div></div>';
  }
  /* the group facts, straight on the page under the bag */
  function factsHtml() {
    var n = st.people.length, needW = st.weather === 'heat' ? Math.ceil(n * 1.25) : n;
    var camp = D.structOrder.filter(function (s) { return st.camp[s]; }).map(function (s) {
      var def = D.structures[s], tip = L(def) + '\n' + L(def.d) + (s === 'shelter' ? '\n' + L(S.room) + ': ' + st.people.length + '/' + E.capacity(st) + ' ' + L(S.roomOf) : '');
      return '<li data-c="gold" tabindex="0" data-tip="' + esc(tip) + '">' + ic(def.icon, 18) + '<span>' + esc(L(def)) + '</span><b>' + esc(L(S.level)) + ' ' + st.camp[s] + '</b></li>';
    }).join('');
    var skills = Object.keys(st.skills).map(function (k) { var sk = D.skills[k], lv = E.skillLevel(st, k); return '<li data-c="rest" tabindex="0" data-tip="' + esc(L(sk) + (lv >= 2 ? ' (2/2)' : ' (1/2)') + '\n' + L(lv >= 2 && sk.d2 ? sk.d2 : sk.d)) + '">' + ic(sk.icon, 18) + '<span>' + esc(L(sk)) + (lv >= 2 ? ' II' : '') + '</span></li>'; }).join('');
    var sigHtml = '';
    if (st.mode === 'classic' && st.day >= 6) { var lv = st.signal === 0 ? 0 : st.signal < 3 ? 1 : st.signal < 6 ? 2 : 3; sigHtml = '<li data-c="signal">' + ic('radio-tower', 18) + '<span>' + esc(L(S.signalLvl)) + '</span><b>' + esc(L(S.sig[lv])) + '</b></li>'; }
    return '<section class="plain"><h3 class="label">' + esc(L(S.needs)) + '</h3><ul class="facts">' +
        '<li data-c="water">' + ic('droplet', 18) + '<span>' + esc(L(D.items.water)) + '</span><b>' + needW + '</b></li>' +
        '<li data-c="food">' + ic('utensils', 18) + '<span>' + esc(L(D.items.food)) + '</span><b>' + n + '</b></li>' +
        '<li data-c="gold">' + ic('tent', 18) + '<span>' + esc(L(S.room)) + '</span><b>' + n + '/' + E.capacity(st) + ' ' + esc(L(S.roomOf)) + '</b></li>' + sigHtml + '</ul></section>' +
      '<section class="plain"><h3 class="label">' + esc(L(S.camp)) + '</h3>' + (camp ? '<ul class="facts">' + camp + '</ul>' : '<p class="inv-empty">' + esc(L(S.noCamp)) + '</p>') + '</section>' +
      (skills ? '<section class="plain"><h3 class="label">' + esc(L(S.skills)) + '</h3><ul class="facts">' + skills + '</ul></section>' : '');
  }

  /* right: the bag, straight on the page */
  /* the bag: closed by default, opens while the pointer is over it, three compartments that open and close on a click */
  var srcCache = {};
  function sourcesOf(id) {
    var key = st.locId; if (!srcCache[key]) {
      var L0 = D.locations[st.locId] || {}, g = L0.gather || {}, map = {};
      ['water', 'food', 'mat', 'explore'].forEach(function (k) { (g[k] || []).forEach(function (e) { if (e.item) (map[e.item] = map[e.item] || []).push(k); }); });
      srcCache[key] = map;
    }
    var list = (srcCache[key][id] || []).map(function (k) { return L(ACT[k].n); });
    if (D.recipes.some(function (r) { return r.out && r.out[id]; })) list.push(L(S.craftedBy));
    return list;
  }
  /* a line for tools whose only effect is a bonus carried in the bag */
  function bonusLine(it) {
    var N = { food: { vi: 'tìm thức ăn', en: 'foraging' }, water: { vi: 'tìm nước', en: 'finding water' }, mat: { vi: 'thu vật liệu', en: 'gathering materials' }, explore: { vi: 'thám hiểm', en: 'exploring' } }, p = [];
    for (var k in (it.bonus || {})) if (N[k]) p.push(L(N[k]) + ' +' + it.bonus[k]);
    if (it.weapon) p.push(Lg.get() === 'en' ? 'weapon ' + it.weapon : 'vũ khí cấp ' + it.weapon);
    return (Lg.get() === 'en' ? 'Keep it in the bag: ' : 'Giữ trong túi: ') + p.join(', ');
  }
  function tipText(id) {
    var it = D.items[id], src = sourcesOf(id), out = L(it);
    if (it.use) out += '\n' + L(it.use); else if (it.role) out += '\n' + L(it.role); else if (it.bonus || it.weapon) out += '\n' + bonusLine(it);
    out += '\n' + (src.length ? L(S.foundBy) + ': ' + src.join(', ') : L(S.notFound));
    return out;
  }
  function capOf(sec) { return sec.id === 'food' ? E.storeCap(st, 'food') : sec.id === 'mat' ? E.storeCap(st, 'mat') : 0; }
  var BAGSEC = [
    { id: 'food', i: 'utensils', c: 'food', n: { vi: 'Thực phẩm', en: 'Food' }, cats: ['water', 'food'] },
    { id: 'mat', i: 'tree-pine', c: 'wood', n: { vi: 'Nguyên liệu', en: 'Materials' }, cats: ['material'] },
    { id: 'gear', i: 'wrench', c: 'copper', n: { vi: 'Vật dụng', en: 'Gear' }, cats: ['medicine', 'weapon', 'tool', 'signal', 'trade', 'misc'] }
  ];
  var bagSec = { food: false, mat: false, gear: false }, bagOpen = false;
  function closeBag() { bagOpen = false; bagSec = { food: false, mat: false, gear: false }; }
  function usableNow(it, id) { return !!it.use && !st.pending && !st.running && !playing && E.useCheck(st, id).ok; }
  function rightCol() {
    var order = ['water', 'food', 'medicine', 'weapon', 'tool', 'material', 'signal', 'trade', 'misc'];
    var ids = Object.keys(st.items).sort(function (a, b) { var ca = D.items[a].cat, cb = D.items[b].cat; return order.indexOf(ca) - order.indexOf(cb) || a.localeCompare(b); });
    function cell(id) {
      var it = D.items[id], usable = !!it.use, unlocked = st.day >= E.ITEM_DAY, c = CAT_C[it.cat] || 'neutral';
      var inner = ic(it.icon, 24) + '<span>' + esc(L(it)) + '</span><b>' + st.items[id] + '</b>' + (usableNow(it, id) ? '<i class="usedot"></i>' : '');
      var tip = tipText(id) + (usable ? (function () { var c = E.useCheck(st, id); return c.ok ? '' : '\n' + L(c.why); })() : '');
      if (usableNow(it, id)) return '<button class="item usable" type="button" data-use="' + id + '" data-c="' + c + '" data-tip="' + esc(tip) + '">' + inner + '</button>';
      return '<div class="item" tabindex="0" data-c="' + c + '" data-tip="' + esc(tip) + '">' + inner + '</div>';
    }
    var anyUse = false;
    var secs = BAGSEC.map(function (sec) {
      var mine = ids.filter(function (id) { return sec.cats.indexOf(D.items[id].cat) >= 0; });
      var n = mine.reduce(function (a, id) { return a + st.items[id]; }, 0), glow = mine.some(function (id) { return usableNow(D.items[id], id); }), open = !!bagSec[sec.id];
      if (glow) anyUse = true;
      return '<div class="bagsec" data-c="' + sec.c + '"><button class="bagsec__head" type="button" data-bagsec="' + sec.id + '" aria-expanded="' + open + '">' + ic(sec.i, 18) + '<span>' + esc(L(sec.n)) + '</span><b' + (capOf(sec) && n >= capOf(sec) ? ' class="full" title="' + esc(L(S.storeFull)) + '"' : '') + '>' + n + (capOf(sec) ? '/' + capOf(sec) : '') + '</b>' + (glow ? '<i class="glowdot" aria-hidden="true"></i>' : '') + '<i class="chev' + (open ? ' open' : '') + '">' + ic('chevron-right', 14) + '</i></button>' +
        (open ? '<div class="bagsec__body">' + (mine.length ? '<div class="inv">' + mine.map(cell).join('') + '</div>' : '<p class="inv-empty">' + esc(L(S.invEmpty)) + '</p>') + '</div>' : '') + '</div>';
    }).join('');
    var total = ids.reduce(function (a, id) { return a + st.items[id]; }, 0);
    return '<div class="col col-right" data-tab="inv"><section class="plain bag' + (bagOpen ? ' open' : '') + '"><button class="bagbtn" type="button" data-do="bagtoggle" aria-expanded="' + bagOpen + '" aria-controls="bagbody">' + ic('backpack', 20) + '<span>' + esc(L(S.invToggle)) + '</span><b>' + total + '</b>' + (anyUse ? '<i class="glowdot" aria-hidden="true"></i>' : '') + '</button>' +
      '<div class="bag__panel" id="bagbody">' + secs + '</div></section>' + factsHtml() + '</div>';
  }

  /* centre: the session, the chosen person's plan, confirm, the actions or the event, the log */
  function planBar(p) {
    var start = sessStart(), usedB = p.pos - start, seg = '';
    if (usedB > 0) seg += '<span class="seg used" style="grid-column: span ' + usedB + '">' + ic('check', 14) + '<small>' + usedB * 2 + ' ' + esc(L(S.hrs)) + '</small></span>';
    p.plan.forEach(function (x, i) {
      var d = ACT[x.a];
      seg += '<button class="seg job" type="button" data-unplan="' + i + '" data-c="' + d.c + '" style="grid-column: span ' + x.b + '"' + (st.running ? ' disabled' : '') + ' title="' + esc(L(S.removeHint)) + '">' + ic(d.i, 16) + '<span>' + esc(L(d.n)) + '</span><small>' + x.b * 2 + ' ' + esc(L(S.hrs)) + '</small><i class="x">' + ic('x', 12) + '</i></button>';
    });
    var fr = E.limit(st) - p.pos - E.planBlocks(p);
    if (fr > 0) seg += '<span class="seg free" style="grid-column: span ' + fr + '"><small>' + esc(L(S.free)) + ' ' + fr * 2 + ' ' + esc(L(S.hrs)) + '</small></span>';
    var cells = ''; for (var i2 = 0; i2 < E.SESS; i2 += 1) cells += '<span>' + hh(start + i2).slice(0, 2) + '</span>';
    return '<div class="plan"><div class="plan__bar" style="--n:' + E.SESS + '">' + seg + '</div><div class="plan__ticks" style="--n:' + (E.SESS + 1) + '">' + cells + '</div></div>';
  }
  function sleepNeedHint(p) {
    if (st.sess !== 1) return '';
    var pos = p.pos, sl = p.slept; p.plan.forEach(function (x) { if (x.a === 'sleep') sl += E.sleepCalc(st, pos, x.b).slept; pos += x.b; });
    var low = sl < E.SLEEP_FULL;
    return '<p class="label sleephint' + (low ? ' warn' : '') + '">' + ic('moon', 14) + esc(L(low ? S.sleepShort : S.sleepHint)) + '</p>';
  }
  function feedHtml() {
    if (!st.log.length) return '<li class="k-sys"><span class="when">' + esc(L(S.day)) + ' 1 · 05:00</span><p>' + esc(L({ vi: 'Trời vừa sáng. Nhật ký sẽ ghi lại mọi việc đã làm và mọi chuyện xảy ra ở đây.', en: 'It is just after dawn. The log will record every job done and everything that happens.' })) + '</p></li>';
    return st.log.filter(function (e) { return !hidden[e.id]; }).slice(0, 30).map(function (e) {
      var frame = e.who ? ' · ' + (e.p0 !== null && e.p0 !== undefined ? hh(e.p0) + ' - ' + hh(e.p) : hh(e.p)) : '';
      var cur = playing && e.id === curId, bar = cur ? '<span class="prog" aria-hidden="true"><i style="animation-duration:' + curDur + 'ms;animation-delay:-' + (Date.now() - curStart) + 'ms"></i></span>' : '';
      return '<li class="k-' + e.k + (cur ? ' playing' : '') + '"><span class="when">' + esc(L(S.day)) + ' ' + e.d + frame + '</span><p>' + esc(L(e)) + '</p>' + deltaHtml(e.delta) + bar + '</li>';
    }).join('');
  }
  function eventHtml(p) {
    var who = E.byId(st, p.who) || E.you(st);
    var opts = p.opts.map(function (o) {
      var small = [];
      if (o.hint) small.push(esc(L(o.hint)));
      if (o.risk) small.push('<span class="tagrisk">' + esc(L(S.risk)) + '</span>');
      if (!o.ok && o.why) small.push(esc(L(o.why)));
      if (o.need && o.need.items) small.push(Object.keys(o.need.items).map(function (i) { return esc(itemName(i)) + ' ' + o.need.items[i]; }).join(', '));
      return '<button class="opt" type="button" data-opt="' + o.i + '"' + (o.ok ? '' : ' disabled') + (o.risk ? ' data-c="hp"' : '') + '><b>' + esc(L(o)) + '</b>' + (small.length ? '<small>' + small.join(' · ') + '</small>' : '') + '</button>';
    }).join('');
    return '<div class="event" role="group" aria-label="' + esc(L(p.title) || L(S.hint)) + '">' + (st.people.length > 1 ? '<p class="label">' + esc(pname(who)) + ' ' + esc(L(S.faces)) + '</p>' : '') + (p.title ? '<h2>' + esc(L(p.title)) + '</h2>' : '') + '<p>' + esc(L(p.text)) + '</p><div class="opts">' + opts + '</div></div>';
  }
  function actionsHtml(p) {
    var step = tutStep(), tutHtml = '';
    if (step) tutHtml = '<div class="tut" role="note">' + ic('info', 20) + '<div><p class="label">' + esc(L(S.guide)) + ' · ' + TUT[step].n + '/' + TUT_TOTAL + '</p><p>' + esc(L(TUT[step])) + '</p></div><button class="linkbtn" type="button" data-do="skiptut">' + esc(L(S.skip)) + '</button></div>';
    var tutAct = step === 'explore' || step === 'water' || step === 'build' || step === 'sleep' ? step : null;
    var actions = E.listActions(st, p);
    var btns = actions.map(function (a) {
      var d = ACT[a.id], allowed = !step || tutAct === a.id, ok = a.ok && allowed;
      var meta = a.locked ? '<span class="lockt">' + esc(L(S.unlockDay)) + ' ' + E.UNLOCK_ACT[a.id] + '</span>' : (a.id === 'build' || a.id === 'sleep' ? '' : a.blocks * 2 + ' ' + esc(L(S.hrs)) + (a.en ? ' · ' + MINUS + a.en + ' ' + ic('zap', 12) : ''));
      var sub = a.locked ? '' : (a.ok ? L(d.d) : (a.why ? L(a.why) : L(d.d)));
      return '<button class="act' + (tutAct === a.id ? ' glow' : '') + '" type="button" data-act="' + a.id + '" data-c="' + d.c + '"' + (ok ? '' : ' disabled') + '><span class="top">' + ic(d.i, 24) + '<span class="cost">' + meta + '</span></span><b>' + esc(L(d.n)) + '</b><small>' + esc(sub) + '</small></button>';
    }).join('');
    var multi = st.people.length > 1 && E.crewActive(st);
    var head = '<p class="label actsfor">' + (multi ? esc(L(S.planFor)) + ' <b>' + esc(pname(p)) + '</b>' : '') + '</p>';
    return tutHtml + sleepNeedHint(p) + '<div class="gallery"><button class="gal__nav" type="button" data-gal="-1" aria-label="' + esc(L(S.galPrev)) + '">' + ic('arrow-left', 18) + '</button><div class="gallery__track" id="gal">' + btns + '</div><button class="gal__nav" type="button" data-gal="1" aria-label="' + esc(L(S.galNext)) + '">' + ic('arrow-right', 18) + '</button></div>';
  }
  function planTools(p) {
    if (st.running || step0()) return '';
    var fr = E.free(st, p);
    return '<div class="plantools">' +
      '<button class="linkbtn" type="button" data-do="repeat"' + (p.last && p.last.length && fr > 0 ? '' : ' disabled') + '>' + ic('rotate-ccw', 14) + esc(L(S.repeat)) + '</button>' +
      '<button class="linkbtn" type="button" data-do="fillrest"' + (fr > 0 ? '' : ' disabled') + '>' + ic('heart-pulse', 14) + esc(L(S.fillRest)) + '</button>' +
      '<button class="linkbtn" type="button" data-do="clearplan"' + (p.plan.length ? '' : ' disabled') + '>' + ic('x', 14) + esc(L(S.clear)) + '</button></div>';
  }
  function step0() { return false; }
  function confirmHtml() {
    var wait = E.waiting(st), step = tutStep(), ready = !wait.length;
    var msg = ready ? esc(L(S.allReady)) : esc(L(S.waitFor)) + ' <b>' + wait.map(pname).join(', ') + '</b>';
    var go = (step && step !== 'confirm' && step !== 'confirm2') ? false : ready;
    return '<div class="confirm' + (ready ? ' ready' : '') + '"><p>' + ic(ready ? 'check' : 'hourglass', 18) + '<span>' + msg + '</span></p><button class="btn btn--primary' + (step === 'confirm' || step === 'confirm2' ? ' glow' : '') + '" type="button" data-do="confirm"' + (go ? '' : ' disabled') + '>' + ic('play', 16) + esc(L(st.sess === 0 ? S.confirmDay : S.confirmNight)) + '</button></div>';
  }
  function viewPlay() {
    var p = selPerson();
    var main = playing ? '<div class="mainbox running"><p>' + ic('hourglass', 18) + '<span>' + esc(L(S.running2)) + '</span></p><button class="linkbtn" type="button" data-do="skipplay">' + esc(L(S.skipPlay)) + '</button></div>' : st.pending ? eventHtml(st.pending) : '<div class="mainbox">' + planTools(p) + confirmHtml() + actionsHtml(p) + '</div>';
    var center = '<div class="col center" data-tab="act">' + sessInfo('sessinfo--m') + '<div class="feedbox"><h3 class="label">' + esc(L({ vi: 'Nhật ký', en: 'Log' })) + '</h3><ul class="feed" aria-live="polite">' + feedHtml() + '</ul></div>' + main + '</div>';
    app.innerHTML = '<div class="play" data-tab="' + tab + '">' + leftCol() + center + rightCol() + '</div>' +
      '<div class="tabs" role="group">' + ['act', 'crew', 'inv'].map(function (t) {
        var ico = { act: 'compass', crew: 'users', inv: 'backpack' }[t], nm = { act: S.tabAct, crew: S.tabCrew, inv: S.tabInv }[t];
        return '<button type="button" data-tab-go="' + t + '" aria-pressed="' + (tab === t) + '">' + ic(ico, 20) + esc(L(nm)) + '</button>';
      }).join('') + '</div>';
    drawTop();
  }
  function viewEnd() {
    var o = st.over, win = o.win, sum = E.summary(st), days = Math.max(0, o.day - 1);
    if (!lastEnd) { lastEnd = true; setBest(st.mode, days); recordRun(); persist(); }
    var sc = E.scen(st);
    var rows = [[S.sPlace, L(sc.title) + ', ' + L(E.loc(st))], [S.sDays, days], [S.sPeak, sum.peak], [S.sBuilt, sum.built], [S.sSkills, sum.learned], [S.sEvents, sum.events], [S.sBest, best(st.mode)]];
    if (st.lastChoice) rows.push([S.sChoice, L(st.lastChoice)]);
    app.innerHTML =
      '<div class="end"><div><p class="label">' + esc(L(st.mode === 'classic' ? S.classic : S.endless)) + '</p><h1>' + esc(L(win ? S.won : S.lost)) + '</h1><p>' + esc(win ? L(o.rescue) : L(o.cause)) + '</p>' +
      '<div class="btns"><button class="btn btn--primary" type="button" data-do="again">' + esc(L(S.again)) + '</button><button class="btn btn--secondary" type="button" data-do="card">' + esc(L(S.save)) + '</button><a class="btn btn--secondary" href="index.html">' + esc(L(S.home)) + '</a></div><p class="status" role="status" data-status></p></div>' +
      '<dl class="stats">' + rows.map(function (r) { return '<div><dt>' + esc(L(r[0])) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl></div>';
    drawTop();
  }
  function render() {
    document.body.dataset.view = view;
    syncMusic();
    document.body.dataset.time = (view === 'start' || view === 'intro' || (view === 'play' && st && vSess() === 0)) ? 'day' : 'night';
    var a = document.activeElement;
    lastFocus = a && app.contains(a) ? (a.dataset.act ? '[data-act="' + a.dataset.act + '"]' : a.dataset.do ? '[data-do="' + a.dataset.do + '"]' : a.dataset.mode ? '[data-mode="' + a.dataset.mode + '"]' : a.dataset.pick ? '[data-pick="' + a.dataset.pick + '"]' : null) : null;
    var g0 = document.getElementById('gal'); if (g0) galLeft = g0.scrollLeft;
    var real = st;
    if (playing && curSnap && st) st = Object.assign({}, st, curSnap);   /* people, bag and camp as they were at this line */
    try {
      if (view === 'start') viewStart(); else if (view === 'intro') viewIntro(); else if (view === 'play') viewPlay(); else viewEnd();
      if (view !== 'play') drawTop();
    } finally { st = real; }
    var g1 = document.getElementById('gal'); if (g1) { g1.style.scrollBehavior = 'auto'; g1.scrollLeft = galLeft; g1.style.scrollBehavior = ''; }
    if (lastFocus) { var el = app.querySelector(lastFocus + ':not(:disabled)'); if (el) el.focus({ preventScroll: true }); }
  }

  /* ---------- sheets ---------- */
  function openSheet(html) { sheet.innerHTML = '<div class="sheet__box" role="dialog" aria-modal="true">' + html + '</div>'; sheet.hidden = false; var f = sheet.querySelector('button'); if (f) f.focus(); }
  function closeSheet() { sheet.hidden = true; sheet.innerHTML = ''; }
  function costChips(cost) { return Object.keys(cost).map(function (id) { var have = E.count(st, id), ok = have >= cost[id]; return '<span class="chip2' + (ok ? '' : ' need-no') + '" tabindex="0" data-tip="' + esc(tipText(id)) + '" data-c="' + (CAT_C[D.items[id].cat] || 'neutral') + '">' + ic(D.items[id].icon, 16) + esc(itemName(id)) + ' <b>' + have + '/' + cost[id] + '</b></span>'; }).join(''); }
  function sheetHead(title) { return '<div class="sheet__head"><h2>' + esc(title) + '</h2><button class="btn btn--secondary btn--sm" type="button" data-close>' + esc(L(S.close)) + '</button></div>'; }
  /* what can be done right now comes first; the rest keep their order */
  function byReady(list, rank) { return list.map(function (x, i) { return { x: x, i: i, r: rank(x) }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (o) { return o.x; }); }
  function structTip(x) {
    var def = D.structures[x.id], out = L(def) + ' · ' + L(S.level) + ' ' + x.level + (st.mode === 'classic' ? '/' + x.max : '') + '\n' + L(def.d);
    out += '\n' + L(S.costWord) + ': ' + Object.keys(x.cost).map(function (id) { return itemName(id) + ' ' + x.cost[id]; }).join(', ') + ' · ' + L(S.timeWord) + ': ' + x.blocks * 2 + ' ' + L(S.hrs);
    if (x.needShelter && !x.shelterOk) out += '\n' + L(S.needShelter) + ' ' + x.needShelter;
    if (x.id === 'shelter') {
      out += '\n' + L(S.room) + ': ' + st.people.length + '/' + E.capacity(st) + ' ' + L(S.roomOf) + ' (' + L(S.groupMax) + ' ' + E.MAX_CREW + ')';
      out += '\n' + L(S.store) + ': ' + E.storeUsed(st, 'food') + '/' + E.storeCap(st, 'food') + ' ' + L({ vi: 'thực phẩm', en: 'food' }) + ', ' + E.storeUsed(st, 'mat') + '/' + E.storeCap(st, 'mat') + ' ' + L({ vi: 'nguyên liệu', en: 'materials' });
      var byLv = {}; Object.keys(E.SHELTER_REQ).forEach(function (id) { var n = E.SHELTER_REQ[id]; if (n > 0 && D.structures[id]) (byLv[n] = byLv[n] || []).push(L(D.structures[id])); });
      out += '\n' + L(S.unlocksAt) + ': ' + Object.keys(byLv).map(function (n) { return n + ' = ' + byLv[n].join(', '); }).join(' · ');
    }
    return out;
  }
  function buildSheet() {
    var p = selPerson(), step = tutStep();
    var li = byReady(E.structList(st, p), function (x) { return x.ok ? 0 : x.unlocked && !x.full && !x.queued && x.canAfford ? 1 : x.unlocked && !x.full && !x.queued ? 2 : 3; }).map(function (x) {
      var def = D.structures[x.id], allowed = !step || x.id === 'shelter', ok = x.ok && allowed;
      var note = !x.unlocked ? '<span class="chip2">' + (!x.dayOk ? esc(L(S.unlockDay)) + ' ' + x.unlockDay : ic('tent', 14) + esc(L(S.needShelter)) + ' ' + x.needShelter) + '</span>' : x.queued ? '<span class="chip2">' + esc(L(S.inPlan)) + '</span>' : x.full ? '<span class="chip2">' + esc(L(S.maxed)) + '</span>' : '<div class="chips">' + costChips(x.cost) + '<span class="chip2" data-c="amber">' + ic('hourglass', 14) + x.blocks * 2 + ' ' + esc(L(S.hrs)) + '</span></div>';
      return '<li data-c="gold" tabindex="0" data-tip="' + esc(structTip(x)) + '" class="' + (x.unlocked ? '' : 'locked') + '">' + ic(def.icon, 32) + '<div><h3>' + esc(L(def)) + ' · ' + esc(L(S.level)) + ' ' + x.level + (st.mode === 'classic' ? '/' + x.max : '') + '</h3><p>' + esc(L(def.d)) + (x.id === 'shelter' ? ' ' + esc(L({ vi: '(+1 chỗ cho người mới, tối đa ' + E.MAX_CREW + ' người)', en: '(+1 room for a newcomer, up to ' + E.MAX_CREW + ' people)' })) : '') + '</p>' + note + '</div>' +
        '<button class="btn btn--primary btn--sm" type="button" data-build="' + x.id + '"' + (ok ? '' : ' disabled') + '>' + esc(L(S.buildBtn)) + '</button></li>';
    }).join('');
    openSheet(sheetHead(L(S.build)) + '<ul class="list">' + li + '</ul>');
  }
  function craftSheet() {
    var li = byReady(E.recipes(st, selPerson()), function (x) { return x.ok ? 0 : x.why && x.why.vi.indexOf('giờ') >= 0 ? 1 : x.why && x.why.vi.indexOf('Thiếu vật liệu') >= 0 ? 2 : 3; }).map(function (x) {
      var r = x.r, outId = Object.keys(r.out)[0], it = D.items[outId];
      var why = !x.ok && x.why && (x.why.vi.indexOf('xưởng') >= 0 || x.why.vi.indexOf('Mở khóa') >= 0 || x.why.vi.indexOf('giờ') >= 0) ? '<p>' + esc(L(x.why)) + '</p>' : '';
      return '<li data-c="copper" tabindex="0" data-tip="' + esc(L(r) + '\n' + tipText(outId)) + '">' + ic(it.icon, 32) + '<div><h3>' + esc(L(r)) + (r.out[outId] > 1 ? ' ×' + r.out[outId] : '') + '</h3>' + (it.use ? '<p>' + esc(L(it.use)) + '</p>' : '') + '<div class="chips">' + costChips(r.in) + '<span class="chip2" data-c="amber">' + ic('hourglass', 14) + '2 ' + esc(L(S.hrs)) + '</span></div>' + why + '</div>' +
        '<button class="btn btn--primary btn--sm" type="button" data-craft="' + r.id + '"' + (x.ok ? '' : ' disabled') + '>' + esc(L(S.craftBtn)) + '</button></li>';
    }).join('');
    openSheet(sheetHead(L(S.craft)) + '<ul class="list">' + li + '</ul>');
  }
  function sleepSheet() {
    var p = selPerson(), left = E.free(st, p), step = tutStep(), opts = '', at = p.pos + E.planBlocks(p);
    var choices = []; for (var n = 1; n < left; n++) choices.push(n); choices.push('rest');
    choices.forEach(function (n) {
      var blocks = n === 'rest' ? left : n, ok = !step || n === 'rest';
      var sc = E.sleepCalc(st, at, blocks), full = sc.slept >= E.SLEEP_FULL;
      opts += '<button class="opt" type="button" data-sleep="' + n + '" data-c="night"' + (ok ? '' : ' disabled') + '><b>' + (n === 'rest' ? esc(L(S.toEnd)) + ' (' + blocks * 2 + ' ' + esc(L(S.hrs)) + ')' : blocks * 2 + ' ' + esc(L(S.hrs))) + '</b><small>+' + sc.en + ' ' + esc(L(S.energy)).toLowerCase() + ', +' + sc.hp + ' ' + esc(L(S.health)).toLowerCase() + ' · ' + esc(L(full ? S.sleepOk : S.sleepWarn)) + '</small></button>';
    });
    openSheet(sheetHead(L(S.sleepTitle)) + '<p class="label">' + ic('moon', 14) + esc(L(S.sleepHint)) + '</p><div class="opts">' + opts + '</div>');
  }
  function useSheet(id) {
    var it = D.items[id], u = it.use, rows = '', chk = E.useCheck(st, id);
    st.people.forEach(function (p) {
      var ok = chk.ok && E.active(st, p) && E.free(st, p) >= (u.t || 0);
      rows += '<button class="opt" type="button" data-useon="' + p.id + '" data-item="' + id + '"' + (ok ? '' : ' disabled') + '><b>' + esc(pname(p)) + '</b><small>' + Math.round(p.hp) + ' ' + esc(L(S.health)).toLowerCase() + ' · ' + Math.round(p.en) + ' ' + esc(L(S.energy)).toLowerCase() + ' · ' + Math.round(p.mo) + ' ' + esc(L(S.morale)).toLowerCase() + (u.t ? ' · ' + (u.t * 2) + ' ' + esc(L(S.hrs)) : '') + (ok ? '' : ' · ' + esc(L({ vi: 'không đủ giờ', en: 'not enough hours' }))) + '</small></button>';
    });
    openSheet(sheetHead(L(S.useTitle)) + '<div class="useitem" data-c="' + (CAT_C[it.cat] || 'neutral') + '">' + ic(it.icon, 32) + '<div><h3>' + esc(L(it)) + ' <span class="num">×' + E.count(st, id) + '</span></h3><p>' + esc(L(u)) + '</p></div></div><p class="label">' + esc(L(S.useFor)) + '</p><div class="opts">' + rows + '</div>');
  }
  function audioRow(icon, title, on, btnLabel, toggle, rangeAttr, outId, vol) {
    var pc = Math.round(vol * 100);
    return '<div class="arow"><h3 class="label">' + ic(icon, 16) + esc(title) + '</h3><div class="musicrow">' +
      '<button class="btn btn--secondary btn--sm" type="button" data-do="' + toggle + '" aria-pressed="' + on + '">' + ic(on ? 'volume-2' : 'volume-x', 16) + esc(btnLabel) + '</button>' +
      '<label class="vol"><span>' + esc(L(S.volume)) + '</span><input type="range" min="0" max="100" step="1" value="' + pc + '" ' + rangeAttr + ' aria-label="' + esc(title) + ' - ' + esc(L(S.volume)) + '"><output id="' + outId + '">' + pc + '%</output></label></div></div>';
  }
  function musicHtml() {
    var lc = st && wantedTrack() ? L(E.loc(st)) : '', on = music.on, fx = window.EmbyssSfx;
    return '<section class="musicbox">' +
      audioRow('music', L(S.musicT), on, L(on ? S.musicOff : S.musicOn), 'musictoggle', 'data-vol', 'volout', music.vol) +
      audioRow('zap', L(S.sfxT), fx.on(), L(fx.on() ? S.sfxOff : S.sfxOn), 'sfxtoggle', 'data-sfxvol', 'sfxout', fx.vol()) +
      '<p class="musicnote">' + esc(lc ? L(S.nowPlaying) + ': ' + lc : L(S.musicIdle)) + (blocked && on && lc ? ' ' + esc(L(S.musicBlocked)) : '') + '</p></section>';
  }
  function menuSheet() {
    openSheet(sheetHead(L(S.menuTitle)) + musicHtml() + '<div class="btns">' + (view === 'play' ? '<button class="btn btn--secondary" type="button" data-do="abandon">' + esc(L(S.abandon)) + '</button>' : '') + '<button class="btn btn--secondary" type="button" data-do="tostart">' + esc(L(S.toStart)) + '</button><a class="btn btn--secondary" href="index.html">' + esc(L(S.home)) + '</a></div>');
  }

  /* ---------- flow ---------- */
  function startRun(mode) { resetPlayback(); st = E.newRun({ mode: mode }); sel = 'you'; lastEnd = null; tab = 'act'; view = 'intro'; persist(); render(); window.scrollTo(0, 0); }
  /* move the selection to the first person who still has hours to plan */
  function nextWho() {
    var p = E.byId(st, sel);
    if (p && E.active(st, p) && E.free(st, p) > 0) return;
    var c = st.people.filter(function (q) { return E.active(st, q) && E.free(st, q) > 0; })[0];
    sel = c ? c.id : (p && E.active(st, p) ? p.id : 'you');
  }
  function after() {
    if (st.day > 1) st.tut = null;
    if (st.over && !playing) { view = 'end'; lastEnd = null; } else nextWho();
    persist(); render();
  }
  function plan(a, arg) { if (E.queue(st, selPerson().id, a, arg)) after(); }
  function act(id) {
    if (id === 'build') return buildSheet();
    if (id === 'craft') return craftSheet();
    if (id === 'sleep') return sleepSheet();
    plan(id);
  }
  function drawCard() {
    var cv = document.createElement('canvas'); cv.width = 1200; cv.height = 630; var c = cv.getContext('2d');
    c.fillStyle = '#18191b'; c.fillRect(0, 0, 1200, 630);
    var g = c.createRadialGradient(940, 600, 10, 940, 600, 520); g.addColorStop(0, 'rgba(255,74,31,.5)'); g.addColorStop(1, 'rgba(255,74,31,0)'); c.fillStyle = g; c.fillRect(0, 0, 1200, 630);
    var p = new Path2D('M-44 0 C-70 -50 -40 -100 -8 -150 C-6 -120 10 -110 18 -96 C34 -124 30 -160 22 -190 C70 -150 84 -60 44 0 C20 10 -20 10 -44 0 Z');
    c.save(); c.translate(940, 590); c.scale(1.5, 1.5); c.fillStyle = '#ff6a2a'; c.fill(p); c.restore();
    var f = '"Onest", system-ui, sans-serif', fd = '"Anybody", "Onest", system-ui, sans-serif', sc = E.scen(st), o = st.over;
    c.fillStyle = '#9c9ea3'; c.font = '500 28px ' + f; c.fillText('Embyss · ' + L(st.mode === 'classic' ? S.classic : S.endless), 72, 92);
    c.fillStyle = '#eff0f1'; c.font = '500 64px ' + fd; c.fillText(L(sc.title), 72, 190);
    c.fillStyle = '#ff4a1f'; c.font = '500 34px ' + f; c.fillText(L(E.loc(st)), 72, 244);
    c.fillStyle = '#eff0f1'; c.font = '500 56px ' + fd; c.fillText(Math.max(0, o.day - 1) + ' ' + (Lg.get() === 'en' ? 'days' : 'ngày') + ' · ' + L(o.win ? S.won : S.lost), 72, 340);
    c.fillStyle = '#9c9ea3'; c.font = '400 28px ' + f;
    var words = (o.win ? L(o.rescue) : L(o.cause)).split(' '), line = '', y = 400;
    words.forEach(function (w) { var t = line + w + ' '; if (c.measureText(t).width > 680 && line) { c.fillText(line, 72, y); y += 38; line = w + ' '; } else line = t; });
    if (y < 560) c.fillText(line, 72, y);
    var a = document.createElement('a'); a.download = 'embyss-run.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove();
    var s = app.querySelector('[data-status]'); if (s) s.textContent = L(S.saved);
  }

  document.addEventListener('click', function (e) {
    if (bagOpen && !e.target.closest('.bag')) { closeBag(); setTimeout(function () { if (view === 'play' && st) render(); }, 0); }   /* redraw after this click has been handled, so the clicked button still works */
    var t = e.target.closest('button, a'); if (!t) return;
    if (t.hasAttribute('data-close')) return closeSheet();
    if (t.dataset.build) { closeSheet(); return plan('build', t.dataset.build); }
    if (t.dataset.craft) { closeSheet(); return plan('craft', t.dataset.craft); }
    if (t.dataset.sleep) { var left = E.free(st, selPerson()); closeSheet(); return plan('sleep', t.dataset.sleep === 'rest' ? left : parseInt(t.dataset.sleep, 10)); }
    if (t.dataset.useon) { var r4 = E.useItem(st, t.dataset.useon, t.dataset.item); closeSheet(); if (r4 !== null) after(); return; }
    if (t.id === 'btn-menu') return menuSheet();
    if (!app.contains(t) && !sheet.contains(t) && !top.contains(t) && !(topplan && topplan.contains(t))) return;
    if (t.dataset.bagsec) { bagSec[t.dataset.bagsec] = !bagSec[t.dataset.bagsec]; render(); return; }
    if (t.dataset.gal) { var gt = document.getElementById('gal'); if (gt) gt.scrollBy({ left: parseInt(t.dataset.gal, 10) * Math.max(160, gt.clientWidth * 0.8), behavior: 'smooth' }); return; }
    if (t.dataset.mode) return startRun(t.dataset.mode);
    if (t.dataset.act) return act(t.dataset.act);
    if (t.dataset.unplan !== undefined) { if (E.unqueue(st, selPerson().id, parseInt(t.dataset.unplan, 10))) { persist(); render(); } return; }
    if (t.dataset.opt) { runEngine(function () { return E.choose(st, parseInt(t.dataset.opt, 10)); }); return after(); }
    if (t.dataset.use) return useSheet(t.dataset.use);
    if (t.dataset.pick) { sel = t.dataset.pick; return render(); }
    if (t.dataset.tabGo) { tab = t.dataset.tabGo; return render(); }
    var d = t.dataset.do;
    if (d === 'begin') { view = 'play'; render(); }
    else if (d === 'confirm') { if (runEngine(function () { return E.confirm(st); })) { tab = 'act'; sel = 'you'; after(); } }
    else if (d === 'skipplay') { queue = []; finishPlayback(); }
    else if (d === 'sfxtoggle') { window.EmbyssSfx.setOn(!window.EmbyssSfx.on()); menuSheet(); }
    else if (d === 'musictoggle') { music.on = !music.on; saveMusic(); syncMusic(); menuSheet(); }
    else if (d === 'bagtoggle') { if (bagOpen) closeBag(); else bagOpen = true; render(); }
    else if (d === 'repeat') { E.repeatLast(st, selPerson().id); after(); }
    else if (d === 'fillrest') { E.fillRest(st, selPerson().id); after(); }
    else if (d === 'clearplan') { E.clearPlan(st, selPerson().id); persist(); render(); }
    else if (d === 'skiptut') { st.tut = null; persist(); render(); }
    else if (d === 'resume') { resetPlayback(); st = loadSave(); sel = 'you'; lastEnd = null; view = 'play'; render(); }
    else if (d === 'discard') { try { localStorage.removeItem(SAVE); } catch (e2) {} render(); }
    else if (d === 'again' || d === 'tostart' || d === 'abandon') { closeSheet(); resetPlayback(); if (d === 'abandon') { try { localStorage.removeItem(SAVE); } catch (e3) {} } st = null; view = 'start'; render(); }
    else if (d === 'card') drawCard();
  });
  var tipEl = document.createElement('div'); tipEl.className = 'tip'; tipEl.setAttribute('role', 'tooltip'); tipEl.hidden = true; document.body.appendChild(tipEl);
  function showTip(el) {
    tipEl.textContent = el.getAttribute('data-tip'); tipEl.hidden = false;
    var r = el.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8), y = r.top - h - 8;
    if (y < 8) y = r.bottom + 8;
    tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px';
  }
  document.addEventListener('mouseover', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) showTip(el); else tipEl.hidden = true; });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) showTip(el); });
  document.addEventListener('focusout', function () { tipEl.hidden = true; });
  document.addEventListener('click', function () { tipEl.hidden = true; });
  document.addEventListener('scroll', function () { tipEl.hidden = true; }, true);
  var bannerLast = 0, bannerBusy = false;
  function replayBanner(img) {
    var now = Date.now(); if (bannerBusy || now - bannerLast < 500) return;
    bannerBusy = true; bannerLast = now;
    var next = new Image();
    next.onload = function () { img.src = next.src; bannerBusy = false; };
    next.onerror = function () { bannerBusy = false; };
    next.src = 'assets/art/keyart.svg?r=' + now;
  }
  document.addEventListener('mouseover', function (e) {
    var b = e.target.closest && e.target.closest('.hbanner'); if (!b) return;
    if (e.relatedTarget && b.contains(e.relatedTarget)) return;
    var img = b.querySelector('img'); if (img) replayBanner(img);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
  Lg.on(function () { render(); });

  loadSprite(render);
  window.EmbyssPlay = { state: function () { return { view: view, st: st, sel: sel }; }, E: E, act: act, TUT: TUT };
})();
